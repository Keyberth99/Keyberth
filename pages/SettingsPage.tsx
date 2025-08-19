
import React from 'react';
import PageTitle from '../components/PageTitle';

const SettingsPage: React.FC = () => {
  return (
    <div>
      <PageTitle title="Settings" subtitle="Manage your application preferences and configurations." />
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-slate-700 mb-4">Application Settings</h2>
        <p className="text-slate-500">
          This section will allow you to customize various aspects of Hotelero Pro, such as:
        </p>
        <ul className="list-disc list-inside text-slate-500 mt-2 space-y-1">
          <li>User management and roles</li>
          <li>Hotel information and branding</li>
          <li>Notification preferences</li>
          <li>Integration settings (e.g., payment gateways)</li>
          <li>Data backup and export options</li>
        </ul>
        <p className="text-slate-500 mt-4">
          Currently, these settings are under development. Check back soon for updates!
        </p>
      </div>
    </div>
  );
};

export default SettingsPage;
