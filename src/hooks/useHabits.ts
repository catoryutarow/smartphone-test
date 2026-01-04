import { useState, useEffect } from 'react';
import type { Habit } from '../types';
import { getStorageItem, setStorageItem, generateId, getDateString, calculateStreak } from '../utils/storage';

const STORAGE_KEY = 'zenith-habits';

const HABIT_ICONS = ['💧', '🏃', '📚', '🧘', '💪', '🎯', '✍️', '🌱', '💤', '🍎'];
const HABIT_COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#3b82f6', '#8b5cf6', '#ec4899'];

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(() =>
    getStorageItem<Habit[]>(STORAGE_KEY, [])
  );

  useEffect(() => {
    setStorageItem(STORAGE_KEY, habits);
  }, [habits]);

  const addHabit = (name: string, icon?: string, color?: string) => {
    const newHabit: Habit = {
      id: generateId(),
      name,
      icon: icon || HABIT_ICONS[Math.floor(Math.random() * HABIT_ICONS.length)],
      color: color || HABIT_COLORS[Math.floor(Math.random() * HABIT_COLORS.length)],
      completedDates: [],
      streak: 0,
      createdAt: new Date(),
    };
    setHabits((prev) => [...prev, newHabit]);
  };

  const toggleHabitToday = (id: string) => {
    const today = getDateString();
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) return habit;

        const isCompleted = habit.completedDates.includes(today);
        const newDates = isCompleted
          ? habit.completedDates.filter((d) => d !== today)
          : [...habit.completedDates, today];
        const newStreak = calculateStreak(newDates);

        return {
          ...habit,
          completedDates: newDates,
          streak: newStreak,
        };
      })
    );
  };

  const isCompletedToday = (habit: Habit): boolean => {
    return habit.completedDates.includes(getDateString());
  };

  const deleteHabit = (id: string) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  const updateHabit = (id: string, updates: Partial<Habit>) => {
    setHabits((prev) =>
      prev.map((habit) => (habit.id === id ? { ...habit, ...updates } : habit))
    );
  };

  const getWeekProgress = (habit: Habit): boolean[] => {
    const result: boolean[] = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      result.push(habit.completedDates.includes(getDateString(date)));
    }
    return result;
  };

  return {
    habits,
    addHabit,
    toggleHabitToday,
    isCompletedToday,
    deleteHabit,
    updateHabit,
    getWeekProgress,
    habitIcons: HABIT_ICONS,
    habitColors: HABIT_COLORS,
  };
}
