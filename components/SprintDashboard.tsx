'use client';

import { useState, useCallback } from 'react';
import FocusTimer from '@/components/FocusTimer';

interface SprintLog {
  id: string;
  title: string;
  durationMinutes: number;
  completedAt: string;
}

export default function SprintDashboard({ userEmail }: { userEmail: string }) {
  const [sprints, setSprints] = useState<SprintLog[]>([
    {
      id: 'seed-1',
      title: 'Auth.js v5 & Route Metadata Standardization',
      durationMinutes: 25,
      completedAt: 'W05 Milestone',
    },
  ]);

  const handleCompleteSprint = useCallback((title: string, durationMinutes: number) => {
    setSprints((prev) => [
      {
        id: crypto.randomUUID(),
        title,
        durationMinutes,
        completedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      ...prev,
    ]);
  }, []);

  const totalMinutes = sprints.reduce((sum, item) => sum + item.durationMinutes, 0);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Authenticated User</p>
          <p className="mt-1 truncate text-base font-semibold text-gray-900">{userEmail}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Completed Sprints</p>
          <p className="mt-1 text-2xl font-bold text-blue-600">{sprints.length}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Focus Minutes</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">{totalMinutes} min</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <FocusTimer onCompleteSprint={handleCompleteSprint} />

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Recent Sprint History</h2>
          <ul className="divide-y divide-gray-100">
            {sprints.map((sprint) => (
              <li key={sprint.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-gray-900">{sprint.title}</p>
                  <p className="text-xs text-gray-500">{sprint.completedAt}</p>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {sprint.durationMinutes} min
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
