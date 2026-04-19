<template>
  <div class="container">
    <h1>Gestão de Marinheiros</h1>

    <div class="card">
      <h2>Registar Marinheiro</h2>

      <form @submit.prevent="criarMarinheiro">
        <input v-model="novoMarinheiro.nome" type="text" placeholder="Nome" required />
        <input v-model="novoMarinheiro.idade" type="number" placeholder="Idade" required />
        <input v-model="novoMarinheiro.classificacao" type="number" placeholder="Classificação" required />

        <button type="submit">Registar</button>
      </form>
    </div>

    <div class="card">
      <h2>Listar Todos os Marinheiros</h2>
      <button @click="listarMarinheiros">Listar Marinheiros</button>
    </div>

    <div class="card">
      <h2>Pesquisar por Classificação</h2>

      <input
        v-model="classificacaoPesquisa"
        type="number"
        placeholder="Classificação"
      />

      <button @click="listarPorClassificacao">Pesquisar</button>
    </div>

    <div class="card">
      <h2>Pesquisar Marinheiro por ID</h2>

      <input
        v-model="idPesquisa"
        type="number"
        placeholder="ID do Marinheiro"
      />

      <button @click="buscarPorId">Pesquisar</button>
    </div>

    <div class="card">
      <h2>Alterar Classificação</h2>

      <input
        v-model="editarId"
        type="number"
        placeholder="ID do Marinheiro"
      />

      <input
        v-model="novaClassificacao"
        type="number"
        placeholder="Nova Classificação"
      />

      <button @click="alterarClassificacao">Alterar</button>
    </div>

    <div class="card">
      <h2>Eliminar Marinheiro</h2>

      <input
        v-model="eliminarId"
        type="number"
        placeholder="ID do Marinheiro"
      />

      <button class="delete-btn" @click="eliminarMarinheiro">
        Eliminar
      </button>
    </div>

    <div class="card" v-if="mensagem">
      <p>{{ mensagem }}</p>
    </div>

    <div class="card" v-if="marinheiros.length > 0">
      <h2>Resultados</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Idade</th>
            <th>Classificação</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="marinheiro in marinheiros" :key="marinheiro.ID_MARINHEIRO">
            <td>{{ marinheiro.ID_MARINHEIRO }}</td>
            <td>{{ marinheiro.NOME }}</td>
            <td>{{ marinheiro.IDADE }}</td>
            <td>{{ marinheiro.CLASSIFICACAO }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const API_URL = 'http://localhost:3001/marinheiros'

const marinheiros = ref([])
const mensagem = ref('')

const novoMarinheiro = ref({
  nome: '',
  idade: '',
  classificacao: ''
})

const classificacaoPesquisa = ref('')
const idPesquisa = ref('')
const editarId = ref('')
const novaClassificacao = ref('')
const eliminarId = ref('')

const criarMarinheiro = async () => {
  try {
    await axios.post(API_URL, {
      nome: novoMarinheiro.value.nome,
      idade: novoMarinheiro.value.idade,
      classificacao: novoMarinheiro.value.classificacao
    })

    mensagem.value = 'Marinheiro registado com sucesso.'

    novoMarinheiro.value = {
      nome: '',
      idade: '',
      classificacao: ''
    }

    listarMarinheiros()
  } catch (error) {
    mensagem.value = 'Erro ao registar marinheiro.'
  }
}

const listarMarinheiros = async () => {
  try {
    const response = await axios.get(API_URL)
    marinheiros.value = response.data
    mensagem.value = 'Lista carregada com sucesso.'
  } catch (error) {
    mensagem.value = 'Erro ao listar marinheiros.'
  }
}

const listarPorClassificacao = async () => {
  try {
    const response = await axios.get(`${API_URL}/classificacao/${classificacaoPesquisa.value}`)
    marinheiros.value = response.data
    mensagem.value = 'Pesquisa concluída.'
  } catch (error) {
    mensagem.value = 'Erro ao pesquisar classificação.'
  }
}

const buscarPorId = async () => {
  try {
    const response = await axios.get(`${API_URL}/${idPesquisa.value}`)
    marinheiros.value = [response.data]
    mensagem.value = 'Marinheiro encontrado.'
  } catch (error) {
    mensagem.value = 'Erro ao procurar marinheiro.'
  }
}

const alterarClassificacao = async () => {
  try {
    await axios.put(`${API_URL}/${editarId.value}`, {
      classificacao: novaClassificacao.value
    })

    mensagem.value = 'Classificação alterada com sucesso.'
    listarMarinheiros()
  } catch (error) {
    mensagem.value = 'Erro ao alterar classificação.'
  }
}

const eliminarMarinheiro = async () => {
  try {
    await axios.delete(`${API_URL}/${eliminarId.value}`)
    mensagem.value = 'Marinheiro eliminado com sucesso.'
    listarMarinheiros()
  } catch (error) {
    mensagem.value = 'Erro ao eliminar marinheiro.'
  }
}
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  margin-bottom: 20px;
}

.card {
  background: white;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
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
  font-weight: bold;
}

button:hover {
  opacity: 0.9;
}

.delete-btn {
  background: #dc2626;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: left;
}

th {
  background: #f3f4f6;
}
</style>

