// /slide: apresentação para explicar o StopotS na TV antes da partida. Pouco texto, muita imagem: prints do jogo com
// marcações, ilustrações do "Como jogar" do site e exemplos de respostas que valem (verde) ou não (vermelho).
// → / espaço / clique avançam, ← volta, F = tela cheia, Home/End = primeiro/último.
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { ANIMAL_C, FRUTA, FRUTA_M, PONTOS, TICTAC, comecaCom, type Exemplo } from './slidesDados.ts';

const IMG = (nome: string) => `${import.meta.env.BASE_URL}img/${nome}.webp`;
const ordem = (i: number) => ({ '--i': i }) as CSSProperties;

function pedirTelaCheia() {
  if (document.fullscreenElement) void document.exitFullscreen();
  else void document.documentElement.requestFullscreen?.().catch(() => {});
}

// ---------- peças ----------
function Letra({ letra, className = '' }: { letra: string; className?: string }) {
  return (
    <div className={`letra ${className}`}>
      <small>Letra</small>
      <b key={letra}>{letra}</b>
    </div>
  );
}

const ALFABETO = 'ABCDEFGHIJLMNOPRSTUV';
/** A letra gira e para numa das `finais` (uma por volta). */
function Roleta({ finais, className = '' }: { finais: string; className?: string }) {
  const [letra, setLetra] = useState(finais[0]);
  const [girando, setGirando] = useState(false);
  useEffect(() => {
    const timers: number[] = [];
    const em = (ms: number, f: () => void) => void timers.push(window.setTimeout(f, ms));
    let volta = 0;
    const gira = () => {
      const alvo = finais[volta++ % finais.length];
      setGirando(true);
      let t = 0;
      for (let n = 0; n < 16; n++) {
        t += 45 + n * 10; // vai freando
        const l = ALFABETO[(n * 7 + volta * 5) % ALFABETO.length];
        em(t, () => setLetra(l));
      }
      em(t + 180, () => { setLetra(alvo); setGirando(false); });
      em(t + 3600, gira);
    };
    em(800, gira);
    return () => timers.forEach(clearTimeout);
  }, [finais]);
  return <Letra letra={letra} className={`${girando ? 'girando' : 'parou'} ${className}`} />;
}

type Marca = { x: number; y: number; texto: ReactNode; lado?: 'dir' | 'esq' | 'cima' | 'baixo'; tipo?: 'info' | 'ok' | 'nao'; n?: number };
/** Print do jogo com marcações (x/y em % da imagem). */
function Foto({ img, alt, marcas = [], className = '' }: { img: string; alt: string; marcas?: Marca[]; className?: string }) {
  return (
    <figure className={`foto ${className}`}>
      <img src={IMG(img)} alt={alt} draggable={false} />
      {marcas.map((m, i) => (
        <span key={i} className={`marca ${m.lado ?? 'dir'} ${m.tipo ?? 'info'}`}
          style={{ left: `${m.x}%`, top: `${m.y}%`, '--i': i } as CSSProperties}>
          <i>{m.tipo === 'ok' ? '✓' : m.tipo === 'nao' ? '✗' : (m.n ?? i + 1)}</i>
          <em>{m.texto}</em>
        </span>
      ))}
    </figure>
  );
}

function Ilustra({ img, className = '' }: { img: string; className?: string }) {
  return <div className={`palco ${className}`}><img src={IMG(img)} alt="" draggable={false} /></div>;
}

function Passos({ itens }: { itens: ReactNode[] }) {
  return (
    <ol className="passos">
      {itens.map((t, i) => <li key={i} style={ordem(i)}><i>{i + 1}</i><span>{t}</span></li>)}
    </ol>
  );
}

function BotaoStop({ className = '' }: { className?: string }) {
  return <span className={`botao-stop ${className}`}><i>!</i>STOP!</span>;
}

function Categoria({ nome, letra, pequeno }: { nome: string; letra?: string; pequeno?: boolean }) {
  return (
    <div className={`ex-topo${pequeno ? ' pequeno' : ''}`}>
      {letra && <Letra letra={letra} />}
      <span className="categoria"><small>Categoria</small>{nome.toUpperCase()}</span>
    </div>
  );
}

