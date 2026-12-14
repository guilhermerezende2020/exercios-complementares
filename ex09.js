const readline = require('readline-sync')

const num = Number(readline.question('Informe um número inteiro positivo: '))

if (!Number.isInteger(num) || num <= 0) {
    console.log('Erro! Informe um número inteiro positivo.')
} else {
    let atual = num
    let binario = 0
    let potencia = 1

    while (atual > 0) {
        const resto = atual % 2
        binario = binario + resto * potencia
        potencia = potencia * 10
        atual = Math.floor(atual / 2)
    }

    console.log(`${num} (decimal) = ${binario} (binário)`)
}