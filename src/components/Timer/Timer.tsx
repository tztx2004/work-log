'use client';

import { useState } from 'react';
import { useTimer } from './useTimer';
import * as s from './timer.css';

export default function Timer() {
  const {
    remainingSeconds,
    totalSeconds,
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    setCustomTime,
    setWorkTime,
  } = useTimer();

  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);

  // 시간을 HH:MM:SS 형식으로 변환
  const formatTime = (seconds: number): string => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(
      2,
      '0'
    )}:${String(s).padStart(2, '0')}`;
  };

  // 프로그레스 바 계산 (0-100%)
  const progress =
    totalSeconds > 0 ? (remainingSeconds / totalSeconds) * 100 : 0;

  // SVG circle의 stroke-dashoffset 계산
  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const handleSetCustomTime = () => {
    setCustomTime(hours, minutes);
  };

  return (
    <div className={s.container}>
      {/* 헤더 */}
      <div className={s.header}>타이머</div>

      {/* 원형 프로그레스 바 */}
      <div className={s.progressContainer}>
        <div className={s.progressCircle}>
          {/* SVG 배경 */}
          <div className={s.svgWrapper}>
            <svg
              width='240'
              height='240'
              style={{ transform: 'rotate(-90deg)' }}
            >
              {/* 배경 원 */}
              <circle
                cx='120'
                cy='120'
                r={radius}
                stroke='#1f1f1f'
                strokeWidth='12'
                fill='none'
              />
              {/* 프로그레스 원 */}
              <circle
                cx='120'
                cy='120'
                r={radius}
                stroke='#3b82f6'
                strokeWidth='12'
                fill='none'
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap='round'
                style={{
                  transition: 'stroke-dashoffset 0.3s ease',
                }}
              />
            </svg>
          </div>

          {/* 중앙 시간 표시 */}
          <div className={s.timeDisplay}>
            <div className={s.timeText}>{formatTime(remainingSeconds)}</div>
            <div className={s.timeLabel}>
              {isRunning
                ? 'RUNNING'
                : remainingSeconds > 0
                ? 'PAUSED'
                : 'READY'}
            </div>
          </div>
        </div>
      </div>

      {/* 시간 설정 */}
      <div className={s.inputGroup}>
        <div className={s.inputRow}>
          <div className={s.inputField}>
            <label className={s.inputLabel}>시간</label>
            <input
              type='number'
              min='0'
              max='23'
              value={hours}
              onChange={(e) =>
                setHours(Math.max(0, parseInt(e.target.value) || 0))
              }
              className={s.input}
              placeholder='0'
            />
          </div>
          <div className={s.inputField}>
            <label className={s.inputLabel}>분</label>
            <input
              type='number'
              min='0'
              max='59'
              value={minutes}
              onChange={(e) =>
                setMinutes(Math.max(0, parseInt(e.target.value) || 0))
              }
              className={s.input}
              placeholder='0'
            />
          </div>
          <div className={s.inputField}>
            <label className={s.inputLabel}>&nbsp;</label>
            <button
              onClick={handleSetCustomTime}
              className={`${s.button} ${s.buttonSecondary}`}
            >
              설정
            </button>
          </div>
        </div>

        {/* 제어 버튼 */}
        <div className={s.controls}>
          {!isRunning ? (
            <button
              onClick={startTimer}
              disabled={remainingSeconds === 0}
              className={`${s.button} ${s.buttonPrimary}`}
            >
              시작
            </button>
          ) : (
            <button
              onClick={pauseTimer}
              className={`${s.button} ${s.buttonSecondary}`}
            >
              일시정지
            </button>
          )}
          <button
            onClick={resetTimer}
            disabled={remainingSeconds === 0 && totalSeconds === 0}
            className={`${s.button} ${s.buttonDanger}`}
          >
            초기화
          </button>
        </div>

        {/* 출근하기 버튼 */}
        <button
          onClick={setWorkTime}
          className={`${s.button} ${s.buttonPrimary} ${s.buttonFull}`}
        >
          출근하기 (9시간)
        </button>
      </div>
    </div>
  );
}
