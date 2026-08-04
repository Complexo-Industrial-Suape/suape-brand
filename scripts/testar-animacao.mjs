import { JSDOM } from 'jsdom';
import gsapPkg from 'gsap';

const gsap = gsapPkg.gsap || gsapPkg.default || gsapPkg;

const KIT = new URL('../core/animacao.js', import.meta.url).href;
const { montarSVG, criarTimeline, montarSemAnimacao } = await import(KIT);

const dom = new JSDOM('<!doctype html><html><body></body></html>', { pretendToBeVisual: true });
// GSAP e o motor precisam dos globais do DOM
for (const chave of ['window', 'document', 'Element', 'SVGElement', 'HTMLElement', 'CSS', 'requestAnimationFrame', 'cancelAnimationFrame', 'getComputedStyle']) {
  Object.defineProperty(globalThis, chave, {
    value: chave === 'window' ? dom.window : dom.window[chave],
    configurable: true,
    writable: true,
  });
}
gsap.registerPlugin?.();

let falhas = 0;
const checar = (cond, msg) => {
  console.log(`${cond ? '  ok  ' : ' FALHA'} ${msg}`);
  if (!cond) falhas++;
};

for (const formato of ['horizontal', 'quadrado']) {
  for (const estilo of ['caindo', 'convergencia']) {
    console.log(`\n--- ${formato} / ${estilo} ---`);

    const raiz = dom.window.document.createElement('div');
    raiz.innerHTML = montarSVG(formato);
    const legenda = dom.window.document.createElement('div');
    legenda.className = 'suape-legenda';
    legenda.innerHTML = '<h2></h2><p></p><div class="suape-filete"></div>';
    dom.window.document.body.append(raiz, legenda);

    let completou = false;
    const tocados = [];
    const som = {
      tocarImpacto: (alt, pesado) => tocados.push({ alt, pesado }),
      tocarConclusao: () => tocados.push({ fim: true }),
    };

    const linha = criarTimeline(gsap, {
      raiz, viewport: raiz, legenda, cartao: raiz,
      formato, estilo, som,
      aoCompletar: () => { completou = true; },
    });

    const dur = linha.duration();
    checar(dur > 2.5 && dur < 5, `duração plausível: ${dur.toFixed(2)}s`);

    // Estado inicial: peças fora de posição
    const primeira = raiz.querySelector('svg > *');
    const yInicial = gsap.getProperty(primeira, 'y');
    checar(yInicial !== 0, `peças começam deslocadas (y=${yInicial})`);

    // Avança até o fim
    linha.progress(1);
    linha.eventCallback('onComplete')?.();

    const todas = [...raiz.querySelectorAll('svg > *')];
    const foraDePosicao = todas.filter((el) => {
      const x = Math.round(gsap.getProperty(el, 'x'));
      const y = Math.round(gsap.getProperty(el, 'y'));
      const r = Math.round(gsap.getProperty(el, 'rotation'));
      const o = gsap.getProperty(el, 'opacity');
      return x !== 0 || y !== 0 || r !== 0 || Math.abs(o - 1) > 0.01;
    });
    checar(foraDePosicao.length === 0,
      `todas as ${todas.length} peças chegam encaixadas` +
      (foraDePosicao.length ? ` (falharam: ${foraDePosicao.map(e => e.id).join(', ')})` : ''));

    const escalas = todas.filter((el) => Math.abs(gsap.getProperty(el, 'scaleX') - 1) > 0.01
                                      || Math.abs(gsap.getProperty(el, 'scaleY') - 1) > 0.01);
    checar(escalas.length === 0, `squash & stretch resolve para escala 1`);

    checar(completou, 'callback de conclusão dispara');
    checar(gsap.getProperty(legenda, 'opacity') === 1, 'legenda fica visível');
    checar(gsap.getProperty(legenda.querySelector('.suape-filete'), 'scaleX') === 1, 'filete expande');

    const impactos = tocados.filter(t => !t.fim).length;
    checar(impactos === todas.length, `um som por peça: ${impactos}/${todas.length}`);

    linha.kill();
    raiz.remove(); legenda.remove();
  }
}

// montarSemAnimacao
console.log('\n--- movimento reduzido ---');
const raiz = dom.window.document.createElement('div');
raiz.innerHTML = montarSVG('horizontal');
dom.window.document.body.append(raiz);
montarSemAnimacao(gsap, { raiz, formato: 'horizontal' });
const ok = [...raiz.querySelectorAll('svg > *')].every(el =>
  gsap.getProperty(el, 'y') === 0 && gsap.getProperty(el, 'opacity') === 1);
checar(ok, 'marca montada imediatamente, sem animação');

// erros esperados
console.log('\n--- validação de entrada ---');
try { montarSVG('inexistente'); checar(false, 'formato inválido deveria falhar'); }
catch (e) { checar(/formato desconhecido/.test(e.message), 'formato inválido dá erro claro'); }
try { criarTimeline(gsap, { raiz, estilo: 'nada' }); checar(false, 'estilo inválido deveria falhar'); }
catch (e) { checar(/estilo desconhecido/.test(e.message), 'estilo inválido dá erro claro'); }

console.log(`\n${falhas === 0 ? 'TODOS OS TESTES PASSARAM' : falhas + ' FALHA(S)'}`);
process.exit(falhas === 0 ? 0 : 1);
