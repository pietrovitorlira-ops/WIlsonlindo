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
adicionarHambúrguer();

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
verHamburgueres() ;