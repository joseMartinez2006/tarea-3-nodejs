const taskService = require('../src/services/taskService');

describe('Task Service', () => {
  beforeEach(() => {
    const tasks = taskService.getTasks();
    tasks.splice(0, tasks.length);
  });

  test('debe crear una tarea', () => {
    const task = taskService.addTask('Estudiar Jest');

    expect(task).toEqual({
      id: expect.any(Number),
      title: 'Estudiar Jest',
      completed: false
    });
  });

  test('debe consultar las tareas', () => {
    taskService.addTask('Tarea 1');
    taskService.addTask('Tarea 2');

    const tasks = taskService.getTasks();

    expect(tasks).toHaveLength(2);
    expect(tasks[0].title).toBe('Tarea 1');
    expect(tasks[1].title).toBe('Tarea 2');
  });

  test('debe modificar una tarea', () => {
    const task = taskService.addTask('Tarea original');

    const updatedTask = taskService.updateTask(
      task.id,
      'Tarea modificada',
      true
    );

    expect(updatedTask.title).toBe('Tarea modificada');
    expect(updatedTask.completed).toBe(true);
  });

  test('debe eliminar una tarea', () => {
    const task = taskService.addTask('Tarea para eliminar');

    const deletedTask = taskService.deleteTask(task.id);

    expect(deletedTask).toEqual(task);
    expect(taskService.getTasks()).toHaveLength(0);
  });
});