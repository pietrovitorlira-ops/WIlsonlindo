const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log(`
    --- MENU DE SUPORTE TÉCNICO ---
    1. Financeiro
    2. Suporte Técnico
    3. Alteração de Cadastro
    4. Falar com atendente
    -----------------------------`);

    rl.question('Escolha uma opção(1-4): ', function(opcao) {

  // Convertendo a string da entrada para número
  switch (parseInt(opcao)) {
    case 1:
        console.log("Encaminhando para o setor Financeiro...");
        break;
    case 2:
        console.log("Iniciando diagnóstico de conexão...");
        break;
    case 3:
        console.log("Acessando área de dados cadastrais...");
        break;
     case 4:
        console.log("Aguarde a linha, chamando atendente.");
        break;
    default:
        console.log("Opção inválida. Tente novamente.");
  }
  rl.close();
    });