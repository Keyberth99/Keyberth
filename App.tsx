
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardPage from './pages/DashboardPage';
import ReservationsPage from './pages/ReservationsPage';
import RoomsPage from './pages/RoomsPage';
import CleaningPage from './pages/CleaningPage';
import RestaurantPage from './pages/RestaurantPage';
import EventsPage from './pages/EventsPage';
import WarehousePage from './pages/WarehousePage';
import AccountingPage from './pages/AccountingPage';
import GeminiAssistantPage from './pages/GeminiAssistantPage';
import SettingsPage from './pages/SettingsPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex h-screen bg-slate-100">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-100 p-6">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/reservations" element={<ReservationsPage />} />
              <Route path="/rooms" element={<RoomsPage />} />
              <Route path="/cleaning" element={<CleaningPage />} />
              <Route path="/restaurant" element={<RestaurantPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/warehouse" element={<WarehousePage />} />
              <Route path="/accounting" element={<AccountingPage />} />
              <Route path="/assistant" element={<GeminiAssistantPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;