const Relogio = () => (
  <svg className="relogio" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="13" r="9" fill="none" stroke="currentColor" strokeWidth="2.4" />
    <path d="M12 8v5l3 2M9 2h6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

const MOEDAS: [string, number, number, number][] = [
  ['A', 5, 12, 0], ['M', 46, 7, 1.2], ['C', 9, 80, 2.1], ['P', 90, 86, 0.6], ['B', 93, 9, 1.7],
  ['S', 54, 88, 2.6], ['T', 2, 46, 0.9], ['R', 34, 84, 1.5], ['L', 74, 4, 2.3], ['F', 97, 50, 3],
];

// ---------- telas ----------
function Capa() {
  return (
    <div className="capa">
      <div className="moedas" aria-hidden="true">
        {MOEDAS.map(([l, x, y, d]) => <span key={l} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `-${d}s` }}>{l}</span>)}
      </div>
      <div className="capa-texto">
        <span className="chip">Antes de jogar</span>
        <h1>Como jogar<br /><b>StopotS</b></h1>
        <p>Letra sorteada, categorias e <b>STOP!</b></p>
      </div>
      <div className="capa-foto">
        <div className="capa-flutua">
          <img src={IMG('jogo-partida')} alt="Partida do StopotS na letra C" draggable={false} />
          <Roleta finais="CMAPB" className="capa-roleta" />
        </div>
      </div>
    </div>
  );
}

function Entrar() {
  return (
    <div className="lado">
      <Foto img="site-inicio" alt="Tela inicial do StopotS com avatar, nome e botões" className="foto-site" marcas={[
        { x: 16.5, y: 51.5, n: 2, texto: 'Avatar', lado: 'dir' },
        { x: 16.5, y: 69.8, n: 3, texto: 'Seu nome', lado: 'baixo' },
      ]} />
      <Passos itens={[
        <>Abra o <b>link da sala</b> que o professor mandar</>,
        <>Escolha seu <b>avatar</b></>,
        <>Escreva <b>seu nome</b> de verdade</>,
        <>Entre e <b>espere</b> a partida começar</>,
      ]} />
    </div>
  );
}

function Sorteio() {
  return (
    <div className="lado">
      <Ilustra img="ilustra-letra" />
      <div className="sorteio">
        <Roleta finais="CMAPB" className="grande" />
        <p>Cada rodada começa com <b>uma letra nova</b></p>
      </div>
    </div>
  );
}

function Partida() {
  return (
    <Foto img="jogo-partida" alt="Partida do StopotS: letra C, doze categorias preenchidas, barra de tempo e botão STOP!" className="foto-partida" marcas={[
      { x: 55.6, y: 11, texto: 'Letra da rodada: C', lado: 'dir' },
      { x: 33, y: 39.6, texto: <>AVE com C: <b>CANÁRIO</b></>, lado: 'esq' },
      { x: 46.4, y: 82.3, texto: 'O tempo está correndo', lado: 'esq' },
      { x: 58.8, y: 92, texto: 'Terminou? STOP!', lado: 'dir' },
    ]} />
  );
}

/** Rodada simulada: as palavras vão sendo digitadas, a barra de tempo desce e no fim alguém aperta STOP!. */
function Tictac() {
  const { letra, categorias } = TICTAC;
  const vazio = () => categorias.map(() => '');
  const [ciclo, setCiclo] = useState(0);
  const [textos, setTextos] = useState<string[]>(vazio);
  const [stop, setStop] = useState(false);
  useEffect(() => {
    const timers: number[] = [];
    const em = (ms: number, f: () => void) => void timers.push(window.setTimeout(f, ms));
    let t = 900;
    categorias.forEach(([, palavra], i) => {
      for (let k = 1; k <= palavra.length; k++) {
        em(t + k * 140, () => setTextos((v) => v.map((x, j) => (j === i ? palavra.slice(0, k) : x))));
      }
      t += palavra.length * 140 + 380;
    });
    em(t + 250, () => setStop(true));
    em(t + 4300, () => { setTextos(vazio()); setStop(false); setCiclo((c) => c + 1); });
    return () => timers.forEach(clearTimeout);
  }, [ciclo]);
  const ativo = stop ? -1 : textos.findIndex((x, i) => x.length < categorias[i][1].length);
  return (
    <div className={`tabuleiro${stop ? ' parado' : ''}`} key={ciclo}>
      <div className="tab-topo">
        <span className="tab-rodada">Rodada <b>1</b>/8</span>
        <Letra letra={letra} />
      </div>
      <div className="tab-grade">
        {categorias.map(([cat, palavra], i) => (
          <div key={cat} className={`campo${i === ativo ? ' ativo' : ''}${textos[i] === palavra ? ' cheio' : ''}`}>
            <small>{cat}</small>
            <span>{textos[i]}{i === ativo && <i className="cursor" />}</span>
          </div>
        ))}
      </div>
      <div className="tab-tempo"><Relogio /><div className="barra"><i /></div></div>
      <div className="tab-acoes"><BotaoStop className={stop ? 'apertado' : ''} /></div>
      {stop && <div className="carimbo"><b>STOP!</b><span>Todo mundo para de escrever</span></div>}
    </div>
  );
}

