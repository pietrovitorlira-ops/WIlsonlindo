const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite o lado A: ", function(n1) {
    rl.question("Digite o lado B: ", function(n2) {
        rl.question("Digite o lado C: ", function(n3) {
            
            let ladoa = parseFloat(n1);
            let ladob = parseFloat(n2);
            let ladoc = parseFloat(n3);

        
            if (ladoa < ladob + ladoc && ladob < ladoa + ladoc && ladoc < ladoa + ladob) {
                
                // Classificação
                if (ladoa === ladob && ladob === ladoc) {
                    console.log("Triângulo Equilátero: 3 lados iguais.");
                } else if (ladoa === ladob || ladob === ladoc || ladoa === ladoc) {
                    console.log("Triângulo Isósceles: 2 lados iguais.");
                } else {
                    console.log("Triângulo Escaleno: todos os lados diferentes.");
                }
            } else {
                console.log("Os lados não formam um triângulo.");
            }

            rl.close();
        });
    });
});