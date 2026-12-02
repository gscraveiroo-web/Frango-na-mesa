
const receitas = [
    {
        nome: "Frango Assado",
        imagem: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=600",
        ingredientes: [
            "1 kg de frango",
            "4 dentes de alho",
            "Suco de 1 limão",
            "Sal a gosto",
            "Pimenta-do-reino",
            "Azeite"
        ],
        preparo: "Tempere o frango com alho, limão, sal, pimenta e azeite. Deixe descansar por 30 minutos. Coloque em uma assadeira e leve ao forno preaquecido a 200°C por aproximadamente 60 minutos, até dourar e ficar completamente cozido."
    },

    {
        nome: "Lasanha de Frango",
        imagem: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600",
        ingredientes: [
            "500g de peito de frango desfiado",
            "500g de massa para lasanha",
            "300g de queijo mussarela",
            "1 caixa de creme de leite",
            "1 sachê de molho de tomate",
            "1 cebola",
            "Sal a gosto"
        ],
        preparo: "Refogue a cebola e o frango desfiado. Acrescente o molho de tomate e o creme de leite. Em uma travessa, faça camadas de molho, massa, frango e queijo. Repita as camadas e finalize com mussarela. Leve ao forno a 180°C até gratinar e a massa estar cozida."
    },

    {
        nome: "Torta de Frango",
        imagem: "https://temperododia.com.br/wp-content/uploads/2025/01/torta-de-frango-cremosa-liquidificador-receita-1024x683-1.jpg",
        ingredientes: [
            "500g de frango desfiado",
            "2 xícaras de farinha de trigo",
            "2 xícaras de leite",
            "3 ovos",
            "1/2 xícara de óleo",
            "1 colher de fermento em pó",
            "1 tomate",
            "Sal a gosto"
        ],
        preparo: "Bata no liquidificador o leite, os ovos, o óleo, a farinha e o sal. Acrescente o fermento. Refogue o frango com tomate e temperos. Coloque metade da massa em uma forma untada, adicione o recheio e cubra com o restante. Asse a 180°C por aproximadamente 40 minutos, até dourar e ficar completamente assada."
    },

    {
        nome: "Strogonoff de Frango",
        imagem: "https://receitou.com.br/wp-content/uploads/2022/05/Strogonoff-de-Frango.jpg",
        ingredientes: [
            "500g de peito de frango",
            "1 caixa de creme de leite",
            "3 colheres de molho de tomate",
            "1 cebola",
            "2 dentes de alho",
            "Sal a gosto",
            "Mostarda a gosto"
        ],
        preparo: "Corte o frango em cubos. Refogue a cebola, o alho e o frango até dourar e cozinhar completamente. Acrescente o molho de tomate e a mostarda. Misture bem e finalize com o creme de leite."
    },

    {
        nome: "Escondidinho de Frango",
        imagem: "https://tse3.mm.bing.net/th/id/OIP.U6cOEA8Pq_1GPG5sPQnBbQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        ingredientes: [
            "500g de frango desfiado",
            "700g de batatas",
            "1/2 caixa de creme de leite",
            "200g de queijo mussarela",
            "1 cebola",
            "2 dentes de alho",
            "Sal a gosto"
        ],
        preparo: "Cozinhe as batatas e amasse até formar um purê. Misture o creme de leite e tempere com sal. Refogue o frango com cebola e alho. Em uma travessa, coloque uma camada de purê, o frango e outra camada de purê. Cubra com mussarela e leve ao forno a 180°C até gratinar."
    }
];

const lista = document.getElementById("lista-receitas");

function mostrarReceitas() {
    const lista = document.getElementById("lista-receitas");

    lista.innerHTML = "";

    receitas.forEach((receita, index) => {
        lista.innerHTML += `
            <div class="card">
                <img src="${receita.imagem}" alt="${receita.nome}">

                <h2>${receita.nome}</h2>

                <button onclick="abrirReceita(${index})">
                    Ver receita
                </button>
            </div>
        `;
    });
}

function abrirReceita(index) {
    const receita = receitas[index];

    document.getElementById("modal-imagem").src = receita.imagem;
    document.getElementById("modal-imagem").alt = receita.nome;
    document.getElementById("modal-titulo").textContent = receita.nome;
    document.getElementById("modal-preparo").textContent = receita.preparo;

    const ingredientes = document.getElementById("modal-ingredientes");

    ingredientes.innerHTML = "";

    receita.ingredientes.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        ingredientes.appendChild(li);
    });

    document.getElementById("modal-receita").classList.add("ativo");
}

function fecharReceita() {
    document.getElementById("modal-receita").classList.remove("ativo");
}

mostrarReceitas();

