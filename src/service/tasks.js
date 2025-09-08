import RestApiService from "./RestApiService";

class TaskService extends RestApiService {
  constructor() {
    super('tasks'); 
  }

  async getByStatus(status) {
    return this.query({ status });
  }

  async getByAssignee(assignee) {
    return this.query({ assignedTo: assignee });
  }

  async getByCategory(category) {
    return this.query({ category });
  }

  async getAll() {
    try {
      const tasks = await super.getAll();
      return tasks;
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw error;
    }
  }

  async update(id, data) {
    try {
      const updatedTask = await super.update(id, data);
      return updatedTask;
    } catch (error) {
      console.error(`Error updating task ${id}:`, error);
      throw error;
    }
  }
}

export const taskService = new TaskService();
