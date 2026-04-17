const listaProdutosHTML = document.getElementById("listaProdutos");
const carrinhoHTML = document.getElementById("listaCarrinho");
const itensCarrinho = document.getElementById("itensCarrinho");
const totalCarrinho = document.getElementById("totalCarrinho");

const abrirCarrinho = document.getElementById("abrecarrinho");
const fecharCarrinho = document.getElementById("fecharCarrinho");

function renderProdutos(){

    let html = "";

    listaProdutos.forEach(produto => {

        html += `
        <div class="ovoss">
            <img src="${produto.img}">
            <h2>${produto.nome}</h2>
            <p class="preco">R$ ${produto.preco}</p>
            <button onclick="adicionarCarrinho(${produto.cod})">
                Comprar
            </button>
        </div>
        `;
    });

    listaProdutosHTML.innerHTML = html;
}

renderProdutos();

function adicionarCarrinho(cod){

    const produto = listaProdutos.find(p => p.cod === cod);

    colecaoCarrinho.push(produto);

    renderCarrinho();
}

function renderCarrinho(){

    let html = "";
    let total = 0;

    colecaoCarrinho.forEach(item => {

        total += item.preco;

        html += `
        <div class="itemCarrinho">
            <img src="${item.img}">
            <p>${item.nome}</p>
            <strong>R$ ${item.preco}</strong>
        </div>
        `;
    });

    itensCarrinho.innerHTML = html;
    totalCarrinho.innerText = total.toFixed(2);
}

abrirCarrinho.addEventListener("click", e=>{
    e.preventDefault();
    carrinhoHTML.classList.toggle("oculta");
});

fecharCarrinho.addEventListener("click", ()=>{
    carrinhoHTML.classList.add("oculta");
});