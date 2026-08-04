/* ==========================================================================
   Exemplo de aplicação completa com a marca
   --------------------------------------------------------------------------
   Não é um componente do kit — é uma referência de uso, para copiar pedaços.
   ========================================================================== */

import { useState } from 'react';

import {
  EnvolverComSplash,
  MarcaAnimada,
  SuapeBotao,
  SuapeCabecalho,
  SuapeCartao,
  SuapeCartaoCabecalho,
  SuapeCartaoCorpo,
  SuapeCartaoRodape,
  SuapeEntrada,
  SuapeEtiqueta,
  SuapeRodape,
  SuapeSelecao,
} from './index';

import '../core/tokens.css';
import '../core/fontes.css';
import '../core/base.css';

export default function Exemplo() {
  return (
    <EnvolverComSplash umaVezPorSessao permitirPular>
      <Aplicacao />
    </EnvolverComSplash>
  );
}

function Aplicacao() {
  const [nome, setNome] = useState('');
  const [enviado, setEnviado] = useState(false);

  // Validação só depois da primeira tentativa de envio: acusar erro enquanto a
  // pessoa ainda está digitando é hostil.
  const erroNome = enviado && !nome.trim() ? 'Informe o nome do projeto.' : undefined;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SuapeCabecalho
        titulo="Portal de Inovação"
        itens={[
          { rotulo: 'Início', href: '#', atual: true },
          { rotulo: 'Projetos', href: '#projetos' },
          { rotulo: 'Indicadores', href: '#indicadores' },
        ]}
        acoes={<SuapeBotao variante="sutil" tamanho="pequeno">Sair</SuapeBotao>}
      />

      <main style={{ flex: 1, maxWidth: 900, margin: '0 auto', padding: 'var(--suape-esp-7) var(--suape-esp-5)' }}>
        <h1>Novo projeto</h1>
        <p style={{ color: 'var(--suape-texto-suave)' }}>
          Registre uma iniciativa da Coordenadoria de Inovação.
        </p>

        <SuapeCartao assinado style={{ marginTop: 'var(--suape-esp-6)' }}>
          <SuapeCartaoCabecalho
            titulo="Dados do projeto"
            descricao="Campos marcados com * são obrigatórios"
            acoes={<SuapeEtiqueta>Rascunho</SuapeEtiqueta>}
          />

          <SuapeCartaoCorpo>
            <form
              id="formProjeto"
              onSubmit={(e) => { e.preventDefault(); setEnviado(true); }}
              style={{ display: 'grid', gap: 'var(--suape-esp-5)' }}
            >
              <SuapeEntrada
                rotulo="Nome do projeto"
                obrigatorio
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex.: Painel de Indicadores Portuários"
                ajuda="Como aparecerá nos relatórios institucionais."
                erro={erroNome}
              />

              <SuapeSelecao rotulo="Estágio" defaultValue="ideacao">
                <option value="ideacao">Ideação</option>
                <option value="piloto">Piloto</option>
                <option value="producao">Produção</option>
              </SuapeSelecao>
            </form>
          </SuapeCartaoCorpo>

          <SuapeCartaoRodape>
            {/* type="submit" + form: o botão pode ficar fora do <form> */}
            <SuapeBotao type="submit" form="formProjeto">Salvar projeto</SuapeBotao>
            <SuapeBotao variante="sutil">Cancelar</SuapeBotao>
          </SuapeCartaoRodape>
        </SuapeCartao>

        <h2 style={{ marginTop: 'var(--suape-esp-8)' }}>Marca animada em contexto</h2>
        <p style={{ color: 'var(--suape-texto-suave)' }}>
          A mesma animação da abertura, embutida num bloco da página.
        </p>
        <SuapeCartao style={{ padding: 'var(--suape-esp-6)' }}>
          <MarcaAnimada formato="quadrado" estilo="convergencia" controles repetir />
        </SuapeCartao>
      </main>

      <SuapeRodape />
    </div>
  );
}
