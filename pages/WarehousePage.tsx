
import React, { useState } from 'react';
import PageTitle from '../components/PageTitle';
import { InventoryItem } from '../types';

const initialInventory: InventoryItem[] = [
  { id: 'I1', name: 'Shampoo Bottles (Small)', quantity: 250, unit: 'bottles', category: 'Amenities', lastRestocked: '2024-07-20' },
  { id: 'I2', name: 'Bath Towels', quantity: 500, unit: 'pieces', category: 'Linens', lastRestocked: '2024-07-15' },
  { id: 'I3', name: 'Coffee Pods', quantity: 1000, unit: 'pods', category: 'F&B Supplies', lastRestocked: '2024-07-25' },
];

const WarehousePage: React.FC = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  // Further state and handlers for adding/editing items

  return (
    <div>
      <PageTitle title="Warehouse Management" subtitle="Track and manage hotel inventory." />
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <table className="min-w-full leading-normal">
          <thead className="bg-slate-200">
            <tr>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Item Name</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Quantity</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Unit</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Category</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Last Restocked</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50">
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{item.name}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{item.quantity}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{item.unit}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{item.category}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{item.lastRestocked}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 text-center">
        <p className="text-slate-500">Full inventory management features (add, edit, delete items) coming soon.</p>
      </div>
    </div>
  );
};

export default WarehousePage;
