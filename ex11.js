const readline = require('readline-sync')

const linhas = Number(readline.question('Informe a quantidade de linhas: '))

if (!Number.isInteger(linhas) || linhas <= 0) {
    console.log('Informe um número inteiro positivo.')
} else {
    let linha = 'X'.repeat(linhas)

    for (let i = linhas; i >= 1; i--) {
        console.log(linha)
        linha = linha.slice(0, -1)
    }
}