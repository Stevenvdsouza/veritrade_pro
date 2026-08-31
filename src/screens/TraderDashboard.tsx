import React, { useState } from 'react';
import { ScreenId, Instrument } from '../types';
import { DashboardSidebar } from '../components/Navigation';

interface TraderDashboardProps {
  instruments: Instrument[];
  onNavigate: (screen: ScreenId) => void;
  onSelectInstrument?: (inst: Instrument) => void;
}

export const TraderDashboard: React.FC<TraderDashboardProps> = ({
  instruments,
  onNavigate,
  onSelectInstrument,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredInstruments = instruments.filter((inst) => {
    const matchesSearch =
      inst.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inst.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inst.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inst.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: Instrument['status']) => {
    switch (status) {
      case 'Verified':
        return (
          <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
            Verified
          </span>
        );
      case 'Pending':
        return (
          <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
            Pending
          </span>
        );
      case 'In Progress':
        return (
          <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            In Progress
          </span>
        );
      case 'Expired':
        return (
          <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
            Expired
          </span>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <DashboardSidebar role="trader" activeTab="dashboard" onNavigate={onNavigate} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 pb-16">
        {/* Top bar header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sm:px-8">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Welcome, Ramesh Kumar
            </h1>
            <p className="text-xs text-slate-500">
              Global Traders Inc. • Establishment ID: TRD-DEL-89201
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => onNavigate('track-application')}
              className="px-3.5 py-2 border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]">timeline</span>
              <span>Track Application</span>
            </button>
            <button
              onClick={() => onNavigate('register-instrument')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-md shadow-sm transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              <span>+ New Application</span>
            </button>
          </div>
        </header>

        <div className="p-6 sm:p-8 space-y-6 max-w-7xl">
          {/* Bento Metric Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Total Instruments */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="text-slate-500 text-xs font-bold uppercase mb-2">Total Instruments</div>
              <div className="text-3xl font-bold text-slate-900">142</div>
              <div className="text-slate-400 text-xs mt-1">registered units</div>
            </div>

            {/* Active Certificates */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="text-slate-500 text-xs font-bold uppercase mb-2">Active Certificates</div>
              <div className="text-3xl font-bold text-emerald-600">128</div>
              <div className="text-emerald-600 text-xs mt-1 font-medium flex items-center gap-0.5">
                <span className="material-symbols-outlined text-[14px]">trending_up</span>
                <span>+5 this month</span>
              </div>
            </div>

            {/* Expiring Soon Alert */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="text-slate-500 text-xs font-bold uppercase mb-2">Expiring Soon</div>
              <div className="text-3xl font-bold text-amber-600">12</div>
              <div className="text-amber-600 text-xs mt-1 font-medium">Within 30 days</div>
            </div>

            {/* Pending Applications */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="text-slate-500 text-xs font-bold uppercase mb-2">Pending Applications</div>
              <div className="text-3xl font-bold text-blue-600">3</div>
              <div className="text-blue-600 text-xs mt-1 font-medium">In review stage</div>
            </div>
          </div>

          {/* Quick Notice Banner */}
          <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 text-blue-700 rounded-lg shrink-0">
                <span className="material-symbols-outlined text-[20px]">notifications_active</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-blue-900">
                  Annual Reverification Notice: Electronic Platform Scale #PS-8820
                </p>
                <p className="text-xs text-blue-700">
                  Re-calibration is due on November 15, 2024. Submit reverification application early to avoid statutory penalties.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('register-instrument')}
              className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-md transition-colors shrink-0 shadow-xs"
            >
              Apply Now
            </button>
          </div>

          {/* Registered Instruments Table Card */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Registered Instruments</h2>
                <p className="text-xs text-slate-500">Manage verified scales, pumps, and metrology meters</p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
                    search
                  </span>
                  <input
                    type="text"
                    placeholder="Search by name, serial no..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 w-48 sm:w-56"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="py-1.5 px-3 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="all">All Statuses</option>
                  <option value="verified">Verified</option>
                  <option value="in progress">In Progress</option>
                  <option value="pending">Pending</option>
                  <option value="expired">Expired</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                    <th className="px-6 py-3">Instrument Name</th>
                    <th className="px-6 py-3">Type / Class</th>
                    <th className="px-6 py-3">Serial Number</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Expiry Date</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredInstruments.map((inst) => (
                    <tr key={inst.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900">{inst.name}</div>
                        <div className="text-xs text-slate-500">{inst.model}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        <span className="px-2 py-0.5 bg-slate-100 rounded text-xs font-mono text-slate-700">
                          {inst.type}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-xs text-slate-600 font-medium">{inst.serialNumber}</span>
                      </td>
                      <td className="px-6 py-4">{getStatusBadge(inst.status)}</td>
                      <td className="px-6 py-4 text-xs text-slate-600 font-medium">{inst.expiryDate}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          {inst.status === 'Verified' ? (
                            <button
                              onClick={() => {
                                if (onSelectInstrument) onSelectInstrument(inst);
                                onNavigate('digital-certificate');
                              }}
                              className="px-2.5 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-50 rounded transition-colors flex items-center gap-1"
                            >
                              <span className="material-symbols-outlined text-[16px]">visibility</span>
                              Certificate
                            </button>
                          ) : inst.status === 'In Progress' || inst.status === 'Pending' ? (
                            <button
                              onClick={() => onNavigate('track-application')}
                              className="px-2.5 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-50 rounded transition-colors flex items-center gap-1"
                            >
                              <span className="material-symbols-outlined text-[16px]">timeline</span>
                              Track
                            </button>
                          ) : (
                            <button
                              onClick={() => onNavigate('register-instrument')}
                              className="px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded transition-colors flex items-center gap-1"
                            >
                              <span className="material-symbols-outlined text-[16px]">refresh</span>
                              Renew
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
              <span>Showing {filteredInstruments.length} of {instruments.length} registered instruments</span>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50">
                  Previous
                </button>
                <button className="px-3 py-1 rounded-md bg-blue-600 text-white font-medium">1</button>
                <button className="px-3 py-1 rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50">2</button>
                <button className="px-3 py-1 rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
