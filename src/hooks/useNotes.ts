import { useState, useEffect } from 'react';
import type { Note } from '../types';
import { getStorageItem, setStorageItem, generateId } from '../utils/storage';

const STORAGE_KEY = 'zenith-notes';

const NOTE_COLORS = [
  '#fef3c7', // amber
  '#dbeafe', // blue
  '#dcfce7', // green
  '#fce7f3', // pink
  '#f3e8ff', // purple
  '#fed7aa', // orange
];

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(() =>
    getStorageItem<Note[]>(STORAGE_KEY, [])
  );

  useEffect(() => {
    setStorageItem(STORAGE_KEY, notes);
  }, [notes]);

  const addNote = (content: string = '') => {
    const newNote: Note = {
      id: generateId(),
      content,
      color: NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setNotes((prev) => [newNote, ...prev]);
    return newNote.id;
  };

  const updateNote = (id: string, content: string) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, content, updatedAt: new Date() } : note
      )
    );
  };

  const updateNoteColor = (id: string, color: string) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, color, updatedAt: new Date() } : note
      )
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  return {
    notes,
    addNote,
    updateNote,
    updateNoteColor,
    deleteNote,
    noteColors: NOTE_COLORS,
  };
}
