const db = require('../data/db');

//US010
exports.criar = async (id_barco, id_marinheiro, data_reserva) => {
  const connection = await db.getConnection();
  try {

//verificar se já existe reserva
    const check = await connection.execute(
      `SELECT * FROM RESERVASS
       WHERE ID_BARCO = :id_barco
       AND DATA_RESERVA = TO_DATE(:data_reserva, 'YYYY-MM-DD')`,
      { id_barco, data_reserva }
    );
    if (check.rows.length > 0) {
      throw new Error("Barco já reservado nessa data");
    }

//inserir reserva
    await connection.execute(
      `INSERT INTO RESERVASS (ID_MARINHEIRO, ID_BARCO, DATA_RESERVA)
       VALUES (:id_marinheiro, :id_barco, TO_DATE(:data_reserva, 'YYYY-MM-DD'))`,
      { id_marinheiro, id_barco, data_reserva },
      { autoCommit: true }
    );
  } finally {
    await connection.close();
  }
};

//US011
exports.listarPorMarinheiro = async (id_marinheiro) => {
  const connection = await db.getConnection();
  const result = await connection.execute(
    `SELECT * FROM RESERVASS 
     WHERE ID_MARINHEIRO = :id`,
    { id: id_marinheiro }
  );
  await connection.close();
  return result.rows;
};

//US012
exports.cancelar = async (id_reserva) => {
  const connection = await db.getConnection();
  const result = await connection.execute(
    `DELETE FROM RESERVASS 
     WHERE ID_RESERVA = :id`,
    { id: id_reserva },
    { autoCommit: true }
  );
  await connection.close();
  return result.rowsAffected;
};