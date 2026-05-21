let hamburgueres = []

document.addEventListener("DOMContentLoaded", () => {
    atualizarLista()
})

function adicionarHamburguer(){

    let nome = prompt("Nome do hambúrguer:")
    if(!nome) return

    let preco = prompt("Preço:")
    if(!preco) return

    hamburgueres.push({ nome, preco })

    atualizarLista()
}

function atualizarHamburguer(){

    let nomeBusca = prompt("Escreva o nome do Hambúrguer que você quer atualizar?")
    if(!nomeBusca) return

    let item = hamburgueres.find(h => h.nome === nomeBusca)

    if(!item){
        alert("Não encontrado.")
        return
    }

    let novoNome = prompt("Novo nome:", item.nome)
    let novoPreco = prompt("Novo preço:", item.preco)

    item.nome = novoNome
    item.preco = novoPreco

    atualizarLista()
}

function deletarHamburguer(){

    let nomeBusca = prompt("Qual hambúrguer quer deletar?")
    if(!nomeBusca) return

    hamburgueres = hamburgueres.filter(h => h.nome !== nomeBusca)

    atualizarLista()
}

function atualizarLista(){

    const lista = document.getElementById("listaHamburgueres")

    if(!lista){
        console.error("Elemento listaHamburgueres não existe")
        return
    }

    lista.innerHTML = ""

    if(hamburgueres.length === 0){
        lista.innerHTML = "<p>Nenhum hambúrguer cadastrado.</p>"
        return
    }

    hamburgueres.forEach(item => {
        lista.innerHTML += `
            <div class="card">
                🍔 ${item.nome} <br>
                💰 R$ ${item.preco}
            </div>
        `
    })
}