const barcoModel = require('../models/barcoModel');

//US007
exports.criarBarco = async (req, res) => {
  const { nome, cor } = req.body;
  try {
    if (!nome || !cor) {
      return res.status(400).json({ erro: "Nome e cor são obrigatórios" });
    }
    await barcoModel.criar(nome, cor);
    res.status(201).json({ mensagem: "Barco criado com sucesso" });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

//US008
exports.listarBarcos = async (req, res) => {
  try {
    const dados = await barcoModel.listar();
    res.json(dados);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};


exports.apagarBarco = async (req, res) => {
  try {
    await barcoModel.apagar(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};