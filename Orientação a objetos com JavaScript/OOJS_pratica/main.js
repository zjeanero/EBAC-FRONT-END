class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        return `Meu nome é ${this.nome} e tenho ${this.idade} anos.`;
    }
}

class Aluno extends Pessoa {
    constructor(nome, idade, curso) {
        super(nome, idade);
        this.curso = curso; //Novo atributo só para alunos
    }

    apresentar() {
        return `${super.apresentar()} Estou estudando ${this.curso}.`;
    }
}

class Professor extends Pessoa {
    constructor(nome, idade, disciplina) {
        super(nome, idade); 
        this.disciplina = disciplina; // Novo atributo só para professores
    }

    apresentar() {
        return `${super.apresentar()} Eu ensino ${this.disciplina}.`;
    }
}

const aluno1 = new Aluno("João", 20, "JavaScript");
const aluno2 = new Aluno("Maria", 22, "Python");
const professor1 = new Aluno("Carlos", 40, "Matématica");



console.log(aluno1.apresentar());
console.log(aluno2.apresentar());
console.log(professor1.apresentar());



