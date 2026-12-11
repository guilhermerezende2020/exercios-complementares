const readline = require('readline-sync')

const a = Number(readline.question('Informe o primeiro número: '))
const b = Number(readline.question('Informe o segundo número: '))

if (!Number.isInteger(a) || !Number.isInteger(b) || a <= 0 || b <= 0) {
    console.log('Informe dois números inteiros positivos.')
} else {
    const menor = Math.min(a, b)
    let mdc = 1

    for (let i = menor; i >= 2; i--) {
        if (a % i === 0 && b % i === 0) {
            mdc = 1
            break
        }
    }

    console.log(`> Máximo divisor comum: ${mdc}`)
}