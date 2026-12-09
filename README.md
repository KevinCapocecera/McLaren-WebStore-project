# McLaren Store (v2)

Loja virtual fictícia, feita como projeto de estudo. HTML, CSS e JavaScript puros, sem build.

## Como rodar
Abra `index.html` com um servidor local (por exemplo `python -m http.server`) ou publique no GitHub Pages.

## Estrutura
- `index.html`: vitrine com busca, filtro por categoria e ordenação
- `produto.html?id=...`: uma página única para todos os produtos (antes havia um HTML por produto)
- `carrinho.html`: carrinho com quantidade, subtotal, frete, cupom (`PAPAYA10`) e finalização
- `js/produtos.js`: catálogo; para adicionar um produto, basta incluir um objeto aqui
- `js/app.js`: cabeçalho, rodapé, gaveta do carrinho e carrinho em `localStorage`
- `css/style.css`: tema escuro com laranja papaya, responsivo
