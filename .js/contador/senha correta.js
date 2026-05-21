const readline = require('readline');

const rl= readline.createInterface({
    input: process.stdin,
output: process.stdout
});

rl.question("Digite sua senha: ", function(Senha) {
    Senha = parseInt(Senha)

while (Senha != 1234) {
rl.question("Digite sua senha: ", function(Senha) {
    Senha = parseInt(Senha)


    rl.close();
})}})