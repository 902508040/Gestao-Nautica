<template>
  <div>
    <h2>Novo Marinheiro</h2>
    <form @submit.prevent="criarMarinheiro">
      <input v-model="nome" placeholder="Nome" required />
      <input v-model="idade" type="number" placeholder="Idade" required />
      <button type="submit">Criar</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      nome: '',
      idade: ''
    }
  },
  methods: {
    criarMarinheiro() {
      fetch('http://localhost:3001/marinheiros', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          nome: this.nome,
          idade: this.idade
        })
      })
      .then(() => {
        this.nome = ''
        this.idade = ''
        alert('Marinheiro criado!')
      })
      .catch(err => console.error(err))
    }
  }
}
</script>