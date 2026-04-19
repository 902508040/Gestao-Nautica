const db = require('./data/db');

async function test() {
  try {
    const conn = await db.getConnection();
    console.log("Ligado com sucesso à BD!");
    await conn.close();
  } catch (err) {
    console.error(err);
  }
}

test();