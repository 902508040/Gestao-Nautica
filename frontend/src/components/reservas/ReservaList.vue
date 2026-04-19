<template>
  <div>
    <h2>Lista de Reservas</h2>
    <ul>
      <li v-for="r in reservas" :key="r.id">
        Marinheiro: {{ r.marinheiro_id }} | Barco: {{ r.barco_id }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      reservas: []
    }
  },
  mounted() {
    fetch('http://localhost:3001/reservas')
      .then(res => res.json())
      .then(data => {
        this.reservas = data
      })
  }
}
</script>