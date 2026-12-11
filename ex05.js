const readline = require('readline-sync')

const num = Number(readline.question('Informe o número: '))

if (!Number.isInteger(num) || num <= 0) {
    console.log('Informe um número inteiro positivo.')
} else {
    const divisores = []
    let soma = 0
    const limite = Math.trunc(num / 2)

    for (let i = 1; i <= limite; i++) {
        if (num % i === 0) {
            divisores.push(i)
            soma += i
        }
    }

    const perfeito = soma > 0 && soma === num ? 'Sim' : 'Não'

    console.log(`Divisores de ${num}: ${divisores.join(' + ')} = ${soma}`)
    console.log(`Número perfeito? ${perfeito}`)
}