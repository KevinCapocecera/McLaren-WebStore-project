// ---------- Utilidades ----------
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const $ = (sel, root = document) => root.querySelector(sel);
const porId = (id) => PRODUTOS.find((p) => p.id === id);
const FRETE_GRATIS = 400;

// ---------- Carrinho (localStorage) ----------
// Cada item: { id, tamanho, qtd }
const Carrinho = {
  chave: "mclaren-carrinho",
  itens() {
    try {
      return (JSON.parse(localStorage.getItem(this.chave)) || []).filter((i) => porId(i.id));
    } catch { return []; }
  },
  salvar(itens) {
    localStorage.setItem(this.chave, JSON.stringify(itens));
    document.dispatchEvent(new CustomEvent("carrinho:mudou"));
  },
  adicionar(id, tamanho, qtd = 1) {
    const itens = this.itens();
    const item = itens.find((i) => i.id === id && i.tamanho === tamanho);
    if (item) item.qtd += qtd; else itens.push({ id, tamanho, qtd });
    this.salvar(itens);
  },
  alterar(index, qtd) {
    const itens = this.itens();
    if (qtd <= 0) itens.splice(index, 1); else itens[index].qtd = qtd;
    this.salvar(itens);
  },
  limpar() { this.salvar([]); },
  quantidade() { return this.itens().reduce((s, i) => s + i.qtd, 0); },
  subtotal() { return this.itens().reduce((s, i) => s + porId(i.id).preco * i.qtd, 0); }
};

// ---------- Cabeçalho, menu e gaveta do carrinho (comuns a todas as páginas) ----------
function montarLayout() {
  const header = document.createElement("header");
  header.className = "topo";
  header.innerHTML = `
    <div class="topo-inner">
      <button class="icone-btn so-mobile" id="abrir-menu" aria-label="Abrir menu">
        <span class="material-symbols-outlined">menu</span>
      </button>
      <a href="index.html" class="marca" aria-label="Página inicial">
        <img src="img/mclaren-logo-branco.png" alt="McLaren">
        <span>Store</span>
      </a>
      <nav class="nav" id="nav">
        <a href="index.html#produtos">Loja</a>
        <a href="index.html?cat=camisetas#produtos">Camisetas</a>
        <a href="index.html?cat=agasalhos#produtos">Agasalhos</a>
        <a href="index.html?cat=acessorios#produtos">Acessórios</a>
      </nav>
      <div class="topo-acoes">
        <form class="busca" action="index.html#produtos" role="search">
          <span class="material-symbols-outlined">search</span>
          <input type="search" name="q" placeholder="O que você procura?" aria-label="Buscar produtos">
        </form>
        <button class="icone-btn" id="abrir-carrinho" aria-label="Abrir carrinho">
          <span class="material-symbols-outlined">shopping_bag</span>
          <span class="badge" id="badge" hidden>0</span>
        </button>
      </div>
    </div>`;
  document.body.prepend(header);

  const aviso = document.createElement("div");
  aviso.className = "faixa";
  aviso.textContent = `Frete grátis em compras acima de ${brl(FRETE_GRATIS)} · Parcele em até 6x sem juros`;
  document.body.prepend(aviso);

  const gaveta = document.createElement("div");
  gaveta.innerHTML = `
    <div class="sombra" id="sombra"></div>
    <aside class="gaveta" id="gaveta" aria-label="Carrinho" aria-hidden="true">
      <div class="gaveta-topo">
        <h2>Seu carrinho</h2>
        <button class="icone-btn" id="fechar-carrinho" aria-label="Fechar carrinho">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>
      <div class="gaveta-corpo" id="gaveta-corpo"></div>
      <div class="gaveta-rodape" id="gaveta-rodape"></div>
    </aside>
    <div class="toast" id="toast" role="status"></div>`;
  document.body.append(...gaveta.children);

  const footer = document.createElement("footer");
  footer.className = "rodape";
  footer.innerHTML = `
    <div class="rodape-inner">
      <div>
        <img src="img/mclaren-logo-branco.png" alt="McLaren" class="rodape-logo">
        <p>Projeto de estudo: loja virtual fictícia, sem vendas reais.</p>
      </div>
      <div>
        <h4>Loja</h4>
        <a href="index.html?cat=camisetas#produtos">Camisetas</a>
        <a href="index.html?cat=agasalhos#produtos">Moletons & Jaquetas</a>
        <a href="index.html?cat=acessorios#produtos">Acessórios</a>
      </div>
      <div>
        <h4>McLaren</h4>
        <a href="https://www.mclaren.com/racing/" target="_blank" rel="noopener">Racing</a>
        <a href="https://cars.mclaren.com/br-pt" target="_blank" rel="noopener">Cars</a>
        <a href="https://racingcareers.mclaren.com/" target="_blank" rel="noopener">Careers</a>
      </div>
    </div>
    <p class="copy">© ${new Date().getFullYear()} McLaren Store · projeto acadêmico</p>`;
  document.body.append(footer);

  // Eventos
  $("#abrir-carrinho").onclick = abrirGaveta;
  $("#fechar-carrinho").onclick = fecharGaveta;
  $("#sombra").onclick = fecharGaveta;
  $("#abrir-menu").onclick = () => $("#nav").classList.toggle("aberto");
  document.addEventListener("keydown", (e) => e.key === "Escape" && fecharGaveta());
  document.addEventListener("carrinho:mudou", atualizarCarrinhoUI);

  const q = new URLSearchParams(location.search).get("q");
  if (q) $(".busca input").value = q;

  atualizarCarrinhoUI();
}

