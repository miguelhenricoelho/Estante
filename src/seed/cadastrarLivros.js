const sequelize = require('../config/database');
const Livro = require('../models/livro');

const livros = [
  {
    nome: 'Dom Casmurro',
    descricao: 'Romance narrado por Bento Santiago, que revisita sua história e seu relacionamento com Capitu.',
    autor: 'Machado de Assis',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1899-01-01',
    editora: 'H. Garnier'
  },
  {
    nome: 'O Alienista',
    descricao: 'Novela sobre o médico Simão Bacamarte e seus experimentos sobre a loucura.',
    autor: 'Machado de Assis',
    categoria: 'Novela',
    imagem: '',
    data_publicacao: '1882-01-01',
    editora: 'Tipografia Nacional'
  },
  {
    nome: 'A Hora da Estrela',
    descricao: 'Romance que acompanha a trajetória de Macabéa, uma jovem nordestina no Rio de Janeiro.',
    autor: 'Clarice Lispector',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1977-01-01',
    editora: 'José Olympio'
  },
  {
    nome: 'O Cortiço',
    descricao: 'Romance naturalista que retrata a vida coletiva em uma habitação popular no Rio de Janeiro.',
    autor: 'Aluísio Azevedo',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1890-01-01',
    editora: 'Tipografia e Lithographia a vapor de Lombaerts & C.'
  },
  {
    nome: 'Iracema',
    descricao: 'Romance indianista que narra o encontro entre Iracema e Martim.',
    autor: 'José de Alencar',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1865-01-01',
    editora: 'Tipografia de Viana & Filho'
  },
  {
    nome: 'Memórias Póstumas de Brás Cubas',
    descricao: 'Romance narrado por um personagem que conta sua vida depois de morto.',
    autor: 'Machado de Assis',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1881-01-01',
    editora: 'Tipografia Nacional'
  },
  {
    nome: 'O Pequeno Príncipe',
    descricao: 'Fábula filosófica sobre amizade, afeto e o olhar sobre o mundo.',
    autor: 'Antoine de Saint-Exupéry',
    categoria: 'Fábula',
    imagem: '',
    data_publicacao: '1943-04-06',
    editora: 'Reynal & Hitchcock'
  },
  {
    nome: '1984',
    descricao: 'Romance distópico sobre vigilância, manipulação da informação e autoritarismo.',
    autor: 'George Orwell',
    categoria: 'Ficção distópica',
    imagem: '',
    data_publicacao: '1949-06-08',
    editora: 'Secker & Warburg'
  },
  {
    nome: 'A Revolução dos Bichos',
    descricao: 'Fábula satírica sobre poder e corrupção política em uma fazenda.',
    autor: 'George Orwell',
    categoria: 'Sátira',
    imagem: '',
    data_publicacao: '1945-08-17',
    editora: 'Secker & Warburg'
  },
  {
    nome: 'O Hobbit',
    descricao: 'Fantasia sobre a jornada de Bilbo Bolseiro em busca de um tesouro guardado por um dragão.',
    autor: 'J. R. R. Tolkien',
    categoria: 'Fantasia',
    imagem: '',
    data_publicacao: '1937-09-21',
    editora: 'George Allen & Unwin'
  },
  {
    nome: 'Vidas Secas',
    descricao: 'Retrato da família de Fabiano fugindo da seca pelo sertão nordestino, em linguagem enxuta e dura.',
    autor: 'Graciliano Ramos',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1938-01-01',
    editora: 'José Olympio'
  },
  {
    nome: 'O Quinze',
    descricao: 'A grande seca de 1915 no Ceará vista pelos olhos de Conceição e de retirantes em busca de sobrevivência.',
    autor: 'Rachel de Queiroz',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1930-01-01',
    editora: null
  },
  {
    nome: 'Grande Sertão: Veredas',
    descricao: 'O jagunço Riobaldo narra suas andanças pelo sertão, suas dúvidas sobre o diabo e o amor por Diadorim.',
    autor: 'João Guimarães Rosa',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1956-01-01',
    editora: 'José Olympio'
  },
  {
    nome: 'Macunaíma',
    descricao: 'As aventuras do herói sem nenhum caráter, mistura de lendas indígenas, humor e crítica à identidade brasileira.',
    autor: 'Mário de Andrade',
    categoria: 'Rapsódia',
    imagem: '',
    data_publicacao: '1928-01-01',
    editora: null
  },
  {
    nome: 'Quincas Borba',
    descricao: 'Rubião herda a fortuna e o cachorro do filósofo Quincas Borba e se perde na sociedade carioca.',
    autor: 'Machado de Assis',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1891-01-01',
    editora: 'B. L. Garnier'
  },
  {
    nome: 'Triste Fim de Policarpo Quaresma',
    descricao: 'Um major nacionalista ao extremo tenta reformar o Brasil e esbarra na realidade da Primeira República.',
    autor: 'Lima Barreto',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1915-01-01',
    editora: null
  },
  {
    nome: 'O Guarani',
    descricao: 'Romance indianista sobre a lealdade do índio Peri à jovem Cecília no Rio de Janeiro colonial.',
    autor: 'José de Alencar',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1857-01-01',
    editora: null
  },
  {
    nome: 'Senhora',
    descricao: 'Aurélia, agora rica, compra o casamento com o homem que a rejeitou quando era pobre.',
    autor: 'José de Alencar',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1875-01-01',
    editora: null
  },
  {
    nome: 'O Primo Basílio',
    descricao: 'Luísa, entediada no casamento, se envolve com o primo e passa a ser chantageada pela empregada.',
    autor: 'Eça de Queirós',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1878-01-01',
    editora: null
  },
  {
    nome: 'Ensaio sobre a Cegueira',
    descricao: 'Uma epidemia de cegueira branca expõe o que resta de humano quando a sociedade desmorona.',
    autor: 'José Saramago',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1995-01-01',
    editora: 'Caminho'
  },
  {
    nome: 'Cem Anos de Solidão',
    descricao: 'Sete gerações da família Buendía na cidade imaginária de Macondo, marco do realismo mágico.',
    autor: 'Gabriel García Márquez',
    categoria: 'Realismo mágico',
    imagem: '',
    data_publicacao: '1967-05-30',
    editora: 'Sudamericana'
  },
  {
    nome: 'Crime e Castigo',
    descricao: 'Raskólnikov comete um assassinato e passa a ser consumido pela culpa e pela própria teoria.',
    autor: 'Fiódor Dostoiévski',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1866-01-01',
    editora: 'O Mensageiro Russo'
  },
  {
    nome: 'A Metamorfose',
    descricao: 'Gregor Samsa acorda transformado em um inseto monstruoso e vê a família se afastar dele.',
    autor: 'Franz Kafka',
    categoria: 'Novela',
    imagem: '',
    data_publicacao: '1915-01-01',
    editora: 'Kurt Wolff'
  },
  {
    nome: 'O Velho e o Mar',
    descricao: 'O pescador Santiago trava uma luta solitária com um peixe gigante no mar de Cuba.',
    autor: 'Ernest Hemingway',
    categoria: 'Novela',
    imagem: '',
    data_publicacao: '1952-09-01',
    editora: 'Charles Scribner\'s Sons'
  },
  {
    nome: 'O Grande Gatsby',
    descricao: 'As festas e a obsessão de Jay Gatsby por Daisy na Nova York dos anos 1920.',
    autor: 'F. Scott Fitzgerald',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1925-04-10',
    editora: 'Charles Scribner\'s Sons'
  },
  {
    nome: 'Orgulho e Preconceito',
    descricao: 'Elizabeth Bennet e Mr. Darcy superam primeiras impressões e diferenças de classe.',
    autor: 'Jane Austen',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1813-01-28',
    editora: 'T. Egerton'
  },
  {
    nome: 'Frankenstein',
    descricao: 'Victor Frankenstein dá vida a uma criatura e precisa lidar com as consequências da sua criação.',
    autor: 'Mary Shelley',
    categoria: 'Terror',
    imagem: '',
    data_publicacao: '1818-01-01',
    editora: null
  },
  {
    nome: 'Drácula',
    descricao: 'Contado em cartas e diários, acompanha o conde vampiro que deixa a Transilvânia rumo a Londres.',
    autor: 'Bram Stoker',
    categoria: 'Terror',
    imagem: '',
    data_publicacao: '1897-05-26',
    editora: 'Archibald Constable'
  },
  {
    nome: 'Admirável Mundo Novo',
    descricao: 'Uma sociedade controlada por condicionamento e prazer, onde a felicidade é fabricada.',
    autor: 'Aldous Huxley',
    categoria: 'Ficção distópica',
    imagem: '',
    data_publicacao: '1932-01-01',
    editora: 'Chatto & Windus'
  },
  {
    nome: 'Fahrenheit 451',
    descricao: 'Num futuro em que livros são proibidos, o bombeiro Montag começa a questionar o que queima.',
    autor: 'Ray Bradbury',
    categoria: 'Ficção distópica',
    imagem: '',
    data_publicacao: '1953-10-19',
    editora: 'Ballantine Books'
  },
  {
    nome: 'Duna',
    descricao: 'Paul Atreides chega ao planeta desértico Arrakis, centro de uma disputa pelo recurso mais valioso do universo.',
    autor: 'Frank Herbert',
    categoria: 'Ficção científica',
    imagem: '',
    data_publicacao: '1965-08-01',
    editora: 'Chilton Books'
  },
  {
    nome: 'Fundação',
    descricao: 'Um matemático prevê a queda do Império Galáctico e cria um plano para encurtar a era de trevas.',
    autor: 'Isaac Asimov',
    categoria: 'Ficção científica',
    imagem: '',
    data_publicacao: '1951-01-01',
    editora: 'Gnome Press'
  },
  {
    nome: 'O Senhor dos Anéis: A Sociedade do Anel',
    descricao: 'Frodo parte do Condado com companheiros para destruir o Um Anel.',
    autor: 'J. R. R. Tolkien',
    categoria: 'Fantasia',
    imagem: '',
    data_publicacao: '1954-07-29',
    editora: 'George Allen & Unwin'
  },
  {
    nome: 'Harry Potter e a Pedra Filosofal',
    descricao: 'Harry descobre que é bruxo e começa seus estudos em Hogwarts.',
    autor: 'J. K. Rowling',
    categoria: 'Fantasia',
    imagem: '',
    data_publicacao: '1997-06-26',
    editora: 'Bloomsbury'
  },
  {
    nome: 'O Nome da Rosa',
    descricao: 'Um frade investiga mortes misteriosas numa abadia medieval com uma biblioteca labiríntica.',
    autor: 'Umberto Eco',
    categoria: 'Mistério',
    imagem: '',
    data_publicacao: '1980-01-01',
    editora: 'Bompiani'
  },
  {
    nome: 'Assassinato no Expresso do Oriente',
    descricao: 'Hercule Poirot investiga um crime a bordo de um trem preso na neve.',
    autor: 'Agatha Christie',
    categoria: 'Mistério',
    imagem: '',
    data_publicacao: '1934-01-01',
    editora: 'Collins Crime Club'
  },
  {
    nome: 'O Apanhador no Campo de Centeio',
    descricao: 'Holden Caulfield vaga por Nova York depois de ser expulso da escola.',
    autor: 'J. D. Salinger',
    categoria: 'Romance',
    imagem: '',
    data_publicacao: '1951-07-16',
    editora: 'Little, Brown and Company'
  },
  {
    nome: 'O Alquimista',
    descricao: 'O pastor Santiago atravessa o deserto em busca de um tesouro e do próprio destino.',
    autor: 'Paulo Coelho',
    categoria: 'Fábula',
    imagem: '',
    data_publicacao: '1988-01-01',
    editora: 'Rocco'
  },
  {
    nome: 'Sapiens: Uma Breve História da Humanidade',
    descricao: 'Panorama da trajetória do Homo sapiens, da pré-história às revoluções agrícola, científica e econômica.',
    autor: 'Yuval Noah Harari',
    categoria: 'História',
    imagem: '',
    data_publicacao: '2011-01-01',
    editora: 'Dvir'
  }
];

async function cadastrarLivrosIniciais() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    let cadastrados = 0;
    let jaExistiam = 0;

    for (const dados of livros) {
      const [livro, criado] = await Livro.findOrCreate({
        where: { nome: dados.nome, autor: dados.autor },
        defaults: dados
      });

      if (criado) cadastrados++;
      else jaExistiam++;
    }

    console.log(`Seed concluído: ${cadastrados} livros cadastrados; ${jaExistiam} já existiam.`);
    console.log(`Total de livros na tabela: ${await Livro.count()}`);
  } catch (erro) {
    console.error('Erro ao cadastrar livros iniciais:', erro.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

cadastrarLivrosIniciais();
