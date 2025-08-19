
import React, { useState } from 'react';
import PageTitle from '../components/PageTitle';
import { Room, RoomStatus } from '../types'; // Explicit imports

const initialRooms: Room[] = [
  { id: 'R101', number: '101', type: 'Deluxe Queen', status: RoomStatus.Available, pricePerNight: 200, amenities: ['WiFi', 'TV', 'AC'] },
  { id: 'R102', number: '102', type: 'Standard King', status: RoomStatus.Occupied, pricePerNight: 150, amenities: ['WiFi', 'TV'] },
  { id: 'R103', number: '103', type: 'Suite', status: RoomStatus.Cleaning, pricePerNight: 350, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar'] },
  { id: 'R201', number: '201', type: 'Deluxe Queen', status: RoomStatus.Available, pricePerNight: 200, amenities: ['WiFi', 'TV', 'AC'] },
  { id: 'R202', number: '202', type: 'Standard King', status: RoomStatus.OutOfOrder, pricePerNight: 150, amenities: ['WiFi', 'TV'] },
];

const getStatusColor = (status: RoomStatus): string => {
  switch (status) {
    case RoomStatus.Available: return 'bg-emerald-100 text-emerald-700';
    case RoomStatus.Occupied: return 'bg-rose-100 text-rose-700';
    case RoomStatus.Cleaning: return 'bg-amber-100 text-amber-700';
    case RoomStatus.OutOfOrder: return 'bg-slate-200 text-slate-600';
    default: return 'bg-slate-100 text-slate-500';
  }
};

const RoomsPage: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [filterStatus, setFilterStatus] = useState<RoomStatus | 'All'>('All');

  const handleStatusChange = (roomId: string, newStatus: RoomStatus) => {
    setRooms(rooms.map(room => room.id === roomId ? { ...room, status: newStatus } : room));
  };

  const filteredRooms = rooms.filter(room => filterStatus === 'All' || room.status === filterStatus);

  return (
    <div>
      <PageTitle title="Room Management" subtitle="View and update room statuses." />

      <div className="mb-4">
        <label htmlFor="statusFilter" className="mr-2 text-sm font-medium text-slate-700">Filter by status:</label>
        <select 
          id="statusFilter"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as RoomStatus | 'All')}
          className="px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          <option value="All">All</option>
          {Object.values(RoomStatus).map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <table className="min-w-full leading-normal">
          <thead className="bg-slate-200">
            <tr>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Room No.</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Type</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Price/Night</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRooms.map((room) => (
              <tr key={room.id} className="hover:bg-slate-50">
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{room.number}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{room.type}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(room.status)}`}>
                    {room.status}
                  </span>
                </td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">${room.pricePerNight.toFixed(2)}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">
                  <select
                    value={room.status}
                    onChange={(e) => handleStatusChange(room.id, e.target.value as RoomStatus)}
                    className="p-1 border border-slate-300 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {Object.values(RoomStatus).map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
            {filteredRooms.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-4 text-slate-500">No rooms match the filter.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RoomsPage;
