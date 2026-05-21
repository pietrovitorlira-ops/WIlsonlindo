const prompt = require("prompt-sync")();

const idade1 = Number(prompt("Digite a sua idade: "));

try{
    if ( idade1 <= 0) {
        throw new Error("A idade está incorreta.");
    } else {

console.log("Idade correta");
    }
} catch(erro) {
    console.log("Erro:", erro.message);
}