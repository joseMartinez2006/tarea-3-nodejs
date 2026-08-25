const express = require('express');
const http = require('http');
const fs = require('fs');
const soap = require('soap');

const tasksRouter = require('./routes/tasks');
const taskSoapService = require('./soap/taskSoap');
const logger = require('./logger');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/tasks', tasksRouter);

app.get('/', (req, res) => {
  res.json({
    message: 'TODO List API funcionando'
  });
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  logger.error(`Error: ${err.message}`);
  res.status(500).json({
    error: 'Error interno del servidor'
  });
});

const server = http.createServer(app);

const wsdl = fs.readFileSync(
  './src/soap/task.wsdl',
  'utf8'
);

soap.listen(server, '/soap', taskSoapService, wsdl);

server.listen(PORT, () => {
  logger.info(`Servidor ejecutándose en el puerto ${PORT}`);
});