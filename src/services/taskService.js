const logger = require('../logger');

let tasks = [];
let nextId = 1;

function getTasks() {
  return tasks;
}

function addTask(title) {
  const task = {
    id: nextId,
    title,
    completed: false
  };

  tasks.push(task);
  nextId += 1;

  logger.info(`Tarea creada: ${task.id} - ${task.title}`);

  return task;
}

function updateTask(id, title, completed) {
  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return null;
  }

  if (title !== undefined) {
    task.title = title;
  }

  if (completed !== undefined) {
    task.completed = completed;
  }

  logger.info(`Tarea modificada: ${task.id}`);

  return task;
}

function deleteTask(id) {
  const index = tasks.findIndex((item) => item.id === id);

  if (index === -1) {
    return null;
  }

  const deletedTask = tasks.splice(index, 1)[0];

  logger.info(`Tarea eliminada: ${deletedTask.id} - ${deletedTask.title}`);

  return deletedTask;
}

module.exports = {
  getTasks,
  addTask,
  updateTask,
  deleteTask
};


