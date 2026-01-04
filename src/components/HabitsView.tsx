import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Flame, X, Check } from 'lucide-react';
import { useHabits } from '../hooks/useHabits';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function HabitsView() {
  const {
    habits,
    addHabit,
    toggleHabitToday,
    isCompletedToday,
    deleteHabit,
    getWeekProgress,
    habitIcons,
    habitColors,
  } = useHabits();

  const [showInput, setShowInput] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(habitIcons[0]);
  const [selectedColor, setSelectedColor] = useState(habitColors[0]);

  const handleAddHabit = () => {
    if (newHabitName.trim()) {
      addHabit(newHabitName.trim(), selectedIcon, selectedColor);
      setNewHabitName('');
      setShowInput(false);
      setSelectedIcon(habitIcons[0]);
      setSelectedColor(habitColors[0]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddHabit();
    } else if (e.key === 'Escape') {
      setShowInput(false);
    }
  };

  return (
    <motion.div
      className="view habits-view"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
    >
      <div className="view-header">
        <h2>Habits</h2>
        <motion.button
          className="add-habit-btn"
          onClick={() => setShowInput(!showInput)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Plus size={20} />
        </motion.button>
      </div>

      <AnimatePresence>
        {showInput && (
          <motion.div
            className="habit-input-container"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <input
              type="text"
              className="habit-input"
              placeholder="New habit name..."
              value={newHabitName}
              onChange={(e) => setNewHabitName(e.target.value)}
              onKeyDown={handleKeyPress}
              autoFocus
            />

            <div className="habit-customization">
              <div className="icon-selector">
                {habitIcons.map((icon) => (
                  <motion.button
                    key={icon}
                    className={`icon-option ${selectedIcon === icon ? 'active' : ''}`}
                    onClick={() => setSelectedIcon(icon)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {icon}
                  </motion.button>
                ))}
              </div>

              <div className="color-selector">
                {habitColors.map((color) => (
                  <motion.button
                    key={color}
                    className={`color-option ${selectedColor === color ? 'active' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  />
                ))}
              </div>
            </div>

            <div className="input-actions">
              <motion.button
                className="btn-cancel"
                onClick={() => setShowInput(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <X size={20} />
              </motion.button>
              <motion.button
                className="btn-add"
                onClick={handleAddHabit}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={!newHabitName.trim()}
              >
                <Check size={20} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="habits-list">
        <AnimatePresence mode="popLayout">
          {habits.map((habit, index) => {
            const completed = isCompletedToday(habit);
            const weekProgress = getWeekProgress(habit);

            return (
              <motion.div
                key={habit.id}
                className={`habit-card ${completed ? 'completed' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ delay: index * 0.05 }}
                layout
              >
                <motion.button
                  className="habit-toggle"
                  onClick={() => toggleHabitToday(habit.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    backgroundColor: completed ? habit.color : 'transparent',
                    borderColor: habit.color,
                  }}
                >
                  <span className="habit-icon">{habit.icon}</span>
                </motion.button>

                <div className="habit-info">
                  <div className="habit-header">
                    <span className="habit-name">{habit.name}</span>
                    {habit.streak > 0 && (
                      <motion.div
                        className="streak-badge"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        style={{ color: habit.color }}
                      >
                        <Flame size={14} />
                        <span>{habit.streak}</span>
                      </motion.div>
                    )}
                  </div>

                  <div className="week-progress">
                    {weekProgress.map((done, i) => (
                      <div
                        key={i}
                        className={`day-dot ${done ? 'done' : ''}`}
                        style={{ backgroundColor: done ? habit.color : undefined }}
                        title={WEEKDAYS[i]}
                      />
                    ))}
                  </div>
                </div>

                <motion.button
                  className="habit-delete"
                  onClick={() => deleteHabit(habit.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Trash2 size={16} />
                </motion.button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {habits.length === 0 && (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="empty-icon">🎯</div>
          <p>No habits yet</p>
          <span>Start building positive habits!</span>
        </motion.div>
      )}
    </motion.div>
  );
}
