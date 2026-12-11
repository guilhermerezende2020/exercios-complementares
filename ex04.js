const readline = require('readline-sync')

const num = Number(readline.question('Informe o número: '))

if (!Number.isInteger(num) || num < -999 || num > 999) {
    console.log('> Erro: informe um número inteiro entre -999 e 999.') 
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
        'Nove',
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
    const centenas = [
        '',
        'Cento',
        'Duzentos',
        'Trezentos',
        'Quatrocentos',
        'Quinhentos',
        'Seiscentos',
        'Setecentos',
        'Oitocentos',
        'Novecentos',
    ]

    const absNum = Math.abs(num)
    const centena = Math.trunc(absNum / 100)
    const restoDezena = absNum % 100
    const dezena = Math.trunc(restoDezena / 10)
    const unidade = restoDezena % 10

    let extenso = ''

    if(absNum === 0) {
        extenso = 'zero'
    } else if (absNum === 100) {
        extenso = 'cem'
    } else {
        if (centena > 0) {
            extenso += centenas[centena]
            if (restoDezena > 0) {
                extenso += ' e '
            }
        }

        if (restoDezena > 0 && restoDezena < 10) {
            extenso += unidades[unidade]
        } else if (restoDezena >= 10 && restoDezena <= 19) {
            extenso += especiais10a19[restoDezena - 10]
        } else if (restoDezena >= 20) {
            extenso += dezenas[dezena]
            if (unidade > 0) {
                extenso += ` e ${unidades[unidade]}`
            }
        }
    }
        if (num > 0) {
            extenso += ' (positivo)'
        } else if (num < 0) {
            extenso += ' (negativo)'
        }

        console.log(`> ${extenso}`)

}