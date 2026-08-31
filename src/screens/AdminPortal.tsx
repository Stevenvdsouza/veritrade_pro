import React, { useState } from 'react';
import { ScreenId } from '../types';
import { inspectorsList } from '../mockData';
import { DashboardSidebar } from '../components/Navigation';

interface AdminPortalProps {
  onNavigate: (screen: ScreenId) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [timeframe, setTimeframe] = useState<'week' | 'month'>('week');
  const [showExportToast, setShowExportToast] = useState(false);

  const filteredInspectors = inspectorsList.filter(
    (insp) =>
      insp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      insp.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
      insp.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExport = () => {
    setShowExportToast(true);
    setTimeout(() => setShowExportToast(false), 2500);
  };

  const chartData =
    timeframe === 'week'
      ? [
          { label: 'Week 1', value: 450, heightPercent: 52 },
          { label: 'Week 2', value: 600, heightPercent: 70 },
          { label: 'Week 3', value: 850, heightPercent: 100 },
          { label: 'Week 4', value: 300, heightPercent: 35 },
        ]
      : [
          { label: 'Jul', value: 2100, heightPercent: 65 },
          { label: 'Aug', value: 2800, heightPercent: 86 },
          { label: 'Sep', value: 3250, heightPercent: 100 },
          { label: 'Oct', value: 1850, heightPercent: 57 },
        ];

  const districtCompliance = [
    { name: 'North District', percent: 94, status: 'High', color: '#16a34a' },
    { name: 'South District', percent: 88, status: 'Good', color: '#2563eb' },
    { name: 'East District', percent: 82, status: 'Moderate', color: '#0284c7' },
    { name: 'Central District', percent: 78, status: 'Moderate', color: '#64748b' },
    { name: 'West District', percent: 65, status: 'Attention', color: '#e11d48' },
  ];

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Admin Sidebar */}
      <DashboardSidebar role="admin" activeTab="dashboard" onNavigate={onNavigate} />

