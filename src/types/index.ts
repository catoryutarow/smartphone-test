// Task types
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  dueDate?: Date;
}

// Note types
export interface Note {
  id: string;
  content: string;
  color: string;
  createdAt: Date;
  updatedAt: Date;
}

// Habit types
export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: string;
  completedDates: string[];
  streak: number;
  createdAt: Date;
}

// Timer types
export interface TimerState {
  mode: 'focus' | 'shortBreak' | 'longBreak';
  timeRemaining: number;
  isRunning: boolean;
  completedPomodoros: number;
}

// Theme types
export type Theme = 'light' | 'dark' | 'system';

// Tab types
export type TabType = 'tasks' | 'timer' | 'notes' | 'habits';
