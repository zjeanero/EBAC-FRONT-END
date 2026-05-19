type aluno = {
    nome: string;
    cursos?: string[]; // (?) PARA PROPRIEDADES OPCIONAIS
    idade: number;
}

const alunos = [ //OBJETOS ALUNOS E PROPRIEDADES
    {
        nome: "Carlos",
        cursos: ["Front-end", "UX/UI"],
        idade: 27,
    },
    {
        nome: "Ana",
        cursos: ["Front-end", "Python"],
        idade: 23,
    },
]

alunos.push({ //ADICAO DE UM NOVO ALUNO
    nome: "Julia",
    cursos:["Arquitetura"],
    idade: 29
})

const novoAluno: aluno = {
    nome: "Lucas",
    idade: 32
}

function exibeAluno(aluno: aluno) {
    console.log(aluno.nome)
}