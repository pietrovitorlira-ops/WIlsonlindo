
const prompt = require("prompt-sync")();
const alert = console.log;

try {
    const nome = prompt("Digite o seu nome: ");
    const email = prompt("Digite o seu email: ");
    const senha = prompt("Digite a sua senha: ");

    let erros = [];

    if (nome.trim() === "") {
        erros.push("O nome não pode estar vazio.");
    }

  
    if (!email.includes("@")) {
        erros.push("O email deve conter '@'.");
    }

    if (senha.length < 6) {
        erros.push("A senha deve ter no mínimo 6 caracteres.");
    }

    if (erros.length > 0) {
        throw new Error(erros.join("\n"));
    }

    alert("Cadastro realizado com sucesso!");

} catch (erro) {
    alert("Erros encontrados:");
    alert(erro.message);
}