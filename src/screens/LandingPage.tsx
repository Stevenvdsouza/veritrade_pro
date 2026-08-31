import React, { useState } from 'react';
import { ScreenId } from '../types';
import { PublicHeader } from '../components/Navigation';

interface LandingPageProps {
  onNavigate: (screen: ScreenId) => void;
  onSearchCertificate: (certId: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, onSearchCertificate }) => {
  const [certInput, setCertInput] = useState('');

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (certInput.trim()) {
      onSearchCertificate(certInput.trim().toUpperCase());
    } else {
      onSearchCertificate('LMD-2024-8842');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between">
      <PublicHeader currentScreen="landing" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 pb-16">
        {/* Hero Section */}
        <section className="relative bg-[#0F172A] text-white pt-16 pb-24 px-4 sm:px-8 overflow-hidden border-b border-slate-800">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6 border border-slate-700">
              <span className="material-symbols-outlined text-[16px] text-blue-400">verified_user</span>
              <span>Legal Metrology Department Portal</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              Digital verification & certification of weighing & measuring instruments
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              Ensuring fair trade, consumer trust, and strict compliance under the Legal Metrology Act, 2009 across all commercial establishments.
            </p>

            {/* Quick action buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => onNavigate('trader-dashboard')}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold text-sm shadow-md transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[20px]">store</span>
                <span>Trader Dashboard</span>
              </button>
              <button
                onClick={() => onNavigate('inspector-dashboard')}
                className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-md font-semibold text-sm border border-slate-700 shadow-sm transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[20px]">fact_check</span>
                <span>Inspector Portal</span>
              </button>
              <button
                onClick={() => onNavigate('admin-portal')}
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-md font-semibold text-sm border border-slate-700 shadow-sm transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[20px]">analytics</span>
                <span>Admin Overview</span>
              </button>
            </div>
          </div>
        </section>

        {/* Floating Public Verification Card */}
        <section className="max-w-3xl mx-auto px-4 -mt-12 relative z-20">
          <div className="bg-white rounded-xl p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">qr_code_scanner</span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Verify Instrument Certificate</h3>
                  <p className="text-xs text-slate-500">Instant verification of official stamped certificates</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('verify-authenticity')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[16px]">qr_code</span>
                <span>Scan QR Code</span>
              </button>
            </div>

            <form onSubmit={handleVerify} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">
                  search
                </span>
                <input
                  type="text"
                  placeholder="Enter Certificate No. (e.g. LMD-2024-8842 or LM-2023-8942)"
                  value={certInput}
                  onChange={(e) => setCertInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent uppercase font-mono tracking-wide"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg transition-colors shadow-xs flex items-center justify-center gap-1.5"
              >
                <span>Verify Now</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </form>

            <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500">
              <span className="font-semibold text-slate-700">Try samples:</span>
              <button
                type="button"
                onClick={() => {
                  setCertInput('LMD-2024-8842');
                  onSearchCertificate('LMD-2024-8842');
                }}
                className="px-2 py-0.5 bg-slate-100 rounded font-mono text-slate-700 hover:text-blue-600 hover:bg-blue-50"
              >
                LMD-2024-8842
              </button>
              <button
                type="button"
                onClick={() => {
                  setCertInput('LM-2023-8942');
                  onSearchCertificate('LM-2023-8942');
                }}
                className="px-2 py-0.5 bg-slate-100 rounded font-mono text-slate-700 hover:text-blue-600 hover:bg-blue-50"
              >
                LM-2023-8942
              </button>
            </div>
          </div>
        </section>

        {/* 3 Portal Cards */}
        <section className="max-w-6xl mx-auto px-4 sm:px-8 mt-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Secure Department Portals</h2>
            <p className="text-sm text-slate-500 mt-1">
              Select your role to access designated verification workflows
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Trader Portal Card */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[28px]">storefront</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Trader Portal</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Register new weighing & measuring instruments, schedule verification visits, track real-time application status, and download digital certificates.
                </p>
                <ul className="text-xs text-slate-600 space-y-2 mb-6">
                  <li className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
                    <span>New Instrument Registration</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
                    <span>Application Progress Tracker</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
                    <span>Expiry & Renewal Alerts</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => onNavigate('trader-dashboard')}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-800 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span>Access Trader Portal</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>

            {/* Inspector Portal Card */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[28px]">engineering</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Inspector Portal</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Field officers can review verification queues, record physical standard weights, verify permissible tolerances, and digitally issue stamping certificates.
                </p>
                <ul className="text-xs text-slate-600 space-y-2 mb-6">
                  <li className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
                    <span>District-wise Assigned Tasks</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
                    <span>Calibration & Error Tolerance Review</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
                    <span>Instant Digital Certificate Signing</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => onNavigate('inspector-dashboard')}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-800 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span>Access Inspector Portal</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>

            {/* Admin Department Overview Card */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[28px]">admin_panel_settings</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Admin & Oversight</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Departmental analytics, zone compliance tracking, officer workload management, revenue fee collection reports, and overdue reverification monitoring.
                </p>
                <ul className="text-xs text-slate-600 space-y-2 mb-6">
                  <li className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
                    <span>District Compliance Rankings</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
                    <span>Officer Performance & Workload</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
                    <span>Automated Compliance Auditing</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => onNavigate('admin-portal')}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-800 font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span>Access Admin Portal</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0F172A] text-slate-400 py-8 px-4 sm:px-8 border-t border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
            </div>
            <span className="font-bold text-white">e-werifi</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">Legal Metrology Division, Department of Consumer Affairs</span>
          </div>

          <div className="flex items-center gap-6 text-slate-400">
            <span>Legal Metrology Act, 2009</span>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Helpdesk: 1800-11-4000</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
