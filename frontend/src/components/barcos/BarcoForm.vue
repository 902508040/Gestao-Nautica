<template>
  <div>
    <h2>Novo Barco</h2>
    <form @submit.prevent="criarBarco">
      <input v-model="nome" placeholder="Nome" required />
      <input v-model="tipo" placeholder="Tipo" required />
      <button type="submit">Criar</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      nome: '',
      tipo: ''
    }
  },
  methods: {
    criarBarco() {
      fetch('http://localhost:3001/barcos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: this.nome,
          tipo: this.tipo
        })
      })
      .then(() => {
        this.nome = ''
        this.tipo = ''
        alert('Barco criado!')
      })
    }
  }
}
</script>