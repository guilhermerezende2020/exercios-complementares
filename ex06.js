const readline = require('readline-sync')

const num = Number(readline.question('Informe o número: '))

if (!Number.isInteger(num) || num <= 0) {
    console.log('Informe um número inteiro positivo.')
} else if (num === 1) {
    console.log('1 não possui fatores primos.')
} else {
    console.log(`> ${num}`)

    let atual = num
    let divisor = 2

    while (atual > 1) {
        let quantidade = 0

        while (atual % divisor === 0) {
            atual = atual / divisor
            quantidade++
        }

        if (quantidade > 0) {
            console.log(`${quantidade} x fator ${divisor}`)
        }

        divisor++
    }
}