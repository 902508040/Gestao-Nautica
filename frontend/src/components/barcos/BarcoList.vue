<template>
  <div>
    <h2>Lista de Barcos</h2>
    <ul>
      <li v-for="b in barcos" :key="b.id">
        {{ b.nome }} - {{ b.tipo }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      barcos: []
    }
  },
  mounted() {
    fetch('http://localhost:3001/barcos')
      .then(res => res.json())
      .then(data => {
        this.barcos = data
      })
      .catch(err => console.error(err))
  }
}
</script>