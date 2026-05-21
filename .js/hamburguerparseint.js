const prompt = require('prompt-sync')();

let hamburgueria = [];

function exibirMenu() {

    console.log("\n Menu da Hamburgueria");
    console.log("1. Adicionar Hambúrguer");
    console.log("2. Ver Todos os Hambúrgueres");
    console.log("3. Atualizar Hambúrguer");
    console.log("4. Deletar Hambúrguer");
    console.log("5. Sair");
}
exibirMenu();

function adicionarHambúrguer() {
    const nome = prompt("Nome do hambúruger: ");
    const preco = prompt ("Preço do hambúruguer: ");
    hamburgueria.push({nome, preco});
    console.log("Hambúrguer adicionado com sucesso!")
};


function verHamburgueres() {
    if (hamburgueria.length === 0) {
        console.log("Nenhum Hambúrguer encontrado.");
        return;
    }

console.log("\nLista de Hambúrgueres:");
for (let i = 0; i < hamburgueria.length; i++) {
    let hamburguer = hamburgueria[i];
    console.log(`${i + 1}. Nome: ${hamburguer.nome}, Preço: R$ ${hamburguer.preco}`);
}}


function atualizarHamburguer() {
    verHamburgueres();
    const index = parseInt(prompt("Escolha o número do hambúrguer para atualizar:")) - 1;

    if (index < 0 || index >= hamburgueria.length) {
        console.log("Número inválido.");
        return;
    }
    const novoNome = prompt("Novo nome do hambúrguer:");
    const novoPreco = prompt("Novo preço do hambúrguer:");
    console.log("Hambúrguer atualizado com sucesso!");
}
atualizarHamburguer();

function deletarHamburguer() {
    verHamburgueres();
    const index = parseInt(prompt("Escolha o número do hambúrguer para deletar: ")) - 1;

    if (index < 0 || index >= hamburgueria.length) {
        console.log("Número inválido.");
        return;
    }

    hamburgueria.splice(index, 1);
    console.log("Hambúrguer deletado com sucesso!");

}

function principal() {
    let opcao;
    do {
        exibirMenu();
        opcao = parseInt(prompt("Escolha uma opção: "));

        switch(opcao) {
            case 1:
                adicionarHambúrguer();
                break;
            case 2:
                verHamburgueres();
                break;
            case 3:
                atualizarHamburguer();
                break;
            case 4:
                 deletarHamburguer();
                 break;
            case 5:
                 console.log("Saindo...");
                 break;
         default:
         console.log("Opção inválida. Tente novamente.");

        } 
        } while (opcao !== 5);
}

principal();
