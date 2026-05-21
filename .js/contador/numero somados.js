const readline = require('readline');

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question('Quantos números você deseja digitar? ', (qtd) => {
    let quantidade = parseInt(qtd);
    let somaPares = 0;
    let contador = 0;
    
    const pedirNumero = () => {
        if (contador < quantidade) {
    
        rl.question(`Digite o ${contador + 1}:`, function(numero) {

        if (parseInt(numero) % 2 === 0) {
            somaPares += parseInt(numero);
        }
            contador++;
            pedirNumero();
    });
        } else {
    console.log(`A soma dos números pares é: ${somaPares}`);

    rl.close();
    pedirNumero();
        }}});