<template>
  <div>
    <h2>Lista de Marinheiros</h2>
    <ul>
      <li v-for="m in marinheiros" :key="m.id">
        {{ m.nome }} - {{ m.idade }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      marinheiros: []
    }
  },
  mounted() {
    fetch('http://localhost:3001/marinheiros')
      .then(res => res.json())
      .then(data => {
        this.marinheiros = data
      })
      .catch(err => console.error(err))
  }
}
</script>