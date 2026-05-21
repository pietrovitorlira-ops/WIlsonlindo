const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
console.log(`
    Estrutura do WHILE
    1. Olá
    2. Tchau
    0. Sair
    Repita até o usuário escolher 0.
  `);
    rl.question('Escolha uma opção(0-2): ', function(opcao) {
    })