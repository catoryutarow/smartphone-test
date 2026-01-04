import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Check, Circle, Flag, X } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import type { Task } from '../types';

const priorityColors = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#22c55e',
};

export function TasksView() {
  const { tasks, addTask, toggleTask, deleteTask, clearCompleted, completedCount, totalCount } = useTasks();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<Task['priority']>('medium');
  const [showInput, setShowInput] = useState(false);

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      addTask(newTaskTitle.trim(), selectedPriority);
      setNewTaskTitle('');
      setShowInput(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddTask();
    } else if (e.key === 'Escape') {
      setShowInput(false);
      setNewTaskTitle('');
    }
  };

  return (
    <motion.div
      className="view tasks-view"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
    >
      <div className="view-header">
        <h2>Tasks</h2>
        <span className="task-counter">
          {completedCount}/{totalCount}
        </span>
      </div>

      <AnimatePresence mode="popLayout">
        {showInput ? (
          <motion.div
            className="task-input-container"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <input
              type="text"
              className="task-input"
              placeholder="What needs to be done?"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyPress}
              autoFocus
            />
            <div className="priority-selector">
              {(['low', 'medium', 'high'] as const).map((priority) => (
                <motion.button
                  key={priority}
                  className={`priority-btn ${selectedPriority === priority ? 'active' : ''}`}
                  style={{
                    borderColor: priorityColors[priority],
                    backgroundColor: selectedPriority === priority ? priorityColors[priority] : 'transparent',
                  }}
                  onClick={() => setSelectedPriority(priority)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Flag size={14} />
                </motion.button>
              ))}
            </div>
            <div className="input-actions">
              <motion.button
                className="btn-cancel"
                onClick={() => {
                  setShowInput(false);
                  setNewTaskTitle('');
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <X size={20} />
              </motion.button>
              <motion.button
                className="btn-add"
                onClick={handleAddTask}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={!newTaskTitle.trim()}
              >
                <Check size={20} />
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            className="add-task-btn"
            onClick={() => setShowInput(true)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Plus size={20} />
            <span>Add a task</span>
          </motion.button>
        )}
      </AnimatePresence>

      <div className="tasks-list">
        <AnimatePresence mode="popLayout">
          {tasks.map((task, index) => (
            <motion.div
              key={task.id}
              className={`task-item ${task.completed ? 'completed' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ delay: index * 0.05 }}
              layout
            >
              <motion.button
                className="task-checkbox"
                onClick={() => toggleTask(task.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                style={{ borderColor: priorityColors[task.priority] }}
              >
                <AnimatePresence>
                  {task.completed && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="check-icon"
                      style={{ backgroundColor: priorityColors[task.priority] }}
                    >
                      <Check size={14} />
                    </motion.div>
                  )}
                </AnimatePresence>
                {!task.completed && <Circle size={20} style={{ color: priorityColors[task.priority] }} />}
              </motion.button>

              <span className="task-title">{task.title}</span>

              <motion.button
                className="task-delete"
                onClick={() => deleteTask(task.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Trash2 size={16} />
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {completedCount > 0 && (
        <motion.button
          className="clear-completed-btn"
          onClick={clearCompleted}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Clear completed ({completedCount})
        </motion.button>
      )}

      {tasks.length === 0 && (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="empty-icon">✨</div>
          <p>No tasks yet</p>
          <span>Add your first task to get started!</span>
        </motion.div>
      )}
    </motion.div>
  );
}
