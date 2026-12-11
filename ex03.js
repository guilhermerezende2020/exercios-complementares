const readline = require('readline-sync')

const num = Number(readline.question('Informe o número: '))

if (!Number.isInteger(num) || num < -99 || num > 99) {
    console.log('> Erro: informe um número inteiro entre -99 e 99.')
} else {
    const unidades = [
        '',
        'Um',
        'Dois',
        'Três',
        'Quatro',
        'Cinco',
        'Seis',
        'Sete',
        'Oito',
        'Nove,'
    ]
    const especiais10a19 = [
        'Dez',
        'Onze',
        'Doze',
        'Treze',
        'Quatorze',
        'Quinze',
        'Dezesseis',
        'Dezessete',
        'Dezoito',
        'Dezenove',
    ]
    const dezenas = [
        '',
        '',
        'Vinte',
        'Trinta',
        'Quarenta',
        'Cinquenta',
        'Sessenta',
        'Setenta',
        'Oitenta',
        'Noventa',
    ]

    const absNum = Math.abs(num)
    const dezena = Math.trunc(absNum / 10)
    const unidade = absNum % 10

    let extenso = ''

    if (absNum === 0) {
        extenso = 'Zero'
    } else if (absNum < 10) {
        extenso = unidades[unidade]
    } else if (absNum < 20) {
        extenso = especiais10a19[absNum - 10]
    } else {
        extenso = dezenas[dezena]
        if (unidade > 0) {
            extenso += ` e ${unidades[unidade]}`
        }
    }

    if (num < 0) {
        extenso += ' (negativo)'
    } 

    console.log(`> ${extenso}`)
}