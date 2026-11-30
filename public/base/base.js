import { atualizar } from '../estado/estado.js';
import { listarLivros } from '../api/api.js';
import { iniciarHero } from '../hero/hero.js';
import { iniciarFiltros } from '../filtros/filtros.js';
import { iniciarCatalogo } from '../catalogo/catalogo.js';
import { iniciarDetalhes } from '../detalhes/detalhes.js';
import { iniciarCadastro } from '../cadastro/cadastro.js';
import { iniciarConta } from '../conta/conta.js';

const topo = document.getElementById('topo');

async function carregar() {
  atualizar({ carregando: true, erro: null });
  try {
    const livros = await listarLivros();
    atualizar({ livros, carregando: false });
  } catch (erro) {
    atualizar({ carregando: false, erro: erro.message || 'Falha de conexão' });
  }
}

// Cabeçalho ganha fundo ao rolar
const aoRolar = () => topo.classList.toggle('topo--rolado', scrollY > 8);
addEventListener('scroll', aoRolar, { passive: true });
aoRolar();

iniciarHero();
iniciarFiltros();
iniciarCatalogo(carregar);
iniciarDetalhes();
iniciarConta();
iniciarCadastro();
carregar();
