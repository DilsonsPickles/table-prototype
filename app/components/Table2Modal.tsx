'use client';

import { useState } from 'react';

interface TableData {
  id: number;
  track: string;
  labelText: string;
  startTime: string;
  endTime: string;
  duration: string;
}

interface Table2ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Table2Modal({ isOpen, onClose }: Table2ModalProps) {
  const [data, setData] = useState<TableData[]>([
    { id: 1, track: 'Track 1', labelText: 'Intro', startTime: '0:00', endTime: '0:30', duration: '0:30' },
    { id: 2, track: 'Track 1', labelText: 'Verse', startTime: '0:30', endTime: '1:15', duration: '0:45' },
    { id: 3, track: 'Track 2', labelText: 'Chorus', startTime: '1:15', endTime: '2:00', duration: '0:45' },
  ]);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [lastClickedRow, setLastClickedRow] = useState<number | null>(null);

  const trackOptions = ['Track 1', 'Track 2', 'Track 3'];

  const handleFieldChange = (id: number, field: keyof Omit<TableData, 'id'>, value: string) => {
    setData(prevData =>
      prevData.map(row =>
        row.id === id ? { ...row, [field]: value } : row
      )
    );
  };

  const handleRowClick = (id: number, event: React.MouseEvent) => {
    if (event.shiftKey && lastClickedRow !== null) {
      // Shift-click: select range
      const currentIndex = data.findIndex(row => row.id === id);
      const lastIndex = data.findIndex(row => row.id === lastClickedRow);
      const start = Math.min(currentIndex, lastIndex);
      const end = Math.max(currentIndex, lastIndex);
      const rangeIds = data.slice(start, end + 1).map(row => row.id);
      setSelectedRows(rangeIds);
    } else {
      // Regular click: select single row
      setSelectedRows([id]);
      setLastClickedRow(id);
    }
  };

  const handleAddLabel = () => {
    const newId = Math.max(...data.map(row => row.id)) + 1;
    setData([...data, {
      id: newId,
      track: 'Track 1',
      labelText: 'New Label',
      startTime: '0:00',
      endTime: '0:00',
      duration: '0:00'
    }]);
  };

  const handleDelete = () => {
    if (selectedRows.length > 0) {
      const minSelectedIndex = Math.min(...selectedRows.map(id => data.findIndex(row => row.id === id)));
      const newData = data.filter(row => !selectedRows.includes(row.id));
      setData(newData);

      // Select the next available row
      if (newData.length > 0) {
        const nextIndex = Math.min(minSelectedIndex, newData.length - 1);
        const nextRowId = newData[nextIndex].id;
        setSelectedRows([nextRowId]);
        setLastClickedRow(nextRowId);
      } else {
        setSelectedRows([]);
        setLastClickedRow(null);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-zinc-800 rounded-lg w-[880px] h-[560px] flex flex-col overflow-hidden">
        <div className="flex justify-between items-center px-6 py-4 border-b border-zinc-300 dark:border-zinc-600">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            Table 2: Input Field Cells
          </h2>
          <div className="flex gap-2">
            <button
              onClick={handleAddLabel}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors font-medium"
            >
              Add label
            </button>
            <button
              onClick={handleDelete}
              disabled={selectedRows.length === 0}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Delete
            </button>
          </div>
        </div>

        <div className="overflow-x-auto overflow-y-auto flex-1 scrollbar-gutter-stable" onClick={() => setSelectedRows([])} style={{ scrollbarGutter: 'stable' }}>
          <table className="w-full border-collapse border border-zinc-300 dark:border-zinc-600" onClick={(e) => e.stopPropagation()}>
            <thead>
              <tr className="bg-zinc-100 dark:bg-zinc-700">
                <th className="border border-zinc-300 dark:border-zinc-600 px-4 py-2 text-left font-semibold text-zinc-900 dark:text-zinc-50">
                  Track
                </th>
                <th className="border border-zinc-300 dark:border-zinc-600 px-4 py-2 text-left font-semibold text-zinc-900 dark:text-zinc-50" style={{ width: '320px' }}>
                  Label text
                </th>
                <th className="border border-zinc-300 dark:border-zinc-600 px-4 py-2 text-left font-semibold text-zinc-900 dark:text-zinc-50">
                  Start time
                </th>
                <th className="border border-zinc-300 dark:border-zinc-600 px-4 py-2 text-left font-semibold text-zinc-900 dark:text-zinc-50">
                  End time
                </th>
                <th className="border border-zinc-300 dark:border-zinc-600 px-4 py-2 text-left font-semibold text-zinc-900 dark:text-zinc-50">
                  Duration
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr
                  key={row.id}
                  onClick={(e) => handleRowClick(row.id, e)}
                  className={`cursor-pointer transition-colors ${
                    selectedRows.includes(row.id)
                      ? 'bg-blue-100 dark:bg-blue-900/40'
                      : 'hover:bg-zinc-50 dark:hover:bg-zinc-700/50'
                  }`}
                >
                  <td className="border border-zinc-300 dark:border-zinc-600 px-4 py-2">
                    <select
                      value={row.track}
                      onChange={(e) => handleFieldChange(row.id, 'track', e.target.value)}
                      onFocus={() => {
                        setSelectedRows([row.id]);
                        setLastClickedRow(row.id);
                      }}
                      className="w-full px-2 py-1 bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 rounded text-zinc-900 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {trackOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="border border-zinc-300 dark:border-zinc-600 px-4 py-2">
                    <input
                      type="text"
                      value={row.labelText}
                      onChange={(e) => handleFieldChange(row.id, 'labelText', e.target.value)}
                      className="w-full px-2 py-1 bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 rounded text-zinc-900 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-500 overflow-hidden text-ellipsis"
                    />
                  </td>
                  <td className="border border-zinc-300 dark:border-zinc-600 px-4 py-2">
                    <input
                      type="text"
                      value={row.startTime}
                      onChange={(e) => handleFieldChange(row.id, 'startTime', e.target.value)}
                      className="w-full px-2 py-1 bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 rounded text-zinc-900 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </td>
                  <td className="border border-zinc-300 dark:border-zinc-600 px-4 py-2">
                    <input
                      type="text"
                      value={row.endTime}
                      onChange={(e) => handleFieldChange(row.id, 'endTime', e.target.value)}
                      className="w-full px-2 py-1 bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 rounded text-zinc-900 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </td>
                  <td className="border border-zinc-300 dark:border-zinc-600 px-4 py-2">
                    <input
                      type="text"
                      value={row.duration}
                      onChange={(e) => handleFieldChange(row.id, 'duration', e.target.value)}
                      className="w-full px-2 py-1 bg-white dark:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 rounded text-zinc-900 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end gap-2 px-6 py-4 border-t border-zinc-300 dark:border-zinc-600">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50 rounded hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors font-medium"
          >
            Close
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-medium"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}
