<template>
  <div class="container">
    <h1>Gestão de Barcos</h1>

    <div class="card">
      <h2>Registar Barco</h2>

      <form @submit.prevent="criarBarco">
        <input
          v-model="novoBarco.nome"
          type="text"
          placeholder="Nome do Barco"
          required
        />

        <input
          v-model="novoBarco.cor"
          type="text"
          placeholder="Cor do Barco"
          required
        />

        <button type="submit">Registar</button>
      </form>
    </div>

    <div class="card">
      <h2>Listar Todos os Barcos</h2>
      <button @click="listarBarcos">Listar Barcos</button>
    </div>

    <div class="card">
      <h2>Listar Barcos Disponíveis para Reserva</h2>
      <button @click="listarDisponiveis">Listar Disponíveis</button>
    </div>

    <div class="card" v-if="mensagem">
      <p>{{ mensagem }}</p>
    </div>

    <div class="card" v-if="barcos.length > 0">
      <h2>Resultados</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Cor</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="barco in barcos" :key="barco.ID_BARCO">
            <td>{{ barco.ID_BARCO }}</td>
            <td>{{ barco.NOME }}</td>
            <td>{{ barco.COR }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const API_URL = 'http://localhost:3001/barcos'

const barcos = ref([])
const mensagem = ref('')

const novoBarco = ref({
  nome: '',
  cor: ''
})

const criarBarco = async () => {
  try {
    await axios.post(API_URL, {
      nome: novoBarco.value.nome,
      cor: novoBarco.value.cor
    })

    mensagem.value = 'Barco registado com sucesso.'

    novoBarco.value = {
      nome: '',
      cor: ''
    }

    listarBarcos()
  } catch (error) {
    mensagem.value = 'Erro ao registar barco.'
  }
}

const listarBarcos = async () => {
  try {
    const response = await axios.get(API_URL)
    barcos.value = response.data
    mensagem.value = 'Lista de barcos carregada.'
  } catch (error) {
    mensagem.value = 'Erro ao listar barcos.'
  }
}

const listarDisponiveis = async () => {
  try {
    const response = await axios.get(`${API_URL}/disponiveis`)
    barcos.value = response.data
    mensagem.value = 'Barcos disponíveis carregados.'
  } catch (error) {
    mensagem.value = 'Erro ao listar barcos disponíveis.'
  }
}
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}

.card {
  background: white;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

form,
.card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

input {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  opacity: 0.9;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border: 1px solid #ddd;
  padding: 10px;
}

th {
  background: #f3f4f6;
}
</style>