function abrirGaveta() {
  document.body.classList.add("gaveta-aberta");
  $("#gaveta").setAttribute("aria-hidden", "false");
}
function fecharGaveta() {
  document.body.classList.remove("gaveta-aberta");
  $("#gaveta").setAttribute("aria-hidden", "true");
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("visivel");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("visivel"), 2200);
}

// Linha de item reutilizada pela gaveta e pela página do carrinho
function linhaItem(item, index) {
  const p = porId(item.id);
  return `
    <div class="item">
      <a href="produto.html?id=${p.id}" class="item-img"><img src="${p.img}" alt="${p.nome}"></a>
      <div class="item-info">
        <a href="produto.html?id=${p.id}" class="item-nome">${p.nome}</a>
        <span class="item-tam">Tamanho: ${item.tamanho}</span>
        <div class="qtd-controle">
          <button data-acao="menos" data-i="${index}" aria-label="Diminuir">−</button>
          <span>${item.qtd}</span>
          <button data-acao="mais" data-i="${index}" aria-label="Aumentar">+</button>
        </div>
      </div>
      <div class="item-dir">
        <strong>${brl(p.preco * item.qtd)}</strong>
        <button class="link-remover" data-acao="remover" data-i="${index}">Remover</button>
      </div>
    </div>`;
}

function ligarControles(container) {
  container.onclick = (e) => {
    const b = e.target.closest("button[data-acao]");
    if (!b) return;
    const i = +b.dataset.i;
    const item = Carrinho.itens()[i];
    if (b.dataset.acao === "mais") Carrinho.alterar(i, item.qtd + 1);
    if (b.dataset.acao === "menos") Carrinho.alterar(i, item.qtd - 1);
    if (b.dataset.acao === "remover") Carrinho.alterar(i, 0);
  };
}

function barraFrete(subtotal) {
  const falta = FRETE_GRATIS - subtotal;
  const pct = Math.min(100, (subtotal / FRETE_GRATIS) * 100);
  return `
    <div class="frete">
      <p>${falta > 0 ? `Faltam <strong>${brl(falta)}</strong> para o frete grátis` : "<strong>Você ganhou frete grátis!</strong>"}</p>
      <div class="frete-barra"><span style="width:${pct}%"></span></div>
    </div>`;
}

function atualizarCarrinhoUI() {
  const qtd = Carrinho.quantidade();
  const badge = $("#badge");
  badge.textContent = qtd;
  badge.hidden = qtd === 0;

  const itens = Carrinho.itens();
  const corpo = $("#gaveta-corpo");
  const rodape = $("#gaveta-rodape");
  if (!itens.length) {
    corpo.innerHTML = `
      <div class="vazio">
        <span class="material-symbols-outlined">shopping_bag</span>
        <p>Seu carrinho está vazio.</p>
        <button class="btn" onclick="fecharGaveta()">Continuar comprando</button>
      </div>`;
    rodape.innerHTML = "";
  } else {
    const sub = Carrinho.subtotal();
    corpo.innerHTML = barraFrete(sub) + itens.map(linhaItem).join("");
    rodape.innerHTML = `
      <div class="linha-total"><span>Subtotal</span><strong>${brl(sub)}</strong></div>
      <a href="carrinho.html" class="btn btn-bloco">Ver carrinho e finalizar</a>`;
    ligarControles(corpo);
  }
  if (typeof renderPaginaCarrinho === "function") renderPaginaCarrinho();
}

function cardProduto(p) {
  return `
    <article class="card">
      <a href="produto.html?id=${p.id}" class="card-img">
        ${p.destaque ? '<span class="selo">Mais vendido</span>' : ""}
        <img src="${p.img}" alt="${p.nome}" loading="lazy">
      </a>
      <div class="card-info">
        <span class="card-cat">${CATEGORIAS[p.categoria]}</span>
        <a href="produto.html?id=${p.id}" class="card-nome">${p.nome}</a>
        <div class="card-base">
          <span class="preco">${brl(p.preco)}</span>
          <button class="add-rapido" data-id="${p.id}" aria-label="Adicionar ${p.nome} ao carrinho">
            <span class="material-symbols-outlined">add_shopping_cart</span>
          </button>
        </div>
      </div>
    </article>`;
}

// Botão "+" dos cards: produtos de tamanho único vão direto; os demais abrem a página para escolher o tamanho
document.addEventListener("click", (e) => {
  const b = e.target.closest(".add-rapido");
  if (!b) return;
  const p = porId(b.dataset.id);
  if (p.tamanhos.length > 1) { location.href = `produto.html?id=${p.id}`; return; }
  Carrinho.adicionar(p.id, p.tamanhos[0]);
  toast(`${p.nome} adicionado ao carrinho`);
});

document.addEventListener("DOMContentLoaded", montarLayout);
