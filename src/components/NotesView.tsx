import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Palette } from 'lucide-react';
import { useNotes } from '../hooks/useNotes';
import { useTheme } from '../context/ThemeContext';

export function NotesView() {
  const { notes, addNote, updateNote, updateNoteColor, deleteNote, noteColors } = useNotes();
  const { actualTheme } = useTheme();
  const [editingColorId, setEditingColorId] = useState<string | null>(null);

  const handleAddNote = () => {
    addNote('');
  };

  const getTextColor = (bgColor: string) => {
    // Simple contrast check
    const hex = bgColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? '#1f2937' : '#f9fafb';
  };

  const adjustColorForDarkMode = (color: string) => {
    if (actualTheme === 'dark') {
      // Darken colors for dark mode
      const hex = color.replace('#', '');
      const r = Math.max(0, parseInt(hex.substr(0, 2), 16) - 80);
      const g = Math.max(0, parseInt(hex.substr(2, 2), 16) - 80);
      const b = Math.max(0, parseInt(hex.substr(4, 2), 16) - 80);
      return `rgb(${r}, ${g}, ${b})`;
    }
    return color;
  };

  return (
    <motion.div
      className="view notes-view"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
    >
      <div className="view-header">
        <h2>Notes</h2>
        <motion.button
          className="add-note-btn"
          onClick={handleAddNote}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Plus size={20} />
        </motion.button>
      </div>

      <div className="notes-grid">
        <AnimatePresence mode="popLayout">
          {notes.map((note, index) => {
            const adjustedColor = adjustColorForDarkMode(note.color);
            const textColor = getTextColor(note.color);

            return (
              <motion.div
                key={note.id}
                className="note-card"
                style={{
                  backgroundColor: adjustedColor,
                  color: actualTheme === 'dark' ? '#e5e7eb' : textColor,
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                transition={{ delay: index * 0.05 }}
                layout
                whileHover={{ y: -4 }}
              >
                <textarea
                  className="note-content"
                  value={note.content}
                  onChange={(e) => updateNote(note.id, e.target.value)}
                  placeholder="Write something..."
                  style={{ color: actualTheme === 'dark' ? '#e5e7eb' : textColor }}
                />

                <div className="note-actions">
                  <motion.button
                    className="note-action-btn"
                    onClick={() => setEditingColorId(editingColorId === note.id ? null : note.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    style={{ color: actualTheme === 'dark' ? '#e5e7eb' : textColor }}
                  >
                    <Palette size={16} />
                  </motion.button>

                  <motion.button
                    className="note-action-btn delete"
                    onClick={() => deleteNote(note.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    style={{ color: actualTheme === 'dark' ? '#e5e7eb' : textColor }}
                  >
                    <Trash2 size={16} />
                  </motion.button>
                </div>

                <AnimatePresence>
                  {editingColorId === note.id && (
                    <motion.div
                      className="color-picker"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                    >
                      {noteColors.map((color) => (
                        <motion.button
                          key={color}
                          className={`color-option ${note.color === color ? 'active' : ''}`}
                          style={{ backgroundColor: color }}
                          onClick={() => {
                            updateNoteColor(note.id, color);
                            setEditingColorId(null);
                          }}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                        />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {notes.length === 0 && (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="empty-icon">📝</div>
          <p>No notes yet</p>
          <span>Tap the + button to create one!</span>
        </motion.div>
      )}
    </motion.div>
  );
}
