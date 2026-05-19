let meuMap = new Map();
meuMap.set("nome", "Jean"); //recupera todos os valores
meuMap.set("stack", "html, css, js");

console.log(meuMap); 

const nome = meuMap.get("nome"); //recupera o valor de uma determinada chave

console.log(nome);

console.log(meuMap.size) //retorna o tamanho

console.log(meuMap.has("sobrenome")); //se a chave existe

// meuMap.clear() //limpeza do map

console.log(meuMap.size)

for (let chave of meuMap.keys()) {  //iteração das chaves
    console.log(chave);
}

for (let valor of meuMap.values()) { //iteração dos valores
    console.log(valor);
}

for (let [chave, valor] of meuMap.entries()) { //iteração dos valores
    console.log(`${chave}: ${valor}`);
}

meuMap.delete("stack");

console.log(meuMap)

// [nome => Jean]
// [stack => html, css, js]

const cpfs = new Set();

cpfs.add(39000238080)
cpfs.add(91247652017)
cpfs.add(99272706076)

console.log(cpfs)

console.log(cpfs.keys())
console.log(cpfs.values())

cpfs.forEach((valor) => {
    console.log(valor);
})




const array = ['Jean Secco', 'José Paulo', 'Maria Isabel', 'Luana', 'Luana', 'Jean Secco']

const arrayComoSet = new Set([...array]) //set não permite itens duplicados

const arraySemItensDuplicados = [...arrayComoSet]

console.log(arrayComoSet)
console.log(arraySemItensDuplicados)

