// Tira print de cada slide em 1366×768 (TV/Chromebook) e 1920×1080 e falha se algum bloco passar da tela
// ou se dois blocos de texto se sobrepuserem.
// Uso (com `npm run dev` rodando): npm run slides     Em produção: E2E_URL=https://fernandobalbino.github.io/stopots-slide/ npm run slides
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const URL = (process.env.E2E_URL ?? 'http://localhost:5173/stopots-slide/') + 'slide/';
const OUT = process.env.OUT ?? 'qa-evidence/slides';
mkdirSync(OUT, { recursive: true });

const BLOCOS = '.sl-titulo, .foto, .marca em, .passos li, .palco, .resp, .tabuleiro, .regra, .placar li, .resumo li, .combinado, .capa-texto, .capa-foto, .stop-info, .sorteio';
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'chrome' });
const erros: string[] = [];
for (const [w, h] of [[1366, 768], [1920, 1080]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('pageerror', (e) => erros.push(e.message));
  page.on('requestfailed', (r) => erros.push(`não carregou ${r.url()}`));
  await page.goto(URL + '#1');
  const total = await page.locator('.sl-pontos button').count();
  for (let i = 1; i <= total; i++) {
    await page.waitForTimeout(4600); // deixa as respostas serem julgadas e as marcações aparecerem
    const problemas = await page.evaluate(([W, H, sel]) => {
      const caixas = [...document.querySelectorAll(sel)].map((el) => ({ el, r: el.getBoundingClientRect() }));
      const nome = (el: Element) => `${el.className}: ${el.textContent?.trim().slice(0, 28)}`;
      const fora = caixas
        .filter(({ r }) => r.left < -1 || r.top < -1 || r.right > W + 1 || r.bottom > H + 1)
        .map(({ el }) => `fora da tela → ${nome(el)}`);
      // etiquetas das marcações não podem cobrir umas às outras
      const etiquetas = caixas.filter(({ el }) => el.matches('.marca em'));
      const cobre = etiquetas.flatMap((a, k) => etiquetas.slice(k + 1)
        .filter((b) => a.r.left < b.r.right && b.r.left < a.r.right && a.r.top < b.r.bottom && b.r.top < a.r.bottom)
        .map((b) => `etiquetas se cobrem → ${nome(a.el)} × ${nome(b.el)}`));
      const imgs = [...document.images].filter((im) => !im.complete || !im.naturalWidth).map((im) => `imagem quebrada → ${im.src}`);
      return [...fora, ...cobre, ...imgs];
    }, [w, h, BLOCOS] as const);
    if (problemas.length) erros.push(`${w}x${h} slide ${i}: ${problemas.join(' | ')}`);
    await page.screenshot({ path: `${OUT}/${w}-${String(i).padStart(2, '0')}.png` });
    await page.keyboard.press('ArrowRight');
  }
  await page.close();
}
await browser.close();
if (erros.length) {
  console.error(erros.join('\n'));
  process.exit(1);
}
console.log(`ok: slides cabem em 1366×768 e 1920×1080 (prints em ${OUT})`);
