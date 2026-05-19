<script setup>
import { reactive } from 'vue';

const nome = "Jean Secco"
const meuObj = {
  nome:"Jean",
  serieFavorita: "BlackMirror"
}

function dizOla(nome) {
  return `${nome} diz oi`;
}

const enderecoDaImagemDoBatman = "https://thumbs.dreamstime.com/b/clippart-de-um-batman-super-her%C3%B3i-c%C3%B4mico-em-seu-desenho-ou-ilustra%C3%A7%C3%A3o-cores-vetor-fantasia-ic%C3%B4nico-clipart-cor-160058878.jpg"
const imagemSuperman = "https://cdn.pixabay.com/photo/2020/07/11/04/41/superman-5392758_1280.png";

const botaoEstaDesabilitado = false

const gostaDoBatman = false
const gostaDoSuperman = false

const estaAutorizado = true

// let contador = 0
const estado = reactive({
  contador: 0,
  email: '',
  saldo: 5000,
  transferindo: 0,
  nomes: ['Jean', 'paulo', 'luisa', 'monica'],
  nomeAInserir: '',
})

function incrementar() {
  estado.contador++;
}

function decrementar() {
  estado.contador--;
}

function alteraEmail(evento) {
  estado.email = evento.target.value;
}

function mostraSaldoFuturo() {
  const { saldo, transferindo } = estado;
  return saldo - transferindo;
}

function validaValorTransferencia() {
  const { saldo, transferindo } = estado;
  return saldo >= transferindo;
}

function cadastrarNome() {
  if (estado.nomeAInserir.length >= 3) {
    estado.nomes.push(estado.nomeAInserir)
  } else {
    alert ("Digite mais caracteres")
  }
}


</script>

<template>
  <h1>{{ dizOla("Paula") }}</h1>
  <img v-if="gostaDoBatman" :src="enderecoDaImagemDoBatman">
  <img v-else-if="gostaDoSuperman" :src="imagemSuperman" alt="">
  <h2 v-else>Não curte heróis da DC</h2>

  <h1 v-if="estaAutorizado">Bem-vindo</h1>
  <h1 v-else>Não possui acesso</h1>

<button :disabled="botaoEstaDesabilitado">enviar mensagem</button>

<br />
<hr />

{{ estado.contador }}

<button @click="incrementar" type="button">+</button>
<button @click="decrementar" type="button">-</button>

<br />
<hr />

{{ estado.email }}
<input type="email" @keyup="alteraEmail">

<br />
<hr />

Saldo: {{ estado.saldo }} <br/>
Transferindo: {{ estado.transferindo }} <br/>
Saldo depois da transferencia: {{ mostraSaldoFuturo() }} <br/>
<input class="campo" :class="{ invalido: !validaValorTransferencia() }" @keyup="evento => estado.transferindo = evento.target.value" type="number" placeholder="Quantia para transferir">
<button v-if="validaValorTransferencia()">Transferir</button>
<span v-else>Valor maior que o saldo</span>

<br />
<hr />

<ul>
  <li v-for="nome in estado.nomes">
    {{ nome }}
  </li>
</ul>
<input @keyup="evento => estado.nomeAInserir = evento.target.value" type="text" placeholder="Digite um novo nome">
<button @click="cadastrarNome" type="button">Cadastrar nome</button>

<h3 v-for="nome in estado.nomes">{{ nome }}</h3>
</template>

<style scoped>

img {
  max-width: 200px;
}

.invalido {
  outline-color: red;
  border-color: red;
}

.campo {
  border: 2px solid #000;
}

</style>
