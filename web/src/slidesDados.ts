// Exemplos dos slides. `tests/slides.test.ts` confere que cada ✓/✗ bate com a letra e com o motivo escrito.

export type Resposta = { texto: string; vale: boolean; motivo?: string };
export type Exemplo = { categoria: string; letra?: string; respostas: Resposta[] };

/** Sem acento e minúscula: MAÇÃ → maca. */
export const normalizar = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
export const comecaCom = (texto: string, letra: string) => normalizar(texto).startsWith(normalizar(letra));

const sim = (texto: string): Resposta => ({ texto, vale: true });
const nao = (texto: string, motivo: string): Resposta => ({ texto, vale: false, motivo });

/** Só a categoria: o que é fruta fica verde, o resto fica vermelho. */
export const FRUTA: Exemplo = {
  categoria: 'Fruta',
  respostas: [
    sim('MAÇÃ'), nao('PÃO', 'não é fruta'), sim('MELANCIA'), nao('CANETA', 'não é fruta'),
    sim('BANANA'), sim('UVA'), nao('CADEIRA', 'não é fruta'), sim('MORANGO'),
    sim('ABACAXI'), nao('SAPATO', 'não é fruta'), sim('LARANJA'), nao('ARROZ', 'não é fruta'),
  ],
};

/** Categoria + letra: tem que ser fruta E começar com M. */
export const FRUTA_M: Exemplo = {
  categoria: 'Fruta',
  letra: 'M',
  respostas: [
    sim('MAÇÃ'), nao('BANANA', 'não começa com M'), sim('MELANCIA'), nao('MESA', 'não é fruta'),
    sim('MANGA'), nao('UVA', 'não começa com M'), sim('MORANGO'), nao('MACARRÃO', 'não é fruta'),
    sim('MAMÃO'), nao('PERA', 'não começa com M'), sim('MELÃO'), nao('MEIA', 'não é fruta'),
  ],
};

export const ANIMAL_C: Exemplo = {
  categoria: 'Animal',
  letra: 'C',
  respostas: [
    sim('CACHORRO'), nao('CANETA', 'não é animal'), sim('CAVALO'), nao('GATO', 'não começa com C'),
    sim('COELHO'), nao('CADEIRA', 'não é animal'), sim('CAMELO'), nao('COXINHA', 'não é animal'),
    sim('COBRA'), nao('PATO', 'não começa com C'), sim('CORUJA'), nao('CAMISA', 'não é animal'),
  ],
};

/** Rodada simulada: o que o jogador escreve em cada categoria com a letra M. */
export const TICTAC = {
  letra: 'M',
  categorias: [['Fruta', 'MANGA'], ['Animal', 'MACACO'], ['Nome', 'MARIANA'], ['Cor', 'MARROM'], ['Objeto', 'MESA'], ['País', 'MÉXICO']] as [string, string][],
};

/** Pontos de uma categoria (FRUTA com M): certa e só sua = 10, certa repetida = 5, errada ou em branco = 0. */
export const PONTOS = {
  letra: 'M',
  categoria: 'Fruta',
  jogadores: [
    { nome: 'Ana', resposta: 'MANGA', vale: true, pontos: 10, nota: 'só ela escreveu' },
    { nome: 'Bruno', resposta: 'MAÇÃ', vale: true, pontos: 5, nota: 'repetida' },
    { nome: 'Carla', resposta: 'MAÇÃ', vale: true, pontos: 5, nota: 'repetida' },
    { nome: 'Davi', resposta: 'MESA', vale: false, pontos: 0, nota: 'não é fruta' },
    { nome: 'Eva', resposta: '', vale: false, pontos: 0, nota: 'em branco' },
  ],
};
