'use client';

import { useState, useEffect } from 'react';

interface FocusTimerProps {
  onCompleteSprint: (taskTitle: string, durationMinutes: number) => void;
}

export default function FocusTimer({ onCompleteSprint }: FocusTimerProps) {
  const [taskTitle, setTaskTitle] = useState('Build W06 Sprint Features');
  const [durationMinutes, setDurationMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsRunning(false);
          onCompleteSprint(taskTitle.trim() || 'Untitled Sprint', durationMinutes);
          return durationMinutes * 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, taskTitle, durationMinutes, onCompleteSprint]);

  const handleDurationChange = (mins: number) => {
    setIsRunning(false);
    setDurationMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const handleLogNow = () => {
    setIsRunning(false);
    onCompleteSprint(taskTitle.trim() || 'Untitled Sprint', durationMinutes);
    setSecondsLeft(durationMinutes * 60);
  };

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Focus Sprint Timer</h2>
        <div className="flex gap-2">
          {[15, 25, 45].map((mins) => (
            <button
              key={mins}
              type="button"
              onClick={() => handleDurationChange(mins)}
              className={`rounded-md px-3 py-1 text-sm font-medium ${
                durationMinutes === mins
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {mins}m
            </button>
          ))}
        </div>
      </div>

      <label className="mb-4 block">
        <span className="mb-1 block text-sm font-medium text-gray-700">Sprint Goal</span>
        <input
          type="text"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
          placeholder="What are you focusing on?"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none"
        />
      </label>

      <div className="my-6 text-center font-mono text-5xl font-bold tracking-tight text-gray-900">
        {minutes}:{seconds}
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => setIsRunning((prev) => !prev)}
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
        >
          {isRunning ? 'Pause' : 'Start Sprint'}
        </button>
        <button
          type="button"
          onClick={() => {
            setIsRunning(false);
            setSecondsLeft(durationMinutes * 60);
          }}
          className="rounded-lg border border-gray-300 px-4 py-2.5 font-medium text-gray-700 hover:bg-gray-50"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={handleLogNow}
          className="rounded-lg bg-emerald-600 px-4 py-2.5 font-medium text-white hover:bg-emerald-700"
        >
          Complete & Log
        </button>
      </div>
    </div>
  );
}
