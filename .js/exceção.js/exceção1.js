const prompt = require("prompt-sync")();

const numero1 = Number(prompt("Digite o primeiro número: "));
const numero2 = Number(prompt("Digite o segundo número: "));

try {
    if (numero2 === 0 | numero1 === 0) {
        throw new Error("Não é possível dividir por zero.");
    } else {
const resultado = numero1 / numero2
console.log("A divisão é:" + resultado);
    }
} catch(erro) {
    console.log("Erro:", erro.message);
}