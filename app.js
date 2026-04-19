const express = require('express');
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

const marinheiroRoutes = require('./routes/marinheiros');
const barcosRoutes = require('./routes/barcosRoutes');
const reservasRoutes = require('./routes/reservasRoutes');

app.use('/marinheiros', marinheiroRoutes);
app.use('/barcos', barcosRoutes);
app.use('/reservas', reservasRoutes);

app.listen(3001, () => {
  console.log('Servidor a correr na porta 3001');
});