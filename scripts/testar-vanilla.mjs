import { JSDOM } from 'jsdom';
import gsapPkg from 'gsap';
const gsap = gsapPkg.gsap || gsapPkg.default || gsapPkg;

const dom = new JSDOM('<!doctype html><html><body></body></html>', { pretendToBeVisual: true, url: 'http://localhost/' });
for (const k of ['window','document','Element','SVGElement','HTMLElement','CSS','requestAnimationFrame','cancelAnimationFrame','getComputedStyle','sessionStorage']) {
  Object.defineProperty(globalThis, k, { value: k==='window'?dom.window:dom.window[k], configurable:true, writable:true });
}
globalThis.gsap = gsap;  // o módulo vanilla espera o GSAP global, como via <script>

const { exibirSplash } = await import(new URL('../vanilla/suape-splash.js', import.meta.url).href);

let falhas = 0;
const checar = (c,m) => { console.log(`${c?'  ok  ':' FALHA'} ${m}`); if(!c) falhas++; };

// 1. Injeção e estrutura
const ctrl = exibirSplash({ permitirPular: true, duracaoSaida: 10 });
const splash = document.querySelector('.suape-splash');
checar(!!splash, 'splash injetada no body');
checar(splash.getAttribute('role') === 'status', 'tem role=status para leitores de tela');
checar(!!splash.querySelector('svg'), 'SVG da marca renderizado');
checar(splash.querySelectorAll('svg > *').length === 14, 'as 14 peças presentes');
checar(!!splash.querySelector('.suape-legenda'), 'legenda presente');
checar(splash.textContent.includes('COORDENADORIA DE INOVAÇÃO'), 'texto institucional exato');
checar(!!splash.querySelector('.suape-splash__pular'), 'botão de pular presente');

// 2. Encerramento remove do DOM
ctrl.encerrar();
checar(splash.classList.contains('suape-splash--saindo'), 'aplica classe de saída');
await new Promise(r => setTimeout(r, 60));
checar(!document.querySelector('.suape-splash'), 'removida do DOM ao encerrar');

// 3. Formato quadrado
exibirSplash({ formato: 'quadrado', duracaoSaida: 10 }).encerrar();
await new Promise(r => setTimeout(r, 60));
checar(!document.querySelector('.suape-splash'), 'formato quadrado também limpa');

// 4. umaVezPorSessao
let vezes = 0;
const conta = () => vezes++;
exibirSplash({ umaVezPorSessao: true, duracaoSaida: 10, aoFinalizar: conta }).encerrar();
await new Promise(r => setTimeout(r, 60));
const segunda = exibirSplash({ umaVezPorSessao: true, aoFinalizar: conta });
checar(segunda === null, 'segunda chamada na mesma sessão é pulada');
checar(vezes === 2, 'aoFinalizar dispara mesmo quando pulada (não trava o app)');
checar(!document.querySelector('.suape-splash'), 'nada injetado na segunda vez');

console.log(`\n${falhas===0?'TODOS OS TESTES PASSARAM':falhas+' FALHA(S)'}`);
if (falhas) throw new Error('falhou');
