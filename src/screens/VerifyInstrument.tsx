import React, { useState } from 'react';
import { ScreenId } from '../types';

interface VerifyInstrumentProps {
  onNavigate: (screen: ScreenId) => void;
  onApproveVerification: () => void;
}

export const VerifyInstrument: React.FC<VerifyInstrumentProps> = ({
  onNavigate,
  onApproveVerification,
}) => {
  const [testWeight, setTestWeight] = useState('50.00');
  const [measuredReading, setMeasuredReading] = useState('50.00');
  const [testResult, setTestResult] = useState<'pass' | 'fail'>('pass');
  const [remarks, setRemarks] = useState(
    'Physical verification conducted with certified working standard weights. Stamped lead wire seal No. DL-ST-8842 applied.'
  );
  const [isProcessing, setIsProcessing] = useState(false);

  const testWeightNum = parseFloat(testWeight) || 0;
  const measuredNum = parseFloat(measuredReading) || 0;
  const errorVal = (measuredNum - testWeightNum).toFixed(3);

  const handleApprove = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onApproveVerification();
      onNavigate('digital-certificate');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between">
      {/* Top Header */}
      <header className="h-16 bg-white border-b border-slate-200 px-6 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onNavigate('inspector-dashboard')}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
            title="Back to queue"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold text-slate-900">Verification Review</h1>
              <span className="font-mono text-xs font-bold px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md">
                Request ID: VR-2024-0892
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Inspection & Calibration under Legal Metrology (General) Rules 2011
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('inspector-dashboard')}
          className="px-3.5 py-1.5 border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 rounded-md transition-colors flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">close</span>
          <span>Close Review</span>
        </button>
      </header>

      {/* Main Review Form */}
      <main className="flex-1 p-6 sm:p-8 max-w-7xl mx-auto w-full pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column (5 Cols): Submitted Instrument Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-4">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-blue-600">image</span>
                Submitted Equipment Photo
              </h2>

              {/* Photo */}
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-100 aspect-4/3 relative group">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
                  alt="Instrument Photo"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-2 right-2 bg-slate-900/80 backdrop-blur-xs text-white p-2 rounded-md text-[11px] flex justify-between items-center">
                  <span>Photo GPS Stamp: 28.5244° N, 77.2682° E</span>
                  <span className="font-mono text-[10px] text-emerald-400">Verified Geo-Tag</span>
                </div>
              </div>

              {/* Specs List */}
              <div className="space-y-3 pt-2 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Establishment</span>
                    <span className="font-bold text-slate-900">Apex Manufacturing Ltd.</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Instrument Type</span>
                    <span className="font-semibold text-blue-600">Electronic Platform Scale</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Accuracy Class</span>
                    <span className="font-mono font-bold text-slate-900">Class III (Medium)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Serial Number</span>
                    <span className="font-mono font-bold text-slate-900">EPS-492-2023-X</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Max Capacity / e</span>
                    <span className="font-semibold text-slate-900">500 kg (e=100g)</span>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] text-slate-500 block mb-1">Physical Installation Address</span>
                  <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    Plot 48, Okhla Phase III, Industrial Area, South District, New Delhi - 110020
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (7 Cols): Physical Test Results Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-5">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Physical Test Results & Calibration</h2>
                  <p className="text-xs text-slate-500">Record standard test weight comparison and error calculations</p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-md border border-emerald-200">
                  On-Site Inspection
                </span>
              </div>

              {/* Calibration inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Standard Test Weight Used (kg) <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      value={testWeight}
                      onChange={(e) => setTestWeight(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      required
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">
                      kg
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Measured Instrument Reading (kg) <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      value={measuredReading}
                      onChange={(e) => setMeasuredReading(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      required
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">
                      kg
                    </span>
                  </div>
                </div>
              </div>

              {/* Calculated Error Indicator */}
              <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500 block text-[11px]">Observed Error (Δ = Reading - Test Weight)</span>
                  <span className={`font-mono text-sm font-bold ${Math.abs(Number(errorVal)) <= 0.05 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {Number(errorVal) > 0 ? `+${errorVal}` : errorVal} kg
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-slate-500 block text-[11px]">Max Permissible Error (MPE)</span>
                  <span className="font-mono text-xs font-semibold text-slate-900">± 0.050 kg (±0.5 e)</span>
                </div>
              </div>

              {/* Permissible Error Result Toggles */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Permissible Error Determination <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {/* Pass Option */}
                  <button
                    type="button"
                    onClick={() => setTestResult('pass')}
                    className={`p-4 rounded-xl border-2 text-left transition-all flex items-start gap-3 ${
                      testResult === 'pass'
                        ? 'border-emerald-600 bg-emerald-50/50'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        testResult === 'pass' ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]">check</span>
                    </div>
                    <div>
                      <div className="font-bold text-xs text-emerald-700">PASS</div>
                      <div className="text-[11px] text-slate-600">
                        Within prescribed MPE limits & stamped correctly
                      </div>
                    </div>
                  </button>

                  {/* Fail Option */}
                  <button
                    type="button"
                    onClick={() => setTestResult('fail')}
                    className={`p-4 rounded-xl border-2 text-left transition-all flex items-start gap-3 ${
                      testResult === 'fail'
                        ? 'border-rose-600 bg-rose-50/50'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        testResult === 'fail' ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]">close</span>
                    </div>
                    <div>
                      <div className="font-bold text-xs text-rose-700">FAIL</div>
                      <div className="text-[11px] text-slate-600">
                        Exceeds tolerance or damaged seal point
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Inspector Remarks */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Inspector Verification Remarks & Seal Reference
                </label>
                <textarea
                  rows={3}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                />
              </div>

              {/* Action Buttons */}
              <div className="border-t border-slate-100 pt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('inspector-dashboard')}
                  className="px-4 py-2 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold transition-colors"
                >
                  Reject Application
                </button>

                <button
                  type="button"
                  onClick={handleApprove}
                  disabled={isProcessing}
                  className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <span className="material-symbols-outlined text-[16px] animate-spin">
                        progress_activity
                      </span>
                      <span>Generating Digital Certificate...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[16px]">verified</span>
                      <span>Approve & Generate Certificate</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
