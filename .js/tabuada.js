const readline = require('readline');

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question("Digite o número na tabuada:",function(cont) {
    cont=Number(cont)
for (let i = 0; i <= 10; i++) {
    console.log(`${cont} x ${i} = ${cont*i}`);
    rl.close();
}
});