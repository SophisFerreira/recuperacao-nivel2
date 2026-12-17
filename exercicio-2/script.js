const produtos = [
  { nome: "Fone Bluetooth", categoria: "Eletrônicos", preco: 149.9 },
  { nome: "Mouse Sem Fio", categoria: "Eletrônicos", preco: 79.9 },
  { nome: "Camiseta Básica", categoria: "Roupas", preco: 49.9 },
  { nome: "Jaqueta Jeans", categoria: "Roupas", preco: 189.9 },
  { nome: "Entendendo Algoritmos", categoria: "Livros", preco: 69.9 },
  { nome: "Clean Code", categoria: "Livros", preco: 89.5 }
];

const catalogo = document.getElementById("catalogo");
const selectCategoria = document.getElementById("selectCategoria");
const inputBusca = document.getElementById("inputBusca");

function formatarPreco(valor) {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

function mostrarProdutos(lista) {
  catalogo.innerHTML = "";

  if (lista.length === 0) {
    catalogo.innerHTML = `<p class="vazio">Nenhum produto encontrado.</p>`;
    return;
  }

  lista.forEach(function (produto) {
    const card = document.createElement("div");
    card.classList.add("card");

    const titulo = document.createElement("h2");
    titulo.textContent = produto.nome;

    const categoria = document.createElement("span");
    categoria.classList.add("categoria");
    categoria.textContent = produto.categoria;

    const preco = document.createElement("p");
    preco.classList.add("preco");
    preco.textContent = formatarPreco(produto.preco);

    card.appendChild(titulo);
    card.appendChild(categoria);
    card.appendChild(preco);
    catalogo.appendChild(card);
  });
}

function aplicarFiltros() {
  const categoriaEscolhida = selectCategoria.value;
  const termoBusca = inputBusca.value.trim().toLowerCase();

  const filtrados = produtos.filter(function (produto) {
    const combinaCategoria =
      categoriaEscolhida === "Todas" || produto.categoria === categoriaEscolhida;

    const combinaBusca = produto.nome.toLowerCase().includes(termoBusca);

    return combinaCategoria && combinaBusca;
  });

  mostrarProdutos(filtrados);
}

mostrarProdutos(produtos);