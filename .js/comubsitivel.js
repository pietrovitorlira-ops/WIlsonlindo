const readline = require('readline');

const rl= readline.createInterface({
    input: process.stdin,
output: process.stdout
});

rl.question("Digite o valor do Comubustivel: ", function(n1) {
  rl.question("Digite o valor do desconto: ", function(n2) {
    
    let Combusitvel1 = parseFloat(n1);
    let Combusitvel2 = parseFloat(n2);

    let Combusitvel = (Combusitvel1 + Combusitvel2) / 2;

    console.log("Combustivel: " + Combusitvel);

    if (Combusitvel < 20) {
      console.log("Desconto desaprovado");
    } else {
      console.log("Desconto aprovado");
    }

    rl.close();
  });
});