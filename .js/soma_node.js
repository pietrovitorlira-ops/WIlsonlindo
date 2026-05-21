//habilita terminal node
const readline = require("readline").createInterface({
input: process.stdin,

output: process.stdout
});

readline.question('Digite o primeiro número: ', (n1) => {
readline.question('Digite o segundo número: ', (n2) => {
    let soma = Number(n1) + Number(n2);
    console.log(`A soma de ${n1} + ${n2} é: ${soma}`);
    readline.close();
});
});