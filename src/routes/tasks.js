const express = require('express');
const taskService = require('../services/taskService');
const logger = require('../logger');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(taskService.getTasks());
});

router.post('/', (req, res) => {
  const { title } = req.body;

  if (!title) {
  logger.error('Intento de crear una tarea sin título');

  return res.status(400).json({
    error: 'El título de la tarea es obligatorio'
  });
}

  const task = taskService.addTask(title);

  res.status(201).json(task);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const { title, completed } = req.body;

  const task = taskService.updateTask(id, title, completed);

 if (!task) {
  logger.error(`Intento de modificar tarea inexistente: ${id}`);

  return res.status(404).json({
    error: 'Tarea no encontrada'
  });
}

  res.json(task);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);

  const task = taskService.deleteTask(id);

  if (!task) {
  logger.error(`Intento de eliminar tarea inexistente: ${id}`);

  return res.status(404).json({
    error: 'Tarea no encontrada'
  });
}

  res.json(task);
});

module.exports = router;