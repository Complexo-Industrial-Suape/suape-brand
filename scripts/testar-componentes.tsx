import { renderToStaticMarkup } from 'react-dom/server';
import {
  SuapeLogo, SuapeBotao, SuapeCartao, SuapeCartaoCabecalho, SuapeCartaoCorpo,
  SuapeEntrada, SuapeEtiqueta, SuapeCabecalho, SuapeRodape,
} from '../react/index';

let falhas = 0;
const checar = (cond: boolean, msg: string) => {
  console.log(`${cond ? '  ok  ' : ' FALHA'} ${msg}`);
  if (!cond) falhas++;
};

// Logo
const logo = renderToStaticMarkup(<SuapeLogo formato="horizontal" altura={40} />);
checar(logo.includes('id="corner-tl"') && logo.includes('id="letter-e"'), 'logo horizontal traz as 14 peças');
checar(logo.includes('aria-label="SUAPE'), 'logo tem rótulo acessível');

const logoQ = renderToStaticMarkup(<SuapeLogo formato="quadrado" />);
checar(logoQ.includes('id="sq-letter-c"'), 'logo quadrada traz as peças CIN');

const logoMono = renderToStaticMarkup(<SuapeLogo monocromatica />);
checar(logoMono.includes('suape-em-azul'), 'versão monocromática aplica a classe');

// Botão
const btn = renderToStaticMarkup(<SuapeBotao variante="destaque" tamanho="grande" bloco>Salvar</SuapeBotao>);
checar(btn.includes('suape-btn--destaque') && btn.includes('suape-btn--grande') && btn.includes('suape-btn--bloco'),
  'botão compõe variante, tamanho e bloco');
checar(btn.includes('type="button"'), 'botão tem type explícito (não envia formulário sem querer)');

// Campo com erro: acessibilidade
const campo = renderToStaticMarkup(
  <SuapeEntrada rotulo="Nome" obrigatorio erro="Campo obrigatório" ajuda="Seu nome completo" />
);
checar(campo.includes('aria-invalid="true"'), 'campo com erro marca aria-invalid');
checar(/aria-describedby="[^"]*ajuda[^"]*erro/.test(campo), 'aria-describedby aponta ajuda e erro');
const idCampo = /id="([^"]+)"[^>]*class="suape-entrada"/.exec(campo)?.[1]
             ?? /class="suape-entrada"[^>]*id="([^"]+)"/.exec(campo)?.[1];
checar(!!idCampo && campo.includes(`for="${idCampo}"`), 'label amarrada ao input pelo id gerado');
checar(campo.includes('required'), 'obrigatorio vira required');

// Dois campos na mesma página não colidem de id
const dois = renderToStaticMarkup(<div><SuapeEntrada rotulo="A" /><SuapeEntrada rotulo="B" /></div>);
const ids = [...dois.matchAll(/for="([^"]+)"/g)].map(m => m[1]);
checar(ids.length === 2 && ids[0] !== ids[1], `ids únicos entre instâncias (${ids.join(', ')})`);

// Cartão
const cartao = renderToStaticMarkup(
  <SuapeCartao assinado variante="elevado">
    <SuapeCartaoCabecalho titulo="Título" descricao="Descrição" acoes={<SuapeEtiqueta>Novo</SuapeEtiqueta>} />
    <SuapeCartaoCorpo>Conteúdo</SuapeCartaoCorpo>
  </SuapeCartao>
);
checar(cartao.includes('suape-cartao--assinado') && cartao.includes('suape-cartao--elevado'), 'cartão compõe variantes');
checar(cartao.includes('suape-etiqueta') && cartao.includes('Conteúdo'), 'cartão renderiza ações e corpo');

// Cabeçalho
const cab = renderToStaticMarkup(
  <SuapeCabecalho titulo="Sistema" variante="azul"
    itens={[{ rotulo: 'Início', href: '/', atual: true }, { rotulo: 'Obras', href: '/obras' }]} />
);
checar(cab.includes('suape-cabecalho--azul'), 'cabeçalho azul aplica a variante');
checar(cab.includes('aria-current="page"'), 'item atual marcado para leitores de tela');
checar(cab.includes('aria-label="Navegação principal"'), 'nav tem rótulo');
checar(cab.includes('id="corner-tl"'), 'cabeçalho embute a logo');

// Rodapé
const rod = renderToStaticMarkup(<SuapeRodape />);
checar(rod.includes(String(new Date().getFullYear())), 'rodapé traz o ano corrente');
checar(rod.includes('Coordenadoria de Inovação'), 'rodapé traz a assinatura institucional');

console.log(`\n${falhas === 0 ? 'TODOS OS TESTES PASSARAM' : falhas + ' FALHA(S)'}`);
// Exceção em vez de process.exit: mantém o arquivo livre de @types/node, para
// que ele não quebre o type-check do projeto que hospeda o kit.
if (falhas > 0) throw new Error(`${falhas} falha(s) nos componentes`);
