import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { TasksView } from './components/TasksView';
import { TimerView } from './components/TimerView';
import { NotesView } from './components/NotesView';
import { HabitsView } from './components/HabitsView';
import type { TabType } from './types';
import './index.css';

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabType>('tasks');

  const renderView = () => {
    switch (activeTab) {
      case 'tasks':
        return <TasksView key="tasks" />;
      case 'timer':
        return <TimerView key="timer" />;
      case 'notes':
        return <NotesView key="notes" />;
      case 'habits':
        return <HabitsView key="habits" />;
      default:
        return <TasksView key="tasks" />;
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <AnimatePresence mode="wait">
          {renderView()}
        </AnimatePresence>
      </main>
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
