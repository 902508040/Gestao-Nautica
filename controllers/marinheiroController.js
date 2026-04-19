const db = require('../data/db');
const oracledb = require('oracledb');

//US001
exports.criarMarinheiro = async (req, res) => {
  const { nome, idade, classificacao } = req.body;
  try {
    const connection = await db.getConnection();
    console.log("A criar marinheiro...");
await connection.execute(
  `INSERT INTO MARINHEIROS (ID_MARINHEIRO, NOME, IDADE, CLASSIFICACAO)
   VALUES (seq_marinheiros.NEXTVAL, :nome, :idade, :classificacao)`,
  { nome, idade, classificacao },
  { autoCommit: true }
);
    console.log("Inserido!");
    res.status(201).json({ mensagem: "Marinheiro criado com sucesso" });
    await connection.close();
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: err.message });
  }
};

//US002
exports.listarMarinheiros = async (req, res) => {
  try {
    const connection = await db.getConnection();
    const result = await connection.execute(
      `SELECT * FROM MARINHEIROS`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    res.json(result.rows);
    await connection.close();
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: err.message });
  }
};

//US003
exports.filtrarPorClassificacao = async (req, res) => {
  const { classificacao } = req.params;

  try {
    const connection = await db.getConnection();

    const result = await connection.execute(
      `
      SELECT *
      FROM MARINHEIROS
      WHERE CLASSIFICACAO = :classificacao
      `,
      { classificacao },
      { outFormat: require('oracledb').OUT_FORMAT_OBJECT }
    );

    res.json(result.rows);

    await connection.close();
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: err.message });
  }
};

exports.atualizarClassificacao = async (req, res) => {
  const id = parseInt(req.params.id);
  const { classificacao } = req.body;

  try {
    const connection = await db.getConnection();

    const result = await connection.execute(
      `
      UPDATE MARINHEIROS
      SET CLASSIFICACAO = :classificacao
      WHERE ID_MARINHEIRO = :id
      `,
      { classificacao, id },
      { autoCommit: true }
    );

    if (result.rowsAffected === 0) {
      return res.status(404).json({ erro: 'Marinheiro não encontrado' });
    }

    res.json({ mensagem: 'Classificação alterada com sucesso' });

    await connection.close();
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: err.message });
  }
};

//US004
exports.obterPorId = async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const connection = await db.getConnection();
    const result = await connection.execute(
      `SELECT * FROM MARINHEIROS WHERE ID_MARINHEIRO = :id`,
      { id },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ erro: "Marinheiro não encontrado" });
    }
    res.json(result.rows[0]);
    await connection.close();
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: err.message });
  }
};

//us005
exports.atualizarMarinheiro = async (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, idade, classificacao } = req.body;
  try {
    const connection = await db.getConnection();
    const result = await connection.execute(
      `UPDATE MARINHEIROS
       SET NOME = :nome,
           IDADE = :idade,
           CLASSIFICACAO = :classificacao
       WHERE ID_MARINHEIRO = :id`,
      { nome, idade, classificacao, id },
      { autoCommit: true }
    );
    if (result.rowsAffected === 0) {
      return res.status(404).json({ erro: "Marinheiro não encontrado" });
    }
    res.json({ mensagem: "Marinheiro atualizado com sucesso" });
    await connection.close();
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: err.message });
  }
};

//us006
exports.apagarMarinheiro = async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const connection = await db.getConnection();
    const result = await connection.execute(
      `DELETE FROM MARINHEIROS WHERE ID_MARINHEIRO = :id`,
      [id],
      { autoCommit: true }
    );
    if (result.rowsAffected === 0) {
      return res.status(404).json({ erro: "Marinheiro não encontrado" });
    }
    res.json({ mensagem: "Marinheiro apagado com sucesso" });
    await connection.close();
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: err.message });
  }
};