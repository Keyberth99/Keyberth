
import React from 'react';
import DashboardCard from '../components/DashboardCard';
import PageTitle from '../components/PageTitle';
import { KeyIcon, CalendarDaysIcon, SparklesIcon, BuildingStorefrontIcon } from '../constants'; // Using specific icons from constants

const DashboardPage: React.FC = () => {
  // Mock data for dashboard
  const stats = [
    { title: 'Active Reservations', value: 78, icon: <CalendarDaysIcon /> , colorClass: 'bg-sky-500' },
    { title: 'Available Rooms', value: 32, icon: <KeyIcon />, colorClass: 'bg-emerald-500' },
    { title: 'Pending Cleanings', value: 5, icon: <SparklesIcon />, colorClass: 'bg-amber-500' },
    { title: 'Today\'s Events', value: 2, icon: <BuildingStorefrontIcon />, colorClass: 'bg-purple-500' },
  ];

  return (
    <div>
      <PageTitle title="Dashboard" subtitle="Overview of your hotel's activities." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(stat => (
          <DashboardCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            colorClass={stat.colorClass}
          />
        ))}
      </div>
      <div className="mt-8 bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-semibold text-slate-700 mb-4">Recent Activity</h3>
        {/* Placeholder for recent activity feed */}
        <ul className="space-y-3">
          <li className="text-slate-600 text-sm">New reservation for John Doe (Room 201).</li>
          <li className="text-slate-600 text-sm">Room 105 marked as cleaned.</li>
          <li className="text-slate-600 text-sm">"Summer Gala" event updated.</li>
          <li className="text-slate-600 text-sm">Inventory low for "Shampoo Bottles".</li>
        </ul>
      </div>
    </div>
  );
};

export default DashboardPage;
