const readline = require('readline-sync')

const linhas = Number(readline.question('Informe a quantidade de linhas: '))

if (!Number.isInteger(linhas) || linhas <= 0) {
    console.log('Informe um número inteiro positivo.')
} else {
    let linha = ''

    for (let i = 1; i <= linhas; i++) {
        linha = linha + 'X'
        console.log(linha)
    }
}