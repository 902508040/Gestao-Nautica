const oracledb = require('oracledb');

const dbConfig = {
  user: "902508040",
  password: "28DW4xFEiG",
  connectString: "193.136.58.250:1521/formacao"
};

async function getConnection() {
  return await oracledb.getConnection(dbConfig);
}

module.exports = { getConnection };