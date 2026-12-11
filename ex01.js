const readline = require('readline-sync')

const original = Number(readline.question('Informe o número: '))
const sinal = original < 0 ? -1 : 1
const absNum = Math.abs(original)

let resultado

if (absNum < 10) {
    resultado = original
} else {
    const ultimoDigito = absNum % 10

    let primeiroDigito = absNum
    let potencia = 1

    for (; primeiroDigito >= 10; primeiroDigito = Math.trunc(primeiroDigito / 10)) {
        potencia *= 10
    }

    const semUltimo = Math.trunc(absNum / 10)
    const meioDoNum = semUltimo % (potencia / 10)

    const invertidoAbs = ultimoDigito * potencia + meioDoNum * 10 + primeiroDigito
    resultado = sinal * invertidoAbs
}

console.log(`> ${resultado}`)