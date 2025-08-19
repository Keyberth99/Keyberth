
import React, { useState } from 'react';
import PageTitle from '../components/PageTitle';
import { CleaningTask } from '../types';

const initialCleaningTasks: CleaningTask[] = [
  { id: 'C1', roomId: 'R103', roomNumber: '103', assignedTo: 'Housekeeping Team A', status: 'Pending', notes: 'Guest check-out at 11 AM' },
  { id: 'C2', roomId: 'R205', roomNumber: '205', assignedTo: 'Maria G.', status: 'In Progress' },
  { id: 'C3', roomId: 'R301', roomNumber: '301', assignedTo: 'John K.', status: 'Completed' },
];

const CleaningPage: React.FC = () => {
  const [tasks, setTasks] = useState<CleaningTask[]>(initialCleaningTasks);

  const handleStatusChange = (taskId: string, newStatus: 'Pending' | 'In Progress' | 'Completed') => {
    setTasks(tasks.map(task => task.id === taskId ? { ...task, status: newStatus } : task));
  };
  
  const getStatusColor = (status: 'Pending' | 'In Progress' | 'Completed'): string => {
    switch (status) {
      case 'Pending': return 'bg-amber-100 text-amber-700';
      case 'In Progress': return 'bg-sky-100 text-sky-700';
      case 'Completed': return 'bg-emerald-100 text-emerald-700';
      default: return 'bg-slate-100 text-slate-500';
    }
  };

  return (
    <div>
      <PageTitle title="Cleaning Management" subtitle="Track and manage room cleaning tasks." />
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <table className="min-w-full leading-normal">
          <thead className="bg-slate-200">
            <tr>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Room No.</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Assigned To</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Notes</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-slate-50">
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{task.roomNumber}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{task.assignedTo}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">
                   <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                </td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{task.notes || '-'}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">
                  <select
                    value={task.status}
                    onChange={(e) => handleStatusChange(task.id, e.target.value as 'Pending' | 'In Progress' | 'Completed')}
                    className="p-1 border border-slate-300 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CleaningPage;
