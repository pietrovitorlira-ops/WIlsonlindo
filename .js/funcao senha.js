const prompt = require('prompt-sync')();
const alert = console.log;

const verusuario = "admin"
const versenha = "1234";
const maxTentativas = 3;

function Login(usuario, senha) {
    return usuario === verusuario && senha === versenha;
}
let tentativas = 0;
while (tentativas < maxTentativas) {
let usuario = prompt("Digite o usuário: ")
let senha = prompt("Digite a senha: ");
let autenticado = false
if (Login(usuario,senha)) {
    alert(`Acesso permitido`);
} else {
tentativas++;
let restantes = maxTentativas - tentativas;
if (restantes > 0) {
    alert(`Acesso negado. Você tem ${restantes} tentativas restantes.`);
        }
if (!autenticado) {
    alert("Tente novamente mais tarde.");
}}}
