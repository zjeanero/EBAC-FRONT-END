function somar() {
    let soma = 0;

    for (let i = 0; i < arguments.length; i++) {
        soma += arguments[i];
    }

    return soma;
    // console.log(arguments)
    // return a + b + c;
}

console.log(somar(10, 20, 30))

// REST - argumentos de função - restante dos dados

function somarComRest(...numeros) { 
    const soma = numeros.reduce((total, numeroAtual) => {
        total += numeroAtual;
        return total;
    }, 0)
    return soma;
}

console.log(somarComRest(10, 20, 30))

// SPREAD - cópia/espalha dados - concatenação, console.log, preenchimento de objetos...

const numeros = [1, 2, 3, 4]
console.log(...numeros)

const timesDeFutebolDeSp = ['santos', 'palmeiras', 'bragantino', 'são paulo'];
const timesDeFutebolDoRio = ['vasco', 'botafogo', 'flamengo', 'fluminense'];

// const timesDeFutebol = timesDeFutebolDeSp.concat(timesDeFutebolDoRio);
const timesDeFutebol = [...timesDeFutebolDeSp, ...timesDeFutebolDoRio];

// timeDeFutebolDeSp.concat(timesDeFutebolDoRio)
console.log(timesDeFutebol)

const carroDaJulia = {
    modelo: 'gol',
    marca: 'vw',
    motor: 1.6
}

const carroDaAna = {
    ...carroDaJulia, // pegando as propriedades de outro objeto(carroDaJulia)
    motor: 1.8
}

console.log(carroDaAna);

// DESESTRUTURAÇÃO 
// const motorDoCarroDaAna = CarroDaAna.motor;
const { motor: motorDoCarroDaAna } = carroDaAna;
const { motor: motorDoCarroDaJulia } = carroDaJulia;

console.log(motorDoCarroDaAna);
console.log(motorDoCarroDaJulia);

// DESESTRUTURAÇÃO DE UMA ARRAY

const [item1, item2, item3, ...outrosTimes] = timesDeFutebol;

console.log(item1)
console.log(item2)
console.log(item3)
console.log(outrosTimes)







