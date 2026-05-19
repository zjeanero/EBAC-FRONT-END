const alunos = [
    {nome: "André", nota: 10},
    {nome: "Jean", nota: 9},
    {nome: "Ana", nota: 8},
    {nome: "Bruno", nota: 5},
    {nome: "Carla", nota: 7},
    {nome: "Daniel", nota: 4},
]

const filtrarAprovados = lista => lista.filter(aluno => aluno.nota >= 6);

const aprovados = filtrarAprovados(alunos);
console.log(aprovados);