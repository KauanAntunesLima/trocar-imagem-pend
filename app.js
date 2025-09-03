'use strict'

const botaoTrocarUchiha = document.getElementById('trocar-uchiha')
const inputUchiha = document.getElementById('uchiha')
const botaoAutomatico = document.getElementById('automatico')

const conjuntoImagens = {
    itachi: './img/itachi.jpg',
    sasuke: './img/sasuke.jpg',
    madara: './img/madara.jpg',
    obito: './img/obito.jpg',
    shisui: './img/shisui.jpeg',
}

let intervalo = null

function trocarUchiha() {
    const uchihaPesquisa = inputUchiha.value.toLowerCase()

    if (conjuntoImagens[uchihaPesquisa]) {
        document.documentElement.style.setProperty(
            "--bg-imagens",
            `url('${conjuntoImagens[uchihaPesquisa]}')`
        )
    } else {
        alert(
            "Uchiha não encontrado!\nOpções disponíveis: " +
            Object.keys(conjuntoImagens).join(', ')
        )
    }
}

function automatico() {
    if (intervalo) {
        clearInterval(intervalo)
        intervalo = null
        botaoAutomatico.textContent = "Automático"
    } else {
        const uchihas = Object.keys(conjuntoImagens)
        let indice = 0

        intervalo = setInterval(() => {
            document.documentElement.style.setProperty(
                "--bg-imagens",
                `url('${conjuntoImagens[uchihas[indice]]}')`
            )
            inputUchiha.value = uchihas[indice]
            indice = (indice + 1) % uchihas.length
        }, 1500)

        botaoAutomatico.textContent = "Parar"
    }
}

botaoTrocarUchiha.addEventListener('click', trocarUchiha)
botaoAutomatico.addEventListener('click', automatico)
