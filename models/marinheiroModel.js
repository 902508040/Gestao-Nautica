const db = require('../data/db');

//US001
exports.criar = async (nome, idade, classificacao) => {
  const connection = await db.getConnection();
  const result = await connection.execute(
    `INSERT INTO MARINHEIROS (ID_MARINHEIRO, NOME, IDADE, CLASSIFICACAO)
     VALUES (seq_marinheiros.NEXTVAL, :nome, :idade, :classificacao)`,
    { nome, idade, classificacao },
    { autoCommit: true }
  );
  await connection.close();
  return result;
};

//US002
exports.listar = async () => {
  const connection = await db.getConnection();
  const result = await connection.execute(
    `SELECT * FROM MARINHEIROS`
  );
  await connection.close();
  return result.rows;
};

//US003
exports.filtrar = async (classificacao) => {
  const connection = await db.getConnection();
  const result = await connection.execute(
    `SELECT * FROM MARINHEIROS WHERE CLASSIFICACAO = :classificacao`,
    [classificacao]
  );
  await connection.close();
  return result.rows;
};

//US004
exports.obterPorId = async (id) => {
  const connection = await db.getConnection();
  const result = await connection.execute(
    `SELECT * FROM MARINHEIROS WHERE ID_MARINHEIRO = :id`,
    [id]
  );
  await connection.close();
  return result.rows;
};

//US005
exports.atualizar = async (id, nome, idade, classificacao) => {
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
  await connection.close();
  return result.rowsAffected;
};

//US006
exports.apagar = async (id) => {
  const connection = await db.getConnection();
  const result = await connection.execute(
    `DELETE FROM MARINHEIROS WHERE ID_MARINHEIRO = :id`,
    [id],
    { autoCommit: true }
  );
  await connection.close();
  return result.rowsAffected;
};