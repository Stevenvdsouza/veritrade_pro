import React, { useState } from 'react';
import { ScreenId } from '../types';

interface ScreenSwitcherProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

export const ScreenSwitcherBar: React.FC<ScreenSwitcherProps> = ({ currentScreen, onNavigate }) => {
  const [collapsed, setCollapsed] = useState(false);

  const screens: { id: ScreenId; label: string; num: string; badge?: string }[] = [
    { id: 'landing', label: 'Landing Page', num: '1' },
    { id: 'trader-dashboard', label: 'Trader Dashboard', num: '2' },
    { id: 'register-instrument', label: 'Register Instrument', num: '3' },
    { id: 'track-application', label: 'Track Application', num: '4' },
    { id: 'verify-instrument', label: 'Verify Instrument', num: '5', badge: 'Review' },
    { id: 'inspector-dashboard', label: 'Inspector Dashboard', num: '6' },
    { id: 'digital-certificate', label: 'Digital Certificate', num: '7' },
    { id: 'verify-authenticity', label: 'Verify Authenticity', num: '8' },
    { id: 'admin-portal', label: 'Admin Portal', num: '9' },
  ];

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 no-print max-w-[96vw]">
      <div className="bg-[#0F172A]/95 text-white backdrop-blur-md rounded-xl shadow-2xl border border-slate-700/80 px-3 py-2 flex items-center gap-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700"
          title="Toggle screen navigator"
        >
          <span className="material-symbols-outlined text-[16px]">
            {collapsed ? 'open_in_full' : 'grid_view'}
          </span>
          <span className="hidden sm:inline">9 Screens</span>
        </button>

        {!collapsed && (
          <div className="flex items-center gap-1 overflow-x-auto py-0.5 max-w-[80vw] scrollbar-thin">
            {screens.map((screen) => {
              const isActive = currentScreen === screen.id;
              return (
                <button
                  key={screen.id}
                  onClick={() => onNavigate(screen.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white font-semibold shadow-xs'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center text-[10px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {screen.num}
                  </span>
                  <span>{screen.label}</span>
                  {screen.badge && (
                    <span className="text-[9px] px-1 py-0.2 bg-rose-500/20 text-rose-300 rounded font-bold">
                      {screen.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export const PublicHeader: React.FC<{
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}> = ({ onNavigate }) => {
  return (
    <header className="w-full bg-white border-b border-slate-200 px-6 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('landing')}>
        <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-xs">
          V
        </div>
        <div>
          <span className="text-base font-bold tracking-tight text-slate-900 flex items-center gap-1.5 uppercase">
            VeriTrade Pro <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded normal-case border border-blue-100">Portal</span>
          </span>
          <p className="text-[10px] text-slate-500 font-medium tracking-wide uppercase">
            Legal Metrology Department
          </p>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
        <button onClick={() => onNavigate('landing')} className="hover:text-blue-600 transition-colors">
          Home
        </button>
        <button onClick={() => onNavigate('verify-authenticity')} className="hover:text-blue-600 transition-colors flex items-center gap-1">
          <span className="material-symbols-outlined text-[18px]">verified</span>
          Public Verification
        </button>
        <button onClick={() => onNavigate('digital-certificate')} className="hover:text-blue-600 transition-colors">
          Sample Certificate
        </button>
        <span className="text-slate-300">|</span>
        <button
          onClick={() => onNavigate('inspector-dashboard')}
          className="text-slate-700 hover:text-blue-600 transition-colors flex items-center gap-1 font-semibold"
        >
          <span className="material-symbols-outlined text-[18px]">badge</span>
          Officer Login
        </button>
      </nav>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={() => onNavigate('verify-authenticity')}
          className="px-3.5 py-2 border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span>
          <span className="hidden sm:inline">Verify Certificate</span>
        </button>
        <button
          onClick={() => onNavigate('trader-dashboard')}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-md shadow-xs transition-colors flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[18px]">login</span>
          Trader Portal
        </button>
      </div>
    </header>
  );
};

interface SidebarProps {
  role: 'trader' | 'inspector' | 'admin';
  activeTab: string;
  onTabChange?: (tab: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const DashboardSidebar: React.FC<SidebarProps> = ({ role, activeTab, onNavigate }) => {
  const getTraderNav = () => [
    { section: 'Main Access' },
    { id: 'dashboard', label: 'Trader Dashboard', icon: 'dashboard', screen: 'trader-dashboard' as ScreenId },
    { id: 'instruments', label: 'Registered Instruments', icon: 'scale', screen: 'trader-dashboard' as ScreenId },
    { id: 'applications', label: 'Track Application', icon: 'timeline', screen: 'track-application' as ScreenId },
    { section: 'Verification Hub' },
    { id: 'verify-hub', label: 'Verify Authenticity', icon: 'verified', screen: 'verify-authenticity' as ScreenId },
    { id: 'notifications', label: 'Notifications', icon: 'notifications', badge: '3' },
  ];

  const getInspectorNav = () => [
    { section: 'Field Access' },
    { id: 'dashboard', label: 'Inspector Dashboard', icon: 'dashboard', screen: 'inspector-dashboard' as ScreenId },
    { id: 'assigned', label: 'Assigned Applications', icon: 'assignment_turned_in', screen: 'inspector-dashboard' as ScreenId },
    { id: 'queue', label: 'Verify Instrument', icon: 'fact_check', screen: 'verify-instrument' as ScreenId, badge: '4' },
    { section: 'Records & Reports' },
    { id: 'completed', label: 'Digital Certificate', icon: 'verified', screen: 'digital-certificate' as ScreenId },
    { id: 'reports', label: 'Compliance Reports', icon: 'assessment' },
  ];

  const getAdminNav = () => [
    { section: 'Oversight' },
    { id: 'dashboard', label: 'Admin Overview', icon: 'analytics', screen: 'admin-portal' as ScreenId },
    { id: 'instruments', label: 'Department Instruments', icon: 'scale', screen: 'trader-dashboard' as ScreenId },
    { id: 'verification-requests', label: 'Verification Requests', icon: 'assignment', screen: 'track-application' as ScreenId },
    { section: 'Compliance' },
    { id: 'compliance-reports', label: 'Compliance Reports', icon: 'assessment' },
    { id: 'overdue-reverifications', label: 'Overdue Items', icon: 'warning', badge: '12' },
  ];

  const items = role === 'trader' ? getTraderNav() : role === 'inspector' ? getInspectorNav() : getAdminNav();

  return (
    <aside className="w-64 bg-[#0F172A] flex flex-col shrink-0 min-h-screen select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('landing')}>
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-sm">
            V
          </div>
          <span className="text-white font-semibold tracking-tight uppercase text-sm">
            VeriTrade Pro
          </span>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1">
        {/* New Application CTA */}
        <div className="mb-4 px-1">
          <button
            onClick={() => onNavigate('register-instrument')}
            className="w-full py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            + New Application
          </button>
        </div>

        {items.map((item, idx) => {
          if ('section' in item && item.section) {
            return (
              <div key={idx} className="text-xs font-semibold text-slate-500 px-3 py-2 uppercase mt-3 first:mt-0">
                {item.section}
              </div>
            );
          }

          if (!('id' in item)) return null;

          const isActive = activeTab === item.id;
          return (
            <div
              key={item.id}
              onClick={() => {
                if (item.screen) onNavigate(item.screen);
              }}
              className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white font-medium shadow-xs'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="material-symbols-outlined text-[18px]">
                  {item.icon}
                </span>
                <span className="text-sm">{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-rose-500/20 text-rose-300'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </div>
          );
        })}

        {/* Cross link to admin / other portal */}
        <div className="pt-4 mt-4 border-t border-slate-800">
          <div
            onClick={() => onNavigate(role === 'admin' ? 'trader-dashboard' : 'admin-portal')}
            className="flex items-center space-x-3 px-3 py-2 text-slate-400 hover:bg-slate-800 hover:text-white rounded-md cursor-pointer text-sm"
          >
            <span className="material-symbols-outlined text-[18px]">
              {role === 'admin' ? 'store' : 'analytics'}
            </span>
            <span>{role === 'admin' ? 'Trader Dashboard' : 'Admin Portal'}</span>
          </div>
        </div>
      </nav>

      {/* User Footer */}
      <div className="p-6 border-t border-slate-800 bg-[#0B1120]">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-200">
            {role === 'trader' ? 'RK' : role === 'inspector' ? 'RS' : 'AD'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-white truncate">
              {role === 'trader' ? 'Ramesh Kumar' : role === 'inspector' ? 'R. Sharma' : 'Central Admin'}
            </div>
            <div className="text-xs text-slate-500 truncate">
              {role === 'trader' ? 'Global Traders Inc.' : role === 'inspector' ? 'Officer #492' : 'Directorate'}
            </div>
          </div>
          <button
            onClick={() => onNavigate('landing')}
            title="Log out"
            className="text-slate-400 hover:text-rose-400 p-1 rounded hover:bg-slate-800 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

