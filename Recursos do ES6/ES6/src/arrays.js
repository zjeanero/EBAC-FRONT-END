const redesSociais = ['Facebook', 'Instagram', 'Twitter'];

for (let i = 0; i < redesSociais.length; i++) { // método convencional 
    console.log(`Eu tenho perfil na rede social: ${redesSociais[i]}`)
}

redesSociais.forEach(function(nomeDaRedeSocial, indice) { //método de array com forEach
    console.log(`#${indice} Eu tenho perfil na rede social: ${nomeDaRedeSocial}`)
})

const alunos = ['Gustavo', 'Julia', 'Paula', 'Wagner'];

const alunos2 = alunos.map(function(itemAtual) {
    itemAtual = {
        nome: itemAtual,
        curso: 'Frontend'
    }
    return itemAtual;
})

console.log(alunos2)

const paula = alunos2.find(function(item) {
    return item.nome == 'Paula'
})
console.log(paula)

const indiceDaPaula = alunos2.findIndex(function(item) {
    return item.nome == 'Paulo' // true ou false
})
console.log(indiceDaPaula)


// every
alunos2.push({ // adição de um novo aluno
    nome: 'Lucio',
    curso: 'Backend'
})

const todosAlunosSaoDeFrontend = alunos2.every(function(item) {
    return item.curso === 'Frontend' //verifica se o predicado('Froentend')satisfaz uma condição(alunos são de front) - true or false
})
console.log(todosAlunosSaoDeFrontend)


const existeAlgumAlunoDeBackend = alunos2.some(function(item) { //precisa que apenas que um item satisfaça a sua condição
    return item.curso === 'Backend' && item.curso === 'Frontend' //verifica se algum aluno é Front e Back 
})
console.log(existeAlgumAlunoDeBackend);


function filtraAlunosDeBackend(aluno) { //podemos nomear uma função omitindo boa parte do codigo
    return aluno.curso === 'Backend'; //função normal
}
const alunosDeBackend = alunos2.filter(filtraAlunosDeBackend) //função reduzida como callback filtrando alunos de Backend

// const filtraAlunosDeBackend2 = () => aluno.curso === 'Backend'; --- função acima como arrow function - () apenas com nenhum ou + de 1 argumentos

console.log(alunosDeBackend);


const nums = [10, 20, 30, 10]

const soma = nums.reduce(function(acumulador, itemAtual) { //agregação de valores
    acumulador += itemAtual;acumulador
    return acumulador;
}, 0)

console.log(soma);

let somaComFor = 0;

for(let i = 0; i < nums.length; i++) {
    somaComFor += nums[i];
}

console.log(somaComFor)

const nomesDosAlunos = alunos2.reduce(function(acumulador, itemAtual) {
    acumulador += `${itemAtual.nome} `;
    return acumulador;
}, '')
console.log(nomesDosAlunos);


