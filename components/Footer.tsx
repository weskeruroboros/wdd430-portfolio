'use client';

import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

export default function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer className="bg-gray-100 text-gray-600 py-6 mt-12 border-t">
      <div className="max-w-4xl mx-auto px-4 text-center text-sm">
        <p>&copy; {currentYear} Edward Tiyari. All rights reserved.</p>
      </div>
    </footer>
  );
}
