import { motion } from 'framer-motion';
import { CheckSquare, Timer, StickyNote, Target } from 'lucide-react';
import type { TabType } from '../types';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const tabs = [
  { id: 'tasks' as const, icon: CheckSquare, label: 'Tasks' },
  { id: 'timer' as const, icon: Timer, label: 'Timer' },
  { id: 'notes' as const, icon: StickyNote, label: 'Notes' },
  { id: 'habits' as const, icon: Target, label: 'Habits' },
];

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <motion.nav
      className="navigation"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="nav-container">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <motion.button
              key={tab.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
              whileTap={{ scale: 0.9 }}
            >
              {isActive && (
                <motion.div
                  className="nav-indicator"
                  layoutId="nav-indicator"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <motion.div
                className="nav-icon"
                animate={{
                  scale: isActive ? 1.1 : 1,
                  y: isActive ? -2 : 0,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <Icon size={24} />
              </motion.div>
              <span className="nav-label">{tab.label}</span>
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
}
