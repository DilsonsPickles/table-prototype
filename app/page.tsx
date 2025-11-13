'use client';

import { useState } from 'react';
import Table1Modal from './components/Table1Modal';
import Table2Modal from './components/Table2Modal';

export default function Home() {
  const [isTable1Open, setIsTable1Open] = useState(false);
  const [isTable2Open, setIsTable2Open] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-900">
      <main className="flex flex-col items-center gap-8 p-8">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">
          Audacity 4 Table Prototypes
        </h1>

        <div className="flex gap-4">
          <button
            onClick={() => setIsTable1Open(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Open Table 1
          </button>

          <button
            onClick={() => setIsTable2Open(true)}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Open Table 2
          </button>
        </div>
      </main>

      <Table1Modal isOpen={isTable1Open} onClose={() => setIsTable1Open(false)} />
      <Table2Modal isOpen={isTable2Open} onClose={() => setIsTable2Open(false)} />
    </div>
  );
}
