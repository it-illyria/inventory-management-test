import React, { createContext, useContext, useState, useEffect } from 'react';
import { taskService } from '../../service/tasks';

const TaskListContext = createContext();

export const useTaskList = () => {
  const context = useContext(TaskListContext);
  if (!context) {
    throw new Error('useTaskList must be used within a TaskListProvider');
  }
  return context;
};

export const TaskListProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const taskData = await taskService.getAll();
      setTasks(taskData);
    } catch (error) {
      setError('Failed to load tasks');
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshTasks = async () => {
    await loadTasks();
  };

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      const updatedTask = await taskService.patch(taskId, { status: newStatus });
      setTasks(tasks.map(task => 
        task.id === taskId ? { ...task, status: newStatus } : task
      ));
      
      if (selectedTask && selectedTask.id === taskId) {
        setSelectedTask({ ...selectedTask, status: newStatus });
      }
      
      return updatedTask;
    } catch (error) {
      console.error('Error updating task status:', error);
      throw error;
    }
  };

  const updateTaskNotes = async (taskId, notes) => {
    try {
      const updatedTask = await taskService.patch(taskId, { notes });
      setTasks(tasks.map(task => 
        task.id === taskId ? { ...task, notes } : task
      ));
      
      if (selectedTask && selectedTask.id === taskId) {
        setSelectedTask({ ...selectedTask, notes });
      }
      
      return updatedTask;
    } catch (error) {
      console.error('Error updating task notes:', error);
      throw error;
    }
  };

  const createTask = async (taskData) => {
    try {
      const newTask = await taskService.create(taskData);
      setTasks([...tasks, newTask]);
      return newTask;
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await taskService.delete(taskId);
      setTasks(tasks.filter(task => task.id !== taskId));
      
      if (selectedTask && selectedTask.id === taskId) {
        setSelectedTask(null);
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  };

  const getTasksByStatus = async (status) => {
    try {
      return await taskService.getByStatus(status);
    } catch (error) {
      console.error(`Error fetching tasks by status ${status}:`, error);
      throw error;
    }
  };

  const value = {
    tasks,
    selectedTask,
    loading,
    error,
    loadTasks,
    refreshTasks,
    setSelectedTask,
    updateTaskStatus,
    updateTaskNotes,
    createTask,
    deleteTask,
    getTasksByStatus,
  };

  return (
    <TaskListContext.Provider value={value}>
      {children}
    </TaskListContext.Provider>
  );
};
