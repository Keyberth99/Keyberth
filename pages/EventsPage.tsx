
import React, { useState, useCallback } from 'react';
import PageTitle from '../components/PageTitle';
import Modal from '../components/Modal';
import { Event } from '../types';

const initialEvents: Event[] = [
  { id: 'E1', name: 'Summer Jazz Night', date: '2024-08-15', time: '19:00', location: 'Hotel Lounge', description: 'Live jazz music performance.' },
  { id: 'E2', name: 'Tech Conference Mixer', date: '2024-09-05', time: '18:00', location: 'Grand Ballroom', description: 'Networking event for conference attendees.' },
];

const EventsPage: React.FC = () => {
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<Partial<Event>>({});

  const handleOpenModal = (event?: Event) => {
    setCurrentEvent(event || {});
    setIsModalOpen(true);
  };

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setCurrentEvent({});
  }, []);

  const handleSaveEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (currentEvent.id) {
      setEvents(events.map(ev => ev.id === currentEvent.id ? currentEvent as Event : ev));
    } else {
      setEvents([...events, { ...currentEvent, id: Date.now().toString() } as Event]);
    }
    handleCloseModal();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCurrentEvent(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <PageTitle title="Event Management" subtitle="Organize and manage hotel events." />
      <div className="mb-4 flex justify-end">
        <button
          onClick={() => handleOpenModal()}
          className="bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-md shadow-md hover:shadow-lg transition-all"
        >
          Add New Event
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div key={event.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-semibold text-primary mb-2">{event.name}</h3>
            <p className="text-sm text-slate-600"><span className="font-medium">Date:</span> {event.date} at {event.time}</p>
            <p className="text-sm text-slate-600"><span className="font-medium">Location:</span> {event.location}</p>
            <p className="text-sm text-slate-500 mt-2">{event.description}</p>
            <div className="mt-4 text-right">
              <button onClick={() => handleOpenModal(event)} className="text-sm text-primary hover:text-primary-dark">Edit</button>
            </div>
          </div>
        ))}
      </div>
       {events.length === 0 && (
          <div className="text-center py-10 text-slate-500 bg-white shadow-md rounded-lg">
            No events scheduled. Click "Add New Event" to create one.
          </div>
        )}

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={currentEvent.id ? 'Edit Event' : 'Add New Event'}>
        <form onSubmit={handleSaveEvent} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700">Event Name</label>
            <input type="text" name="name" id="name" value={currentEvent.name || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-slate-700">Date</label>
              <input type="date" name="date" id="date" value={currentEvent.date || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
            <div>
              <label htmlFor="time" className="block text-sm font-medium text-slate-700">Time</label>
              <input type="time" name="time" id="time" value={currentEvent.time || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
          </div>
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-slate-700">Location</label>
            <input type="text" name="location" id="location" value={currentEvent.location || ''} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-700">Description</label>
            <textarea name="description" id="description" rows={3} value={currentEvent.description || ''} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={handleCloseModal} className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md border border-slate-300 transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-md shadow-sm transition-colors">Save Event</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default EventsPage;
