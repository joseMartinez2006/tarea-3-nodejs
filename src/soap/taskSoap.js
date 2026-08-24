const taskService = require('../services/taskService');

const taskSoapService = {
  TaskService: {
    TaskPort: {
      GetTasks() {
        return {
          tasks: {
            task: taskService.getTasks()
          }
        };
      },

      AddTask(args) {
        return {
          task: taskService.addTask(args.title)
        };
      }
    }
  }
};

module.exports = taskSoapService;