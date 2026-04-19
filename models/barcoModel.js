const db = require('../data/db');
const oracledb = require('oracledb');

//Listar barcos
exports.listar = async () => {
  const connection = await db.getConnection();
  const result = await connection.execute(
    `SELECT * FROM BARCOS`,
    [],
    { outFormat: oracledb.OUT_FORMAT_OBJECT }
  );
  await connection.close();
  return result.rows;
};

//Criar barco
exports.criar = async (nome, cor) => {
  const connection = await db.getConnection();
  await connection.execute(
    `INSERT INTO BARCOS (ID_BARCO, NOME, COR)
     VALUES (seq_barcos.NEXTVAL, :nome, :cor)`,
    { nome, cor },
    { autoCommit: true }
  );
  await connection.close();
};

//Apagar barco
exports.apagar = async (id) => {
  const connection = await db.getConnection();

  await connection.execute(
    `DELETE FROM BARCOS WHERE ID_BARCO = :id`,
    { id },
    { autoCommit: true }
  );

  await connection.close();
};