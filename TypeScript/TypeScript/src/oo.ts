class Pessoa {
    nome: string;
    renda?: number; //definindo as propriedades antes do construtor

    constructor(nome: string, renda?: number) {
        this.nome = nome;
        this.renda = renda;
    }

    dizOla(): string {
        return `${this.nome} disse oi`;
    }
}

class ContaBancaria {
    protected saldo: number = 0; //acessivel na classe e nas herdeiras
    public numeroConta: number; //acessivel na classe, nas herdeiras e na instancia

    constructor(numeroDaConta: number) {
        this.numeroConta = numeroDaConta;
    }

    static retornaNumeroDoBanco() { //acessivel na classe
        return 125; 
    }

    private getSaldo() { //acessivel apenas dentro da classe
        return this.saldo;
    }

    depositar(valor: number) {
        this.saldo += valor;
    }
}

class ContaBancariaPessoaFisica extends ContaBancaria {
    depositar(valor: number): void {
        this.saldo = valor * 2;
    }
}

const contaDoPedro = new ContaBancariaPessoaFisica(123456)
// contaDoPedro.
ContaBancaria.retornaNumeroDoBanco()