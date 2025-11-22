let cardConteiner = document.querySelector(".card-container");
let dados = [];

// Carrega os dados uma vez quando a página é carregada
window.addEventListener('load', async () => {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    // Não renderiza mais os cards ao carregar a página

    // Adiciona o event listener para a tecla "Enter" no campo de busca
    const campoBusca = document.getElementById("campo-busca");
    campoBusca.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            iniciarBusca();
        }
    });
});

async function iniciarBusca() {
    const termoBusca = document.getElementById("campo-busca").value.toLowerCase();

    if (termoBusca === "") {
        cardConteiner.innerHTML = ""; // Limpa os cards se a busca estiver vazia
        return;
    }

    const dadosFiltrados = dados.filter(dado => {
        return dado.nome.toLowerCase().includes(termoBusca);
    });

    renderizarCards(dadosFiltrados, true); // Passa um parâmetro para indicar que é uma busca
}

function renderizarCards(dados, isSearch = false) {
    cardConteiner.innerHTML = ""; // Limpa os cards existentes

    if (dados.length === 0 && isSearch) {
        cardConteiner.innerHTML = `<p class="nenhum-resultado">Nenhum resultado encontrado.</p>`;
        return;
    }

    dados.forEach((dado, index) => {
        let article = document.createElement("article");
        article.classList.add("card");
        // Adiciona um atraso na animação para cada card, criando um efeito escalonado
        article.style.animationDelay = `${index * 100}ms`;
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p class="card-description">${dado.descricao}</p>
        <a href="${dado.link_oficial}" target="_blank">Saiba mais</a>
        `
        cardConteiner.appendChild(article);
    });
}