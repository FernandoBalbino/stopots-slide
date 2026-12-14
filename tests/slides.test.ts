// Confere os exemplos dos slides: o ✓/✗ de cada resposta tem que bater com a letra e com o motivo escrito,
// os pontos têm que seguir a regra do jogo (10 / 5 / 0) e toda imagem usada tem que existir.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { ANIMAL_C, FRUTA, FRUTA_M, PONTOS, TICTAC, comecaCom, normalizar } from '../web/src/slidesDados.ts';

test('normalizar tira acento e deixa minúscula', () => {
  assert.equal(normalizar('MAÇÃ'), 'maca');
  assert.equal(normalizar('MÉXICO'), 'mexico');
});

test('respostas com letra: o ✓/✗ bate com a letra e com o motivo', () => {
  for (const ex of [FRUTA_M, ANIMAL_C]) {
    const letra = ex.letra!;
    for (const r of ex.respostas) {
      const nome = `${ex.categoria}/${letra}: ${r.texto}`;
      if (r.vale) {
        assert.ok(comecaCom(r.texto, letra), `${nome} vale, então começa com ${letra}`);
        assert.equal(r.motivo, undefined, `${nome} vale e não tem motivo`);
      } else if (r.motivo === `não começa com ${letra}`) {
        assert.ok(!comecaCom(r.texto, letra), `${nome}: o motivo diz que não começa com ${letra}`);
      } else {
        // errada só pela categoria: a letra está certa, para o aluno ver que só a letra não basta
        assert.ok(comecaCom(r.texto, letra), `${nome}: errada pela categoria, mas começa com ${letra}`);
        assert.match(r.motivo ?? '', /^não é /, `${nome} precisa dizer o que não é`);
      }
    }
  }
});

test('cada exemplo tem respostas certas e erradas, sem repetir', () => {
  for (const ex of [FRUTA, FRUTA_M, ANIMAL_C]) {
    const textos = ex.respostas.map((r) => r.texto);
    assert.equal(new Set(textos).size, textos.length, `${ex.categoria}: resposta repetida`);
    assert.ok(ex.respostas.some((r) => r.vale) && ex.respostas.some((r) => !r.vale), `${ex.categoria}: precisa de ✓ e ✗`);
    assert.equal(ex.respostas.length % 4, 0, `${ex.categoria}: a grade tem 4 colunas`);
    for (const r of ex.respostas) if (!r.vale) assert.ok(r.motivo, `${r.texto} sem motivo`);
  }
});

test('a rodada simulada usa palavras com a letra da rodada', () => {
  for (const [cat, palavra] of TICTAC.categorias) assert.ok(comecaCom(palavra, TICTAC.letra), `${cat}: ${palavra}`);
});

test('pontos: certa e só sua = 10, certa repetida = 5, errada ou em branco = 0', () => {
  const certas = PONTOS.jogadores.filter((j) => j.vale).map((j) => normalizar(j.resposta));
  for (const j of PONTOS.jogadores) {
    if (j.vale) assert.ok(comecaCom(j.resposta, PONTOS.letra), `${j.nome}: ${j.resposta}`);
    const esperado = !j.vale || !j.resposta ? 0 : certas.filter((c) => c === normalizar(j.resposta)).length > 1 ? 5 : 10;
    assert.equal(j.pontos, esperado, `${j.nome} (${j.resposta || 'em branco'})`);
  }
});

test('toda imagem usada nos slides existe', () => {
  const fonte = readFileSync(new URL('../web/src/Slides.tsx', import.meta.url), 'utf8');
  const nomes = new Set([...fonte.matchAll(/(?:IMG\(|img=|\[)['"]((?:jogo|site|ilustra)-[a-z-]+)['"]/g)].map((m) => m[1]));
  assert.ok(nomes.size >= 8, `achei só ${[...nomes].join(', ')}`);
  for (const n of nomes) assert.ok(existsSync(new URL(`../web/public/img/${n}.webp`, import.meta.url)), `falta web/public/img/${n}.webp`);
});
