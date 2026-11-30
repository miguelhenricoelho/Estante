import { estado, atualizar } from '../estado/estado.js';
import { criarCapa } from '../capas/capas.js';
import { removerLivro } from '../api/api.js';
import { usuarioAtual, abrirConta } from '../conta/conta.js';
import { mostrarToast } from '../toast/toast.js';
import { esc, dataLegivel, dataHora, normalizar, prepararDialog, fecharDialog } from '../util/util.js';

const dialog = document.getElementById('detalhes');
const conteudo = document.getElementById('detalhes-conteudo');

let origem = null;
let livroAtual = null;

const ICONE_LIXEIRA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';

function render(livro) {
  livroAtual = livro;
  const doMesmoAutor = estado.livros.filter(
    (l) => l.id !== livro.id && normalizar(l.autor) === normalizar(livro.autor)
  );

  conteudo.innerHTML = `
    <div class="det-palco">
      <div class="det-capa"></div>
    </div>

    <div class="det-corpo">
      ${livro.categoria ? `<p class="rotulo">${esc(livro.categoria)}</p>` : ''}
      <h2 class="det-titulo" id="detalhes-titulo">${esc(livro.nome)}</h2>
      <p class="det-autor">por <strong>${esc(livro.autor)}</strong></p>

      <p class="det-descricao">${livro.descricao ? esc(livro.descricao) : '<span class="det-vazio">Sem descrição cadastrada.</span>'}</p>

      <dl class="det-ficha">
        <div><dt>Editora</dt><dd>${esc(livro.editora || '—')}</dd></div>
        <div><dt>Publicação</dt><dd>${esc(dataLegivel(livro.data_publicacao))}</dd></div>
        <div><dt>Categoria</dt><dd>${esc(livro.categoria || '—')}</dd></div>
        <div><dt>No acervo desde</dt><dd>${esc(dataHora(livro.createdAt))}</dd></div>
        <div><dt>ID</dt><dd class="det-mono">#${esc(String(livro.id ?? '—').padStart(3, '0'))}</dd></div>
      </dl>

      ${doMesmoAutor.length ? `
        <section class="det-relacionados">
          <h3>Mais de ${esc(livro.autor)}</h3>
          <ul>
            ${doMesmoAutor.map((l) => `
              <li><button type="button" data-id="${esc(l.id)}">
                <span class="det-rel-capa"></span>
                <span><strong>${esc(l.nome)}</strong><small>${esc(dataLegivel(l.data_publicacao))}</small></span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
              </button></li>`).join('')}
          </ul>
        </section>` : ''}

      <section class="det-perigo" id="det-perigo">
        <div class="det-perigo-padrao">
          <div class="det-perigo-texto">
            <strong>Remover do acervo</strong>
            <small>O livro é apagado do banco de dados.</small>
          </div>
          <button type="button" class="btn-remover" data-acao="remover">${ICONE_LIXEIRA}Remover</button>
        </div>
        <div class="det-perigo-confirmar">
          <p>Remover <b>${esc(livro.nome)}</b> de vez? Não dá para desfazer.</p>
          <div class="det-perigo-botoes">
            <button type="button" class="btn btn-fantasma" data-acao="cancelar">Cancelar</button>
            <button type="button" class="btn btn-perigo" data-acao="confirmar">
              <span class="btn-texto">Sim, remover</span>
              <span class="btn-spinner" aria-hidden="true"></span>
            </button>
          </div>
        </div>
      </section>
    </div>
  `;

  conteudo.querySelector('.det-capa').append(criarCapa(livro, { tamanho: 'g' }));
  conteudo.querySelectorAll('.det-relacionados button').forEach((btn) => {
    const rel = estado.livros.find((l) => String(l.id) === btn.dataset.id);
    if (rel) btn.querySelector('.det-rel-capa').append(criarCapa(rel, { tamanho: 'p' }));
  });

  // Fundo do palco acompanha a cor da capa
  const capa = conteudo.querySelector('.capa');
  dialog.style.setProperty('--palco', capa.style.getPropertyValue('--capa-fundo'));
}

export function abrirDetalhes(livro, elementoOrigem) {
  origem = elementoOrigem ?? document.activeElement;
  render(livro);
  conteudo.scrollTop = 0;
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('.gaveta-fechar').focus({ preventScroll: true });
}

// ---------- Remoção ----------
function confirmando(ativo) {
  const painel = document.getElementById('det-perigo');
  if (!painel) return;
  painel.classList.toggle('det-perigo--confirmando', ativo);
  painel.querySelector(ativo ? '[data-acao="cancelar"]' : '[data-acao="remover"]')?.focus({ preventScroll: true });
  if (ativo) painel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Só quem está logado remove livros
function pedirRemocao() {
  if (usuarioAtual()) return confirmando(true);
  const livro = livroAtual;
  fecharDialog(dialog);
  abrirConta({
    motivo: 'Entre na sua conta para remover livros.',
    aoEntrar: () => {
      abrirDetalhes(livro, origem);
      requestAnimationFrame(() => confirmando(true));
    }
  });
}

async function confirmarRemocao() {
  const livro = livroAtual;
  if (!livro) return;
  const botao = conteudo.querySelector('[data-acao="confirmar"]');
  botao.disabled = true;
  botao.classList.add('btn--carregando');

  try {
    await removerLivro(livro.id);
    origem = null;
    fecharDialog(dialog);
    atualizar({
      livros: estado.livros.filter((l) => l.id !== livro.id),
      destaque: null
    });
    mostrarToast(`“${livro.nome}” foi removido do acervo`, 'sucesso');
  } catch (erro) {
    botao.disabled = false;
    botao.classList.remove('btn--carregando');
    mostrarToast(erro.message || 'Não foi possível remover o livro', 'erro');
  }
}

export function iniciarDetalhes() {
  prepararDialog(dialog, () => origem?.focus?.({ preventScroll: true }));

  conteudo.addEventListener('click', (e) => {
    const acao = e.target.closest('[data-acao]')?.dataset.acao;
    if (acao === 'remover') return pedirRemocao();
    if (acao === 'cancelar') return confirmando(false);
    if (acao === 'confirmar') return confirmarRemocao();

    const btn = e.target.closest('.det-relacionados button');
    if (!btn) return;
    const livro = estado.livros.find((l) => String(l.id) === btn.dataset.id);
    if (livro) {
      render(livro);
      conteudo.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}