function Stop() {
  return (
    <div className="lado">
      <Ilustra img="ilustra-stop" />
      <div className="stop-info">
        <BotaoStop className="gigante" />
        <ul className="fatos">
          <li style={ordem(0)}>Preencheu tudo? <b>Aperte STOP!</b></li>
          <li style={ordem(1)}>A rodada <b>acaba para todo mundo</b></li>
          <li style={ordem(2)}>Se o <b>tempo acabar</b>, também acaba</li>
        </ul>
      </div>
    </div>
  );
}

function Avaliar() {
  return (
    <div className="lado">
      <Foto img="jogo-avaliar" alt="Tela de avaliação do StopotS: NOME FEMININO com a letra M; NANA está vermelha" className="foto-avaliar" marcas={[
        { x: 88.5, y: 38.3, tipo: 'ok', texto: 'Verde: vale', lado: 'cima' },
        { x: 80, y: 73.4, tipo: 'nao', texto: 'Não começa com M', lado: 'baixo' },
      ]} />
      <Passos itens={[
        <>Aparece <b>uma categoria</b> por vez, com as respostas de todos</>,
        <>Resposta errada? <b>Clique nela</b>: fica <em className="txt-nao">vermelha</em></>,
        <>As certas ficam <em className="txt-sim">verdes</em>. No fim, aperte <b>AVALIAR</b></>,
      ]} />
    </div>
  );
}

/** Primeira letra em destaque: dourada se bate com a letra da rodada, vermelha se não bate. */
const marcarInicial = (texto: string, letra: string) => (
  <><mark className={comecaCom(texto, letra) ? '' : 'errada'}>{texto[0]}</mark>{texto.slice(1)}</>
);

