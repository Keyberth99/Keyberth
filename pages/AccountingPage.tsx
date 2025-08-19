
import React, { useState } from 'react';
import PageTitle from '../components/PageTitle';
import { Transaction } from '../types';

const initialTransactions: Transaction[] = [
  { id: 'T1', date: '2024-07-28', description: 'Room 101 - Guest Payment', amount: 200.00, type: 'Income', category: 'Room Revenue' },
  { id: 'T2', date: '2024-07-28', description: 'Restaurant - Dinner Service', amount: 85.50, type: 'Income', category: 'F&B Revenue' },
  { id: 'T3', date: '2024-07-27', description: 'Linen Supply Invoice', amount: -150.00, type: 'Expense', category: 'Operational Costs' },
  { id: 'T4', date: '2024-07-26', description: 'Utility Bill - Electricity', amount: -320.75, type: 'Expense', category: 'Utilities' },
];

const AccountingPage: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);

  const totalIncome = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'Expense').reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const netProfit = totalIncome - totalExpenses;

  return (
    <div>
      <PageTitle title="Accounting Overview" subtitle="Track income, expenses, and financial performance." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-emerald-500 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Total Income</h3>
          <p className="text-3xl font-bold">${totalIncome.toFixed(2)}</p>
        </div>
        <div className="bg-rose-500 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Total Expenses</h3>
          <p className="text-3xl font-bold">${totalExpenses.toFixed(2)}</p>
        </div>
        <div className={`${netProfit >= 0 ? 'bg-sky-500' : 'bg-amber-500'} text-white p-6 rounded-lg shadow-md`}>
          <h3 className="text-lg font-semibold">Net Profit</h3>
          <p className="text-3xl font-bold">${netProfit.toFixed(2)}</p>
        </div>
      </div>
      
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <h3 className="text-xl font-semibold text-slate-700 p-4 border-b">Recent Transactions</h3>
        <table className="min-w-full leading-normal">
          <thead className="bg-slate-200">
            <tr>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Date</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Description</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Category</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Type</th>
              <th className="px-5 py-3 border-b-2 border-slate-300 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-slate-50">
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{transaction.date}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{transaction.description}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">{transaction.category}</td>
                <td className="px-5 py-4 border-b border-slate-200 text-sm">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${transaction.type === 'Income' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                    {transaction.type}
                  </span>
                </td>
                <td className={`px-5 py-4 border-b border-slate-200 text-sm text-right font-medium ${transaction.type === 'Income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {transaction.type === 'Income' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 text-center">
        <p className="text-slate-500">More detailed accounting features and reporting coming soon.</p>
      </div>
    </div>
  );
};

export default AccountingPage;
