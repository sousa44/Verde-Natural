
// modulos

import { plantas } from "./plantas.js";

// elementos DOM

const produtosDestaque__content = document.querySelector('.produtosDestaque__content');
const numCarrinho = document.querySelector('.numCarrinho');


const mostrarProdutos = () => {

    // plantas

    plantas.forEach((item) => {

        if (!item) return;

        // criação elementos

        const article = document.createElement('article');
        const title = document.createElement('h3');
        const text = document.createElement('p');
        const price = document.createElement('p');
        const btnCarrinho = document.createElement('button');
        const img = document.createElement('img');

        // classes
        article.classList.add('p-4', 'produtosDestaque__item');
        title.classList.add('fw-bold', 'size-text');
        price.classList.add('fw-bold', 'size-text', 'text-success');
        btnCarrinho.classList.add('btn', 'btn-success');
        img.classList.add('img-fluid');

        // style css
        price.style.flexGrow = '1';
        article.style.borderRadius = '10px'
        article.style.border = '1px solid #ddd';
        article.style.boxShadow = '2px 5px 10px #ddd'




        // inserindo elementos
        title.textContent = item.nome;
        text.textContent = item.texto;
        price.textContent = `R$ ${item.preco.toLocaleString('pt-BR')}`;
        btnCarrinho.innerHTML = '<i class="fa-solid fa-cart-shopping"></i>';
        btnCarrinho.setAttribute('idItem', item.id)
        img.src = `${item.img}`
        img.alt = item.alt


        article.appendChild(img);
        article.appendChild(title);
        article.appendChild(text);
        article.appendChild(price);
        article.appendChild(btnCarrinho);


        produtosDestaque__content.appendChild(article)









    })

}

mostrarProdutos()





const botoesArticle = document.querySelectorAll('.produtosDestaque__content article button');
let contadorCarrinho = 1;
let produtosCarrinho = []
// adicionar no carrinho

const adicionarNoCarrinho = (id) => {

    // adicionando ao array 
    produtosCarrinho.push(id)

}

// evento de carrinho
botoesArticle.forEach((button) => {

    button.addEventListener('click', () => {
        adicionarNoCarrinho(button.getAttribute('idItem'))

        button.style.display = 'none'

        numCarrinho.textContent = contadorCarrinho++;

    })

})

