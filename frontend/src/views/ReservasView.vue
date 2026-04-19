<template>
  <div class="container">
    <h1>Gestão de Reservas</h1>

    <div class="card">
      <h2>Reservar Barco</h2>

      <form @submit.prevent="criarReserva">
        <input
          v-model="novaReserva.idMarinheiro"
          type="number"
          placeholder="ID do Marinheiro"
          required
        />

        <input
          v-model="novaReserva.idBarco"
          type="number"
          placeholder="ID do Barco"
          required
        />

        <input
          v-model="novaReserva.dataReserva"
          type="date"
          required
        />

        <button type="submit">Reservar</button>
      </form>
    </div>

    <div class="card">
      <h2>Cancelar Reserva</h2>

      <input
        v-model="idReservaCancelar"
        type="number"
        placeholder="ID da Reserva"
      />

      <button class="delete-btn" @click="cancelarReserva">
        Cancelar Reserva
      </button>
    </div>

    <div class="card" v-if="mensagem">
      <p>{{ mensagem }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const API_URL = 'http://localhost:3001/reservas'

const mensagem = ref('')
const idReservaCancelar = ref('')

const novaReserva = ref({
  idMarinheiro: '',
  idBarco: '',
  dataReserva: ''
})

const criarReserva = async () => {
  try {
    await axios.post(API_URL, {
      id_marinheiro: novaReserva.value.idMarinheiro,
      id_barco: novaReserva.value.idBarco,
      data_reserva: novaReserva.value.dataReserva
    })

    mensagem.value = 'Reserva criada com sucesso.'

    novaReserva.value = {
      idMarinheiro: '',
      idBarco: '',
      dataReserva: ''
    }
  } catch (error) {
    mensagem.value = 'Erro ao criar reserva.'
  }
}

const cancelarReserva = async () => {
  try {
    await axios.delete(`${API_URL}/${idReservaCancelar.value}`)
    mensagem.value = 'Reserva cancelada com sucesso.'
    idReservaCancelar.value = ''
  } catch (error) {
    mensagem.value = 'Erro ao cancelar reserva.'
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

.delete-btn {
  background: #dc2626;
}
</style>