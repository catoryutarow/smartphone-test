import { useState, useEffect } from 'react';
import type { Task } from '../types';
import { getStorageItem, setStorageItem, generateId } from '../utils/storage';

const STORAGE_KEY = 'zenith-tasks';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() =>
    getStorageItem<Task[]>(STORAGE_KEY, [])
  );

  useEffect(() => {
    setStorageItem(STORAGE_KEY, tasks);
  }, [tasks]);

  const addTask = (title: string, priority: Task['priority'] = 'medium', dueDate?: Date) => {
    const newTask: Task = {
      id: generateId(),
      title,
      completed: false,
      priority,
      createdAt: new Date(),
      dueDate,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  return {
    tasks: sortedTasks,
    addTask,
    toggleTask,
    deleteTask,
    updateTask,
    clearCompleted,
    completedCount: tasks.filter((t) => t.completed).length,
    totalCount: tasks.length,
  };
}
