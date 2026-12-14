const readline = require('readline-sync')

const a = Number(readline.question('Informe o primeiro número: '))
const b = Number(readline.question('Informe o segundo número: '))

if (!Number.isInteger(a) || !Number.isInteger(b) || a <= 0 || b <= 0) {
    console.log('Informe dois números inteiros positivos.')
} else {
    const maior = Math.max(a, b)
    const menor = Math.min(a, b)

    for (let i = 1; ; i++) {
        const multiplo = maior * i
        if (multiplo % menor === 0) {
            mmc = multiplo
            break
        }
    }

    console.log(`> Mínimo multiplo comum: ${mmc}`)
}