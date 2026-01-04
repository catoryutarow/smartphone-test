import { useState, useEffect, useCallback, useRef } from 'react';
import type { TimerState } from '../types';
import { getStorageItem, setStorageItem } from '../utils/storage';

const STORAGE_KEY = 'zenith-timer';

const TIMER_DURATIONS = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

export function useTimer() {
  const [state, setState] = useState<TimerState>(() => {
    const saved = getStorageItem<Partial<TimerState>>(STORAGE_KEY, {});
    return {
      mode: saved.mode || 'focus',
      timeRemaining: saved.timeRemaining || TIMER_DURATIONS.focus,
      isRunning: false,
      completedPomodoros: saved.completedPomodoros || 0,
    };
  });

  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    setStorageItem(STORAGE_KEY, {
      mode: state.mode,
      timeRemaining: state.timeRemaining,
      completedPomodoros: state.completedPomodoros,
    });
  }, [state.mode, state.timeRemaining, state.completedPomodoros]);

  useEffect(() => {
    if (state.isRunning && state.timeRemaining > 0) {
      intervalRef.current = window.setInterval(() => {
        setState((prev) => ({
          ...prev,
          timeRemaining: prev.timeRemaining - 1,
        }));
      }, 1000);
    } else if (state.timeRemaining === 0) {
      // Timer completed
      if (state.mode === 'focus') {
        const newCount = state.completedPomodoros + 1;
        const nextMode = newCount % 4 === 0 ? 'longBreak' : 'shortBreak';
        setState((prev) => ({
          ...prev,
          mode: nextMode,
          timeRemaining: TIMER_DURATIONS[nextMode],
          isRunning: false,
          completedPomodoros: newCount,
        }));
        // Play notification sound
        playNotification();
      } else {
        setState((prev) => ({
          ...prev,
          mode: 'focus',
          timeRemaining: TIMER_DURATIONS.focus,
          isRunning: false,
        }));
        playNotification();
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.isRunning, state.timeRemaining, state.mode, state.completedPomodoros]);

  const playNotification = () => {
    // Try to play a beep sound using Web Audio API
    try {
      const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      gainNode.gain.value = 0.3;

      oscillator.start();
      setTimeout(() => {
        oscillator.stop();
        audioContext.close();
      }, 200);
    } catch {
      // Silent fail if audio not supported
    }

    // Also try to send a notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Zenith Timer', {
        body: state.mode === 'focus' ? 'Focus session complete! Take a break.' : 'Break is over! Time to focus.',
        icon: '/zenith-icon.svg',
      });
    }
  };

  const start = useCallback(() => {
    setState((prev) => ({ ...prev, isRunning: true }));
  }, []);

  const pause = useCallback(() => {
    setState((prev) => ({ ...prev, isRunning: false }));
  }, []);

  const reset = useCallback(() => {
    setState((prev) => ({
      ...prev,
      timeRemaining: TIMER_DURATIONS[prev.mode],
      isRunning: false,
    }));
  }, []);

  const setMode = useCallback((mode: TimerState['mode']) => {
    setState((prev) => ({
      ...prev,
      mode,
      timeRemaining: TIMER_DURATIONS[mode],
      isRunning: false,
    }));
  }, []);

  const requestNotificationPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }, []);

  const progress = 1 - state.timeRemaining / TIMER_DURATIONS[state.mode];

  return {
    ...state,
    progress,
    start,
    pause,
    reset,
    setMode,
    requestNotificationPermission,
    durations: TIMER_DURATIONS,
  };
}
