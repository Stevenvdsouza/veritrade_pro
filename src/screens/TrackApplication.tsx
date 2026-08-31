import React, { useState } from 'react';
import { ScreenId, ApplicationRecord } from '../types';
import { DashboardSidebar } from '../components/Navigation';

interface TrackApplicationProps {
  application: ApplicationRecord;
  onNavigate: (screen: ScreenId) => void;
}

export const TrackApplication: React.FC<TrackApplicationProps> = ({
  application,
  onNavigate,
}) => {
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [rescheduleDate, setRescheduleDate] = useState('2023-10-24');
  const [rescheduleSuccess, setRescheduleSuccess] = useState(false);

  const handleReschedule = (e: React.FormEvent) => {
    e.preventDefault();
    setRescheduleSuccess(true);
    setTimeout(() => {
      setRescheduleSuccess(false);
      setShowRescheduleModal(false);
    }, 1200);
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <DashboardSidebar role="trader" activeTab="applications" onNavigate={onNavigate} />

      {/* Main Container */}
      <main className="flex-1 flex flex-col min-w-0 pb-16">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sm:px-8">
          <div>
            <button
              onClick={() => onNavigate('trader-dashboard')}
              className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1 mb-0.5"
            >
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              <span>Back to Instruments</span>
            </button>
            <h1 className="text-xl font-bold text-slate-900">
              Application Tracking
            </h1>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onNavigate('verify-instrument')}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">engineering</span>
              <span>Open Inspector Review Flow</span>
            </button>
          </div>
        </header>

        <div className="p-6 sm:p-8 max-w-6xl space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Live Vertical Timeline */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6">
                {/* Application Header Meta */}
                <div className="border-b border-slate-100 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Application Ref
                      </span>
                      <span className="font-mono text-sm font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                        {application.refNumber}
                      </span>
                    </div>
                    <h2 className="text-base font-bold text-slate-900 mt-1">
                      {application.instrumentName}
                    </h2>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 self-start sm:self-auto">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                    In Progress
                  </span>
                </div>

                {/* Vertical Timeline */}
                <div className="space-y-6 relative before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
                  {application.timeline.map((event, index) => {
                    const isCompleted = event.status === 'completed';
                    const isCurrent = event.status === 'current';

                    return (
                      <div key={index} className="relative flex items-start gap-4 pl-1">
                        {/* Status Icon Marker */}
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 ${
                            isCompleted
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : isCurrent
                              ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                              : 'bg-slate-200 text-slate-500'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            {isCompleted ? 'check' : isCurrent ? 'schedule' : 'circle'}
                          </span>
                        </div>

                        {/* Content Box */}
                        <div
                          className={`flex-1 rounded-xl p-4 transition-all ${
                            isCurrent
                              ? 'bg-slate-50 border border-blue-200 shadow-xs'
                              : 'bg-transparent'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                            <h3
                              className={`text-sm font-bold ${
                                isCurrent
                                  ? 'text-blue-600'
                                  : isCompleted
                                  ? 'text-slate-900'
                                  : 'text-slate-400'
                              }`}
                            >
                              {event.title}
                            </h3>
                            <span className="text-[11px] font-medium text-slate-400">
                              {event.timestamp}
                            </span>
                          </div>

                          <p className="text-xs text-slate-600 leading-relaxed">
                            {event.description}
                          </p>

                          {/* Extra scheduled info card inside step 3 */}
                          {event.extraInfo && (
                            <div className="mt-3 p-3 bg-white rounded-lg border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <div className="space-y-0.5">
                                <div className="text-[11px] text-slate-500">
                                  Inspection Date:{' '}
                                  <span className="font-bold text-slate-900">
                                    {event.extraInfo.date}
                                  </span>
                                </div>
                                <div className="text-[11px] text-slate-500">
                                  Time Slot:{' '}
                                  <span className="font-bold text-slate-900">
                                    {event.extraInfo.time}
                                  </span>
                                </div>
                              </div>

                              <span className="px-2.5 py-1 rounded bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200 self-start sm:self-auto">
                                {event.extraInfo.actionLabel}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Instrument Details & Quick Actions */}
            <div className="space-y-6">
              {/* Instrument Details Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="material-symbols-outlined text-[20px] text-blue-600">scale</span>
                  <h3 className="text-sm font-bold text-slate-900">Instrument Details</h3>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-[11px] text-slate-500 block">Category</span>
                    <span className="font-semibold text-slate-900">{application.category}</span>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-500 block">Make & Model</span>
                    <span className="font-semibold text-slate-900">{application.model}</span>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-500 block">Serial Number</span>
                    <span className="font-mono font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded inline-block mt-0.5">
                      {application.serialNumber}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-500 block">Installation Location</span>
                    <span className="font-medium text-slate-700">{application.businessAddress}</span>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-500 block">Assigned Officer</span>
                    <span className="font-medium text-slate-900">{application.inspectorAssigned}</span>
                  </div>
                </div>
              </div>

              {/* Actions Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-3">
                <h3 className="text-sm font-bold text-slate-900">Quick Actions</h3>

                <button
                  onClick={() => alert(`Receipt downloaded for ${application.refNumber} (Fees Paid: ₹ 500)`)}
                  className="w-full py-2 px-3 border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px] text-blue-600">receipt_long</span>
                  <span>Download Payment Receipt</span>
                </button>

                <button
                  onClick={() => setShowContactModal(true)}
                  className="w-full py-2 px-3 border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px] text-blue-600">call</span>
                  <span>Contact Inspector</span>
                </button>

                <button
                  onClick={() => setShowRescheduleModal(true)}
                  className="w-full py-2 px-3 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">event_repeat</span>
                  <span>Request Reschedule</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Reschedule Modal */}
      {showRescheduleModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Request Inspection Reschedule</h3>
              <button
                onClick={() => setShowRescheduleModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Select a preferred alternative date for on-site physical verification. Our inspector will confirm the updated slot.
            </p>

            <form onSubmit={handleReschedule} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Date</label>
                <input
                  type="date"
                  value={rescheduleDate}
                  onChange={(e) => setRescheduleDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Reason for Reschedule</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Establishment closed on scheduled date / inventory day"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {rescheduleSuccess && (
                <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-semibold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  <span>Reschedule request submitted successfully!</span>
                </div>
              )}

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRescheduleModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-xs"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Contact Inspector Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Inspector Contact Details</h3>
              <button
                onClick={() => setShowContactModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
                  RS
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">R. Sharma</h4>
                  <p className="text-slate-500">Legal Metrology Officer (South District Zone II)</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="material-symbols-outlined text-[16px] text-blue-600">call</span>
                  <span>Office Tel: +91 11 2338 8940</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <span className="material-symbols-outlined text-[16px] text-blue-600">mail</span>
                  <span>Email: lmo.south@delhi.gov.in</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowContactModal(false)}
                className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
