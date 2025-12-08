import { useState, useEffect, useCallback } from 'react';

export interface TimerState {
  remainingSeconds: number;
  totalSeconds: number;
  isRunning: boolean;
}

export interface TimerActions {
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  setCustomTime: (hours: number, minutes: number) => void;
  setWorkTime: () => void;
}

export function useTimer(): TimerState & TimerActions {
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // 카운트다운 로직
  useEffect(() => {
    if (!isRunning || remainingSeconds <= 0) {
      return;
    }

    const intervalId = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning, remainingSeconds]);

  // 타이머 시작
  const startTimer = useCallback(() => {
    if (remainingSeconds > 0) {
      setIsRunning(true);
    }
  }, [remainingSeconds]);

  // 타이머 일시정지
  const pauseTimer = useCallback(() => {
    setIsRunning(false);
  }, []);

  // 타이머 초기화
  const resetTimer = useCallback(() => {
    setIsRunning(false);
    setRemainingSeconds(0);
    setTotalSeconds(0);
  }, []);

  // 커스텀 시간 설정
  const setCustomTime = useCallback((hours: number, minutes: number) => {
    const seconds = hours * 3600 + minutes * 60;
    setTotalSeconds(seconds);
    setRemainingSeconds(seconds);
    setIsRunning(false);
  }, []);

  // 출근하기 (9시간 설정)
  const setWorkTime = useCallback(() => {
    const workSeconds = 9 * 3600; // 9시간 = 32,400초
    setTotalSeconds(workSeconds);
    setRemainingSeconds(workSeconds);
    setIsRunning(false);
  }, []);

  return {
    remainingSeconds,
    totalSeconds,
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    setCustomTime,
    setWorkTime,
  };
}
