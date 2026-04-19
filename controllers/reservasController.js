const reservasModel = require('../models/reservasModel');

//US009
exports.barcosDisponiveis = async (req, res) => {
  try {
    const { data_reserva } = req.query;
    if (!data_reserva) {
      return res.status(400).json({ erro: "Data é obrigatória" });
    }
    const barcos = await reservasModel.barcosDisponiveis(data_reserva);
    res.json(barcos);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

//US010
exports.criarReserva = async (req, res) => {
  try {
    console.log("BODY:", req.body); 
    const { id_barco, id_marinheiro, data_reserva } = req.body;
    if (!id_barco || !id_marinheiro || !data_reserva) {
      return res.status(400).json({ erro: "Dados obrigatórios em falta" });
    }
    await reservasModel.criar(id_barco, id_marinheiro, data_reserva);
    res.status(201).json({ mensagem: "Reserva criada com sucesso" });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

//US011
exports.listarPorMarinheiro = async (req, res) => {
  try {
    const { id } = req.params;
    const reservas = await reservasModel.listarPorMarinheiro(id);
    res.json(reservas);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

//US012
exports.cancelarReserva = async (req, res) => {
  try {
    const { id } = req.params;
    const linhas = await reservasModel.cancelar(id);
    if (linhas === 0) {
      return res.status(404).json({ erro: "Reserva não encontrada ou já passou" });
    }
    res.json({ mensagem: "Reserva cancelada com sucesso" });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};