      {/* Main Admin Canvas */}
      <main className="flex-1 flex flex-col min-w-0 pb-16">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold text-slate-900">
                Departmental Overview
              </h1>
              <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
                Central Admin
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Admin Dashboard • Today, Oct 24 • Legal Metrology Directorate
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleExport}
              className="px-3.5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]">file_download</span>
              <span>Export Report</span>
            </button>
            <button
              onClick={() => onNavigate('inspector-dashboard')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-md shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]">badge</span>
              <span>Inspector View</span>
            </button>
          </div>
        </header>

        {showExportToast && (
          <div className="mx-6 sm:mx-8 mt-4 p-3.5 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-semibold flex items-center justify-between border border-emerald-200 animate-fade-in">
            <span className="flex items-center space-x-2">
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              <span>Department compliance & verification report exported successfully as CSV/PDF.</span>
            </span>
            <button onClick={() => setShowExportToast(false)} className="text-emerald-700 hover:underline">
              Dismiss
            </button>
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-6 max-w-7xl">
          {/* Top 4 Bento Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Total Verifications */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">Total Verifications</span>
                <span className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                  <span className="material-symbols-outlined text-[20px]">task_alt</span>
                </span>
              </div>
              <div className="mt-3 flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold text-slate-900">12,450</span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  +8% vs last mo
                </span>
              </div>
            </div>

            {/* Pending Workload */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">Pending Workload</span>
                <span className="p-2 rounded-lg bg-blue-50 text-blue-600">
                  <span className="material-symbols-outlined text-[20px]">hourglass_bottom</span>
                </span>
              </div>
              <div className="mt-3 flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold text-blue-600">842</span>
                <span className="text-xs text-slate-500">Avg. 3 days turnaround</span>
              </div>
            </div>

            {/* Active Inspectors */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">Active Inspectors</span>
                <span className="p-2 rounded-lg bg-slate-100 text-slate-700">
                  <span className="material-symbols-outlined text-[20px]">group</span>
                </span>
              </div>
              <div className="mt-3 flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold text-slate-900">145</span>
                <span className="text-xs text-slate-500">Across 12 districts</span>
              </div>
            </div>

            {/* Overdue Items Alert */}
            <div className="bg-rose-600 text-white p-6 rounded-xl shadow-xs flex flex-col justify-between cursor-pointer hover:bg-rose-700 transition-colors" onClick={() => onNavigate('inspector-dashboard')}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white/90">Overdue Items</span>
                <span className="p-1.5 rounded-lg bg-white/20 text-white">
                  <span className="material-symbols-outlined text-[18px]">warning</span>
                </span>
              </div>
              <div className="mt-2">
                <div className="text-3xl font-extrabold">12</div>
                <div className="text-xs text-white/90 flex items-center gap-1 mt-1 font-medium">
                  <span>View detailed report</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </div>
              </div>
            </div>
          </div>

          {/* Analytics & Compliance Section (2 Columns) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Verifications Completed Chart (7 Cols) */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Verifications Completed</h2>
                    <p className="text-xs text-slate-500">Volume throughput across active regional squads</p>
                  </div>

                  <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
                    <button
                      onClick={() => setTimeframe('week')}
                      className={`px-3 py-1 rounded-md font-semibold transition-all ${
                        timeframe === 'week' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Week
                    </button>
                    <button
                      onClick={() => setTimeframe('month')}
                      className={`px-3 py-1 rounded-md font-semibold transition-all ${
                        timeframe === 'month' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Month
                    </button>
                  </div>
                </div>

                {/* Custom Bar Chart Canvas */}
                <div className="h-48 pt-6 flex items-end justify-around gap-4 border-b border-slate-100 pb-2">
                  {chartData.map((item, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
                      <div className="text-[11px] font-bold text-blue-600 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {item.value}
                      </div>
                      <div
                        className="w-full max-w-[48px] bg-blue-500 group-hover:bg-blue-600 rounded-t-lg transition-all"
                        style={{ height: `${item.heightPercent}%` }}
                      ></div>
                      <span className="text-xs font-semibold text-slate-500 mt-2">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                <span>Total for selected period: <strong className="text-slate-900">2,200 verifications</strong></span>
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">trending_up</span>
                  Target 90% Achieved
                </span>
              </div>
            </div>

            {/* Right: Compliance by District (5 Cols) */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">Compliance by District</h2>
                    <p className="text-xs text-slate-500">Regional reverification completion rates</p>
                  </div>
                  <span className="p-2 rounded-lg bg-blue-50 text-blue-600">
                    <span className="material-symbols-outlined text-[20px]">leaderboard</span>
                  </span>
                </div>

                <div className="space-y-3.5">
                  {districtCompliance.map((dist, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-800">{dist.name}</span>
                        <span className="font-bold font-mono" style={{ color: dist.color }}>
                          {dist.percent}%
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${dist.percent}%`,
                            backgroundColor: dist.color,
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Overall State Compliance: <strong className="text-emerald-700">83.4%</strong></span>
                <span className="font-semibold text-blue-600 cursor-pointer hover:underline">
                  Zone Drilldown →
                </span>
              </div>
            </div>
          </div>

          {/* Active Inspectors Workload Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Active Inspectors Workload</h2>
                <p className="text-xs text-slate-500">Real-time officer deployment and task distribution</p>
              </div>

              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
                  search
                </span>
                <input
                  type="text"
                  placeholder="Search inspector, district..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 w-60 bg-white"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200 tracking-wider">
                  <tr>
                    <th className="py-3.5 px-6">Inspector Name</th>
                    <th className="py-3.5 px-4">District</th>
                    <th className="py-3.5 px-4">Verifications (YTD)</th>
                    <th className="py-3.5 px-4">Pending Workload</th>
                    <th className="py-3.5 px-4">Duty Status</th>
                    <th className="py-3.5 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-900">
                  {filteredInspectors.map((insp) => (
                    <tr key={insp.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
                            {insp.initials}
                          </div>
                          <div>
                            <div className="font-bold text-sm text-slate-900">{insp.name}</div>
                            <div className="text-[11px] text-slate-500 font-mono">{insp.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-semibold text-slate-600">
                        {insp.district}
                      </td>
                      <td className="py-4 px-4 font-mono font-bold text-slate-900">
                        {insp.verificationsYTD.toLocaleString()}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            insp.workloadLevel === 'High'
                              ? 'bg-rose-50 text-rose-700 border border-rose-200'
                              : insp.workloadLevel === 'Normal'
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}
                        >
                          {insp.pendingWorkload} tasks ({insp.workloadLevel})
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                            insp.status === 'On Duty' ? 'text-emerald-700' : 'text-slate-500'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              insp.status === 'On Duty' ? 'bg-emerald-500' : 'bg-slate-300'
                            }`}
                          ></span>
                          {insp.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => onNavigate('inspector-dashboard')}
                          className="px-3 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                        >
                          View Queue
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs text-slate-500">
              <span>Showing {filteredInspectors.length} active district inspectors</span>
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
