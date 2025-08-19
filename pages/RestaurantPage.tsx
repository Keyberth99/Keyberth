
import React, { useState } from 'react';
import PageTitle from '../components/PageTitle';
import { MenuItem } from '../types';

const initialMenuItems: MenuItem[] = [
  { id: 'M1', name: 'Club Sandwich', description: 'Classic triple-decker sandwich with chicken, bacon, lettuce, and tomato.', price: 15.50, category: 'Lunch' },
  { id: 'M2', name: 'Caesar Salad', description: 'Crisp romaine lettuce, parmesan cheese, croutons, and Caesar dressing.', price: 12.00, category: 'Appetizer' },
  { id: 'M3', name: 'Steak Frites', description: 'Grilled sirloin steak served with a side of french fries.', price: 28.00, category: 'Dinner' },
];

const RestaurantPage: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenuItems);
  // Add more state for orders, tables, etc. as needed

  return (
    <div>
      <PageTitle title="Restaurant Management" subtitle="Manage your hotel's restaurant menu and orders." />
      
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-700 mb-3">Menu Items</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-semibold text-primary">{item.name}</h3>
              <p className="text-sm text-slate-600 mt-1">{item.description}</p>
              <div className="flex justify-between items-center mt-3">
                <span className="text-slate-500 text-sm">{item.category}</span>
                <span className="text-lg font-bold text-slate-700">${item.price.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Placeholder for order management or table layout */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-slate-700 mb-3">Order Management (Coming Soon)</h2>
        <p className="text-slate-500">Functionality for managing orders and table reservations will be available here.</p>
      </div>
    </div>
  );
};

export default RestaurantPage;
