
import React from 'react';

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  colorClass?: string; // e.g., 'bg-blue-500'
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, icon, colorClass = 'bg-primary' }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 flex items-center space-x-4 transition-all hover:shadow-xl">
      <div className={`p-3 rounded-full ${colorClass}`}>
        {React.cloneElement(icon as React.ReactElement, { className: "w-6 h-6 text-white" })}
      </div>
      <div>
        <p className="text-sm text-slate-500">{title}</p>
        <p className="text-2xl font-semibold text-slate-800">{value}</p>
      </div>
    </div>
  );
};

export default DashboardCard;
