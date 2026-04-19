import { defineStore } from "pinia";
import api from "../services/api";

export const useStore = defineStore("main", {
  state: () => ({
    marinheiros: [],
    barcos: [],
    reservas: []
  }),

  actions: {
    async carregarMarinheiros() {
      this.marinheiros = (await api.get("/marinheiros")).data;
    },

    async criarMarinheiro(m) {
      await api.post("/marinheiros", m);
      this.carregarMarinheiros();
    },

    async apagarMarinheiro(id) {
      await api.delete(`/marinheiros/${id}`);
      this.carregarMarinheiros();
    },

    async carregarBarcos() {
      this.barcos = (await api.get("/barcos")).data;
    },

    async criarBarco(b) {
      await api.post("/barcos", b);
      this.carregarBarcos();
    },

    async carregarReservas() {
      this.reservas = (await api.get("/reservas")).data;
    },

    async criarReserva(r) {
      await api.post("/reservas", r);
      this.carregarReservas();
    },

    async cancelarReserva(id) {
      await api.delete(`/reservas/${id}`);
      this.carregarReservas();
    }
  }
});