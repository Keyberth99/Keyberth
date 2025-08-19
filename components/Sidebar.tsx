
import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../constants'; // Explicit import
import type { NavItem } from '../types'; // Explicit import

const Sidebar: React.FC = () => {
  return (
    <div className="w-64 bg-slate-800 text-slate-100 flex flex-col">
      <div className="h-16 flex items-center justify-center border-b border-slate-700">
        <h1 className="text-2xl font-bold text-primary-light">Hotelero Pro</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {NAV_ITEMS.map((item: NavItem) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 p-2 rounded-md hover:bg-slate-700 transition-colors ${
                isActive ? 'bg-primary text-white shadow-lg' : 'text-slate-300 hover:text-white'
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-700">
        <p className="text-xs text-slate-500 text-center">&copy; 2024 Hotelero Pro</p>
      </div>
    </div>
  );
};

export default Sidebar;
