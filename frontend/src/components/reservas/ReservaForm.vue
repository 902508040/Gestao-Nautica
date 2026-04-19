<template>
  <div>
    <h2>Nova Reserva</h2>
    <form @submit.prevent="criarReserva">
      <input v-model="marinheiro_id" placeholder="ID Marinheiro" required />
      <input v-model="barco_id" placeholder="ID Barco" required />
      <button type="submit">Reservar</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      marinheiro_id: '',
      barco_id: ''
    }
  },
  methods: {
    criarReserva() {
      fetch('http://localhost:3001/reservas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          marinheiro_id: this.marinheiro_id,
          barco_id: this.barco_id
        })
      })
      .then(() => {
        alert('Reserva criada!')
      })
      .catch(err => console.error(err))
    }
  }
}
</script>