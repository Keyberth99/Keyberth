
import React from 'react';
// Import hooks or context if needed for dynamic data
// For now, it's a static header

const Header: React.FC = () => {
  // Placeholder for user name or other dynamic content
  const userName = "Admin User";

  return (
    <header className="h-16 bg-white shadow-md flex items-center justify-between px-6">
      <div>
        {/* Placeholder for breadcrumbs or page title if needed */}
        <h2 className="text-xl font-semibold text-slate-700">Hotel Management System</h2>
      </div>
      <div className="flex items-center space-x-4">
        <span className="text-slate-600">Welcome, {userName}</span>
        {/* Placeholder for notifications or user menu */}
        <button className="p-2 rounded-full hover:bg-slate-200">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-slate-500">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
