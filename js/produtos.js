// Catálogo único: todas as páginas leem daqui (antes havia um HTML por produto).
const PRODUTOS = [
  {
    id: "bone-team", nome: "Boné McLaren Team", preco: 50, categoria: "acessorios",
    img: "img/bone.png", tamanhos: ["Único"],
    descricao: "Boné de aba curva com logo bordado e fecho ajustável. Leve, respirável e pronto para o dia de corrida."
  },
  {
    id: "moletom-logo", nome: "Moletom McLaren Team (Logo)", preco: 350, categoria: "agasalhos",
    img: "img/moletom-laranja.png", tamanhos: ["P", "M", "G", "GG"], destaque: true,
    descricao: "Moletom com capuz em laranja papaya, logo speedmark frontal e bolso canguru. Felpado por dentro."
  },
  {
    id: "camiseta-laranja", nome: "Camiseta McLaren Team Laranja", preco: 150, categoria: "camisetas",
    img: "img/camiseta1.png", tamanhos: ["P", "M", "G", "GG"], destaque: true,
    descricao: "Camiseta oficial da equipe em laranja papaya, tecido técnico de secagem rápida e caimento atlético."
  },
  {
    id: "camiseta-branca", nome: "Camiseta McLaren Team Branca", preco: 150, categoria: "camisetas",
    img: "img/camiseta2.png", tamanhos: ["P", "M", "G", "GG"],
    descricao: "A versão branca da camiseta da equipe, com detalhes em papaya e tecido técnico leve."
  },
  {
    id: "moletom-team", nome: "Moletom McLaren Team", preco: 350, categoria: "agasalhos",
    img: "img/moletom-laranja2.png", tamanhos: ["P", "M", "G", "GG"],
    descricao: "Moletom da coleção Team com recortes contrastantes e punhos canelados."
  },
  {
    id: "jaqueta-team", nome: "Jaqueta McLaren Team", preco: 650, categoria: "agasalhos",
    img: "img/jaqueta.png", tamanhos: ["P", "M", "G", "GG"], destaque: true,
    descricao: "Jaqueta acolchoada usada pela equipe nos boxes. Corta-vento, repelente à água e forro térmico."
  },
  {
    id: "touca-team", nome: "Touca McLaren Team", preco: 80, categoria: "acessorios",
    img: "img/touca.png", tamanhos: ["Único"],
    descricao: "Touca de tricô com barra dobrada e etiqueta da equipe. Para as corridas de inverno."
  },
  {
    id: "gorro-team", nome: "Gorro McLaren Team", preco: 70, categoria: "acessorios",
    img: "img/gorro.png", tamanhos: ["Único"],
    descricao: "Gorro com pompom e listras nas cores da equipe. Quente e confortável."
  }
];

const CATEGORIAS = {
  todos: "Todos",
  camisetas: "Camisetas",
  agasalhos: "Moletons & Jaquetas",
  acessorios: "Acessórios"
};
