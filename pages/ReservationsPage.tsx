
import React, { useState, useCallback } from 'react';
import PageTitle from '../components/PageTitle';
import Modal from '../components/Modal';
import { Reservation } from '../types';

const initialReservations: Reservation[] = [
  { id: '1', guestName: 'Alice Wonderland', checkInDate: '2024-08-01', checkOutDate: '2024-08-05', roomNumber: '101', roomType: 'Deluxe Queen', numberOfGuests: 2, totalAmount: 800 },
  { id: '2', guestName: 'Bob The Builder', checkInDate: '2024-08-03', checkOutDate: '2024-08-07', roomNumber: '205', roomType: 'Standard King', numberOfGuests: 1, totalAmount: 600 },
  { id: '3', guestName: 'Charlie Brown', checkInDate: '2024-08-10', checkOutDate: '2024-08-12', roomNumber: '302', roomType: 'Suite', numberOfGuests: 3, totalAmount: 1200 },
];

const ReservationsPage: React.FC = () => {
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentReservation, setCurrentReservation] = useState<Partial<Reservation>>({});
  const [searchTerm, setSearchTerm] = useState('');

  const handleOpenModal = (reservation?: Reservation) => {
    setCurrentReservation(reservation || { numberOfGuests: 1 });
    setIsModalOpen(true);
  };

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setCurrentReservation({});
  }, []);

  const handleSaveReservation = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (currentReservation.id) {
      setReservations(reservations.map(r => r.id === currentReservation.id ? currentReservation as Reservation : r));
    } else {
      setReservations([...reservations, { ...currentReservation, id: Date.now().toString() } as Reservation]);
    }
    handleCloseModal();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCurrentReservation(prev => ({ ...prev, [name]: name === 'numberOfGuests' || name === 'totalAmount' ? Number(value) : value }));
  };
  
  const filteredReservations = reservations.filter(reservation => 
    reservation.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reservation.roomNumber.includes(searchTerm)
  );

  return (
    <div>
      <PageTitle title="Reservations Management" subtitle="View, add, and manage guest reservations." />
      <div className="mb-4 flex justify-between items-center">
        <input 
          type="text"
          placeholder="Search by guest name or room..."
          className="px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          onClick={() => handleOpenModal()}
          className="bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-md shadow-md hover:shadow-lg transition-all"
        >
          Add New Reservation
        </button>
      </div>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <table className="min-w-full leading-normal">
          <thead className="bg-slate-200">
            <tr>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Guest Name</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Room</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Check-in</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Check-out</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredReservations.map((reservation) => (
              <tr key={reservation.id} className="hover:bg-slate-50">
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{reservation.guestName}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{reservation.roomNumber} ({reservation.roomType})</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{reservation.checkInDate}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{reservation.checkOutDate}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">
                  <button onClick={() => handleOpenModal(reservation)} className="text-primary hover:text-primary-dark mr-2">Edit</button>
                  {/* <button onClick={() => handleDelete(reservation.id)} className="text-red-500 hover:text-red-700">Delete</button> */}
                </td>
              </tr>
            ))}
             {filteredReservations.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-4 text-slate-500">No reservations found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={currentReservation.id ? "Edit Reservation" : "Add New Reservation"}>
        <form onSubmit={handleSaveReservation} className="space-y-4">
          <div>
            <label htmlFor="guestName" className="block text-sm font-medium text-slate-700">Guest Name</label>
            <input type="text" name="guestName" id="guestName" value={currentReservation.guestName || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="checkInDate" className="block text-sm font-medium text-slate-700">Check-in Date</label>
              <input type="date" name="checkInDate" id="checkInDate" value={currentReservation.checkInDate || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
            <div>
              <label htmlFor="checkOutDate" className="block text-sm font-medium text-slate-700">Check-out Date</label>
              <input type="date" name="checkOutDate" id="checkOutDate" value={currentReservation.checkOutDate || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="roomNumber" className="block text-sm font-medium text-slate-700">Room Number</label>
              <input type="text" name="roomNumber" id="roomNumber" value={currentReservation.roomNumber || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
            <div>
              <label htmlFor="roomType" className="block text-sm font-medium text-slate-700">Room Type</label>
              <select name="roomType" id="roomType" value={currentReservation.roomType || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
                <option value="">Select Type</option>
                <option value="Standard King">Standard King</option>
                <option value="Deluxe Queen">Deluxe Queen</option>
                <option value="Suite">Suite</option>
                <option value="Family Room">Family Room</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label htmlFor="numberOfGuests" className="block text-sm font-medium text-slate-700">Number of Guests</label>
                <input type="number" name="numberOfGuests" id="numberOfGuests" min="1" value={currentReservation.numberOfGuests || 1} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
            <div>
                <label htmlFor="totalAmount" className="block text-sm font-medium text-slate-700">Total Amount ($)</label>
                <input type="number" name="totalAmount" id="totalAmount" min="0" step="0.01" value={currentReservation.totalAmount || 0} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={handleCloseModal} className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md border border-slate-300 transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-md shadow-sm transition-colors">Save Reservation</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ReservationsPage;
