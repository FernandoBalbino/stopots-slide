# Como jogar StopotS 🛑

Slides para passar na TV **antes** de jogar [StopotS](https://stopots.com/pt) (Stop / Adedanha online) com a turma.
Pouco texto e muita imagem: prints do jogo com marcações, as ilustrações do "Como jogar" do site e exemplos de
respostas que **valem (verde)** ou **não valem (vermelho)**.

- **Slides:** https://fernandobalbino.github.io/stopots-slide/slide/
- Teclas: **→ / espaço / clique** avançam, **←** volta, **F** tela cheia, **Home / End** primeiro / último.
  O número do slide fica no endereço (`/slide/#8` abre direto no exemplo das frutas).

## Os 12 slides
1. **Capa** — print de uma partida e a letra girando.
2. **Entre na sala da turma** — tela inicial do site: link da sala, avatar e nome.
3. **A letra é sorteada** — a letra gira e para numa letra nova a cada rodada.
4. **Escreva em cada categoria** — print da partida (letra C) com marcações: letra, AVE → CANÁRIO, tempo e STOP!.
5. **Você tem pouco tempo para escrever** — rodada simulada: as palavras com M vão sendo digitadas, a barra de tempo desce e alguém aperta STOP!.
6. **Terminou? STOP!** — a rodada acaba para todo mundo (ou quando o tempo acaba).
7. **Hora de avaliar** — print da avaliação: verde vale, clique na errada para ficar vermelha, depois AVALIAR.
8. **Só vale o que é da categoria** — FRUTA: maçã, melancia, banana… ✓ e pão, caneta, cadeira… ✗.
9. **Tem que ser fruta e começar com M** — banana ✗ (não começa com M), mesa ✗ (não é fruta).
10. **Animal com a letra C** — cachorro ✓, caneta ✗, gato ✗…
11. **Quem fizer mais pontos ganha** — 10 (certa e só sua), 5 (repetida), 0 (errada ou em branco), com um exemplo.
12. **Bora jogar!** — resumo em 5 passos e o combinado de avaliar com justiça.

Para trocar os exemplos, edite `web/src/slidesDados.ts` (o teste confere se cada ✓/✗ bate com a letra e o motivo).

## Desenvolvimento
```bash
npm install
npm run dev                          # http://localhost:5173/stopots-slide/slide/
npm run check && npm test && npm run build
npm run slides                       # com o dev rodando: print de cada slide em 1366×768 e 1920×1080 (qa-evidence/slides)
```
Publicado no GitHub Pages pelo Actions (`.github/workflows/pages.yml`) a cada push na `main`.

## Imagens
`web/public/img/`: `jogo-partida` e `jogo-avaliar` são prints de partidas (com os avatares dos jogadores desfocados);
`site-inicio` e `ilustra-*` são capturas da tela inicial e das ilustrações do "Como jogar" de stopots.com.
StopotS é um jogo da Onrizon; as imagens estão aqui só para explicar o jogo em sala de aula.
