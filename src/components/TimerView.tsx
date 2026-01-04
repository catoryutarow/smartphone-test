import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Coffee, Brain, Sofa } from 'lucide-react';
import { useTimer } from '../hooks/useTimer';
import { formatTime } from '../utils/storage';

const modeConfig = {
  focus: { icon: Brain, label: 'Focus', color: '#ef4444' },
  shortBreak: { icon: Coffee, label: 'Short Break', color: '#22c55e' },
  longBreak: { icon: Sofa, label: 'Long Break', color: '#3b82f6' },
};

export function TimerView() {
  const {
    mode,
    timeRemaining,
    isRunning,
    completedPomodoros,
    progress,
    start,
    pause,
    reset,
    setMode,
    requestNotificationPermission,
  } = useTimer();

  useEffect(() => {
    requestNotificationPermission();
  }, [requestNotificationPermission]);

  const { icon: ModeIcon, label: modeLabel, color: modeColor } = modeConfig[mode];

  const circumference = 2 * Math.PI * 140;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <motion.div
      className="view timer-view"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
    >
      <div className="timer-modes">
        {(Object.keys(modeConfig) as Array<keyof typeof modeConfig>).map((m) => {
          const { icon: Icon, label, color } = modeConfig[m];
          const isActive = mode === m;

          return (
            <motion.button
              key={m}
              className={`mode-btn ${isActive ? 'active' : ''}`}
              onClick={() => setMode(m)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                borderColor: isActive ? color : 'transparent',
                color: isActive ? color : undefined,
              }}
            >
              <Icon size={16} />
              <span>{label}</span>
            </motion.button>
          );
        })}
      </div>

      <div className="timer-circle-container">
        <svg className="timer-svg" viewBox="0 0 300 300">
          <circle
            className="timer-bg-circle"
            cx="150"
            cy="150"
            r="140"
            fill="none"
            strokeWidth="8"
          />
          <motion.circle
            className="timer-progress-circle"
            cx="150"
            cy="150"
            r="140"
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            stroke={modeColor}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 150 150)"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.5 }}
          />
        </svg>

        <div className="timer-content">
          <motion.div
            className="timer-icon"
            key={mode}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
            style={{ color: modeColor }}
          >
            <ModeIcon size={32} />
          </motion.div>

          <motion.div
            className="timer-time"
            key={timeRemaining}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
          >
            {formatTime(timeRemaining)}
          </motion.div>

          <div className="timer-label">{modeLabel}</div>
        </div>
      </div>

      <div className="timer-controls">
        <motion.button
          className="timer-btn secondary"
          onClick={reset}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <RotateCcw size={24} />
        </motion.button>

        <motion.button
          className="timer-btn primary"
          onClick={isRunning ? pause : start}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{ backgroundColor: modeColor }}
        >
          {isRunning ? <Pause size={32} /> : <Play size={32} />}
        </motion.button>

        <div className="pomodoro-count">
          <span className="count-number">{completedPomodoros}</span>
          <span className="count-label">done</span>
        </div>
      </div>

      <div className="timer-dots">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className={`timer-dot ${i < completedPomodoros % 4 ? 'filled' : ''}`}
            style={{ backgroundColor: i < completedPomodoros % 4 ? modeColor : undefined }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
