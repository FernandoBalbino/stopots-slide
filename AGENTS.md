# AGENTS.md — Como jogar StopotS (slides)

Só uma apresentação (`/slide/`) para explicar o StopotS à turma antes da partida, na TV do professor (notebook espelhado,
1366×768). Mesmo jeito dos slides do TecBomba (`FernandoBalbino/tecbomba`, `web/src/Slides.tsx`): tema escuro com vidro
e neon (aqui puxado para o roxo do StopotS), pouco texto, muita imagem, → / espaço / clique avançam, ← volta, F tela cheia.
Textos em português com acentos.

## Arquivos
- `web/src/Slides.tsx`: os 12 slides e a navegação. Peças: `Foto` (print com marcações em % da imagem), `Roleta` (letra
  girando), `Tictac` (rodada simulada com digitação, barra de tempo e carimbo STOP!), `Respostas` (cartões que ficam
  verdes ou vermelhos um a um, com o motivo), `Pontos`, `Resumo`.
- `web/src/slidesDados.ts`: exemplos (FRUTA, FRUTA com M, ANIMAL com C, rodada simulada, pontos). `tests/slides.test.ts`
  confere: resposta que vale começa com a letra; "não começa com X" não começa; "não é …" começa com a letra (errada só pela
  categoria); pontos 10/5/0 batem com a regra; toda imagem usada existe.
- `web/src/estilo.css`: medidas em vmin/vh. Animações com transform/opacity; as marcações usam a propriedade `translate`
  para centralizar porque a animação de entrada usa `transform`.
- `web/public/img/*.webp`: prints do jogo (avatares de outros jogadores desfocados) e capturas do site stopots.com.
- O endereço raiz redireciona para `slide/` (`web/src/main.tsx`); o build copia `index.html` para `slide/` (Pages não tem fallback de SPA).

## Verificação
`npm run check && npm test && npm run build`, depois `npm run dev` e `npm run slides`: tira print de cada slide em
1366×768 e 1920×1080 (Chrome instalado, `PW_CHANNEL` troca) e falha se algo passar da tela, se etiquetas se cobrirem ou
se alguma imagem não carregar. Em produção: `E2E_URL=https://fernandobalbino.github.io/stopots-slide/ npm run slides`.