/** Respostas aparecem e, uma a uma, ficam verdes (valem) ou vermelhas (não valem, com o motivo). */
function Respostas({ categoria, letra, respostas }: Exemplo) {
  return (
    <div className="exemplo">
      <Categoria nome={categoria} letra={letra} />
      <ul className="ex-grade">
        {respostas.map((r, i) => (
          <li key={r.texto} className={`resp ${r.vale ? 'sim' : 'nao'}`} style={ordem(i)}>
            <span>{letra ? marcarInicial(r.texto, letra) : r.texto}</span>
            <i className="resp-sinal" aria-label={r.vale ? 'vale' : 'não vale'}>{r.vale ? '✓' : '✗'}</i>
            {r.motivo && <small>{r.motivo}</small>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Pontos() {
  const { letra, categoria, jogadores } = PONTOS;
  return (
    <div className="pontos">
      <div className="regras">
        <Ilustra img="ilustra-trofeu" className="palco-trofeu" />
        <div className="regra r10" style={ordem(0)}><b>10</b><span>Certa e <strong>só sua</strong></span></div>
        <div className="regra r5" style={ordem(1)}><b>5</b><span>Certa, mas <strong>repetida</strong></span></div>
        <div className="regra r0" style={ordem(2)}><b>0</b><span>Errada ou <strong>em branco</strong></span></div>
      </div>
      <div className="placar">
        <Categoria nome={categoria} letra={letra} pequeno />
        <ul>
          {jogadores.map((j, i) => (
            <li key={j.nome} style={ordem(i)}>
              <span className="avatar" style={{ '--h': 30 + i * 67 } as CSSProperties}>{j.nome[0]}</span>
              <span className="nome">{j.nome}</span>
              <span className={`pill ${j.resposta ? (j.vale ? 'sim' : 'nao') : 'branco'}`}>{j.resposta || '—'}</span>
              <small>{j.nota}</small>
              <b className={`pts p${j.pontos}`}>+{j.pontos}</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const RESUMO: [string, ReactNode][] = [
  ['ilustra-letra', 'Sorteia a letra'],
  ['ilustra-tictac', 'Escreva rápido'],
  ['ilustra-stop', 'STOP!'],
  ['ilustra-avaliar', 'Avalie'],
  ['ilustra-trofeu', 'Some os pontos'],
];
function Resumo() {
  return (
    <div className="resumo">
      <ol>
        {RESUMO.map(([img, txt], i) => (
          <li key={img} style={ordem(i)}><img src={IMG(img)} alt="" draggable={false} /><span><i>{i + 1}</i>{txt}</span></li>
        ))}
      </ol>
      <p className="combinado">Na avaliação, <b>seja justo</b>: vermelho só no que está <b>errado de verdade</b></p>
    </div>
  );
}

const SLIDES: { titulo?: ReactNode; tela: () => ReactNode }[] = [
  { tela: () => <Capa /> },
  { titulo: <>Entre na <em>sala da turma</em></>, tela: () => <Entrar /> },
  { titulo: <>1. A <em>letra</em> é sorteada</>, tela: () => <Sorteio /> },
  { titulo: <>2. Escreva em <em>cada categoria</em></>, tela: () => <Partida /> },
  { titulo: <>Você tem <em>pouco tempo</em> para escrever</>, tela: () => <Tictac /> },
  { titulo: <>3. Terminou? <em>STOP!</em></>, tela: () => <Stop /> },
  { titulo: <>4. Hora de <em>avaliar</em></>, tela: () => <Avaliar /> },
  { titulo: <>Só vale o que é da <em>categoria</em></>, tela: () => <Respostas {...FRUTA} /> },
  { titulo: <>Tem que ser fruta <em>e começar com M</em></>, tela: () => <Respostas {...FRUTA_M} /> },
  { titulo: <>Animal <em>com a letra C</em></>, tela: () => <Respostas {...ANIMAL_C} /> },
  { titulo: <>5. Quem fizer <em>mais pontos</em> ganha</>, tela: () => <Pontos /> },
  { titulo: <>Bora <em>jogar!</em></>, tela: () => <Resumo /> },
];

export function Slides() {
  const [i, setI] = useState(() => Math.min(SLIDES.length, Math.max(1, Number(location.hash.slice(1)) || 1)) - 1);
  useEffect(() => history.replaceState(null, '', `#${i + 1}`), [i]);
  useEffect(() => {
    const ir = (d: number) => setI((v) => Math.max(0, Math.min(SLIDES.length - 1, v + d)));
    const tecla = (e: KeyboardEvent) => {
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) ir(1);
      else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) ir(-1);
      else if (e.key === 'Home') setI(0);
      else if (e.key === 'End') setI(SLIDES.length - 1);
      else if (e.key.toLowerCase() === 'f') pedirTelaCheia();
      else return;
      e.preventDefault();
    };
    addEventListener('keydown', tecla);
    return () => removeEventListener('keydown', tecla);
  }, []);
  const s = SLIDES[i];
  const ir = (d: number) => setI((v) => Math.max(0, Math.min(SLIDES.length - 1, v + d)));
  return (
    <main className="sl" onClick={() => ir(1)}>
      <section className="sl-slide sl-fundo" key={i} aria-roledescription="slide" aria-label={`${i + 1} de ${SLIDES.length}`}>
        {s.titulo && <h1 className="sl-titulo">{s.titulo}</h1>}
        {s.tela()}
      </section>
      <nav className="sl-nav" onClick={(e) => e.stopPropagation()}>
        <button className="btn icone" onClick={() => ir(-1)} disabled={i === 0} aria-label="Slide anterior">‹</button>
        <div className="sl-pontos">
          {SLIDES.map((_, k) => <button key={k} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Ir para o slide ${k + 1}`} />)}
        </div>
        <button className="btn icone" onClick={() => ir(1)} disabled={i === SLIDES.length - 1} aria-label="Próximo slide">›</button>
        <button className="btn icone" onClick={pedirTelaCheia} aria-label="Tela cheia" title="Tela cheia (F)">⛶</button>
      </nav>
    </main>
  );
}
