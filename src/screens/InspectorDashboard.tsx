import React, { useState } from 'react';
import { ScreenId } from '../types';
import { assignedInspectorTasks } from '../mockData';
import { DashboardSidebar } from '../components/Navigation';

interface InspectorDashboardProps {
  onNavigate: (screen: ScreenId) => void;
  onSelectTask?: (taskId: string) => void;
}

export const InspectorDashboard: React.FC<InspectorDashboardProps> = ({
  onNavigate,
  onSelectTask,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredTasks = assignedInspectorTasks.filter((task) => {
    const matchesSearch =
      task.traderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.businessAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.instrumentType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || task.instrumentType.toLowerCase().includes(filterType.toLowerCase());
    return matchesSearch && matchesType;
  });

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Inspector Sidebar */}
      <DashboardSidebar role="inspector" activeTab="dashboard" onNavigate={onNavigate} />

      {/* Main Inspector Dashboard Canvas */}
      <main className="flex-1 flex flex-col min-w-0 pb-16">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold text-slate-900">
                Inspector Dashboard
              </h1>
              <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
                Zone II
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Jurisdiction: South District, Delhi • Enforcement Officer #492
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => onNavigate('digital-certificate')}
              className="px-3.5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]">verified</span>
              <span>Issued Certificates</span>
            </button>
            <button
              onClick={() => onNavigate('admin-portal')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-md shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]">analytics</span>
              <span>Department Overview</span>
            </button>
          </div>
        </header>

        <div className="p-6 sm:p-8 space-y-6 max-w-7xl">
          {/* Bento Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Pending Verifications */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">Pending Verifications</span>
                <span className="p-2 rounded-lg bg-blue-50 text-blue-600">
                  <span className="material-symbols-outlined text-[20px]">assignment_late</span>
                </span>
              </div>
              <div className="mt-3 flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold text-slate-900">42</span>
                <span className="text-xs text-slate-500">+5 from yesterday</span>
              </div>
            </div>

            {/* Completed This Month */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">Completed This Month</span>
                <span className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                  <span className="material-symbols-outlined text-[20px]">task_alt</span>
                </span>
              </div>
              <div className="mt-3 flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold text-slate-900">128</span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  On track (94%)
                </span>
              </div>
            </div>

            {/* Overdue Reverifications */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">Overdue Reverifications</span>
                <span className="p-2 rounded-lg bg-rose-50 text-rose-600">
                  <span className="material-symbols-outlined text-[20px]">warning</span>
                </span>
              </div>
              <div className="mt-3 flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold text-slate-900">15</span>
                <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md">
                  Requires immediate action
                </span>
              </div>
            </div>
          </div>

          {/* Assigned Applications Section */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Assigned Applications</h2>
                <p className="text-xs text-slate-500">Pending field verifications in South District</p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
                    search
                  </span>
                  <input
                    type="text"
                    placeholder="Search trader or address..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 w-56 bg-white"
                  />
                </div>

                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="py-2 px-3 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Types</option>
                  <option value="scale">Weighing Scales</option>
                  <option value="dispenser">Fuel Dispensers</option>
                  <option value="length">Length Measures</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200 tracking-wider">
                  <tr>
                    <th className="py-3.5 px-6">Trader / Establishment</th>
                    <th className="py-3.5 px-4">Instrument Type</th>
                    <th className="py-3.5 px-4">Business Address</th>
                    <th className="py-3.5 px-4">Capacity / S/N</th>
                    <th className="py-3.5 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-900">
                  {filteredTasks.map((task) => (
                    <tr key={task.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-bold text-sm text-slate-900">{task.traderName}</div>
                        <div className="text-[11px] text-slate-500 font-mono">{task.id} • {task.appId}</div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                          <span className="material-symbols-outlined text-[16px]">{task.typeIcon}</span>
                          {task.instrumentType}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-slate-600 max-w-xs truncate">
                        {task.businessAddress}
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-slate-900">{task.capacity}</div>
                        <div className="font-mono text-[11px] text-slate-500">{task.serialNumber}</div>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => {
                            if (onSelectTask) onSelectTask(task.id);
                            onNavigate('verify-instrument');
                          }}
                          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-md shadow-xs transition-colors inline-flex items-center gap-1.5"
                        >
                          <span className="material-symbols-outlined text-[16px]">fact_check</span>
                          <span>Open Verification</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs text-slate-500">
              <span>Showing {filteredTasks.length} pending verification requests</span>
              <div className="flex items-center space-x-1 font-medium">
                <button className="px-3 py-1.5 rounded-md border border-slate-200 bg-white text-slate-700 disabled:opacity-50 hover:bg-slate-50">
                  Previous
                </button>
                <button className="px-3 py-1.5 rounded-md bg-blue-600 text-white">1</button>
                <button className="px-3 py-1.5 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50">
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
