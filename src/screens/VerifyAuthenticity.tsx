import React, { useState } from 'react';
import { ScreenId, CertificateData } from '../types';
import { sampleCertificatesDatabase, defaultCertificate } from '../mockData';
import { PublicHeader } from '../components/Navigation';

interface VerifyAuthenticityProps {
  initialCertId?: string;
  onNavigate: (screen: ScreenId) => void;
  onViewCertificate?: (cert: CertificateData) => void;
}

export const VerifyAuthenticity: React.FC<VerifyAuthenticityProps> = ({
  initialCertId = 'LM-2023-8942',
  onNavigate,
  onViewCertificate,
}) => {
  const [searchInput, setSearchInput] = useState(initialCertId);
  const [searchedId, setSearchedId] = useState(initialCertId);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);

  const matchedCert: CertificateData | undefined =
    sampleCertificatesDatabase[searchedId] ||
    (searchedId.toUpperCase() === 'LMD-2024-8842' ? defaultCertificate : sampleCertificatesDatabase['LM-2023-8942']);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchedId(searchInput.trim().toUpperCase());
    }
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReportSuccess(true);
    setTimeout(() => {
      setReportSuccess(false);
      setShowReportModal(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between">
      <PublicHeader currentScreen="verify-authenticity" onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="flex-1 py-10 px-4 sm:px-8 pb-20">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header section */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              <span>Citizen & Consumer Verification</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Public Certificate Verification
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
              Verify the authenticity and validity of weight and measure certificates issued by the Legal Metrology Department.
            </p>
          </div>

          {/* Search Box */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">
                  search
                </span>
                <input
                  type="text"
                  placeholder="Enter Certificate Number (e.g. LM-2023-8942)"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase tracking-wider bg-white"
                  required
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg shadow-xs transition-colors flex items-center justify-center space-x-2"
              >
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>Verify Now</span>
              </button>
            </form>

            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-slate-500 gap-2">
              <span>Format: <span className="font-mono font-semibold text-slate-900">LM-YYYY-XXXX</span> (e.g., LM-2023-8942 or LMD-2024-8842)</span>
              <div className="flex items-center space-x-2">
                <span>Quick try:</span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('LM-2023-8942');
                    setSearchedId('LM-2023-8942');
                  }}
                  className="font-mono text-blue-600 hover:underline font-semibold"
                >
                  LM-2023-8942
                </button>
                <span>•</span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('LMD-2024-8842');
                    setSearchedId('LMD-2024-8842');
                  }}
                  className="font-mono text-blue-600 hover:underline font-semibold"
                >
                  LMD-2024-8842
                </button>
              </div>
            </div>
          </div>

          {/* Verification Result Card */}
          {matchedCert && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6 animate-fade-in">
              {/* Valid Certificate Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-xs">
                    <span className="material-symbols-outlined text-[32px]">check_circle</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h2 className="text-lg font-bold text-slate-900">Valid Certificate</h2>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md border border-emerald-200">
                        Verified Just Now
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      Issued by Legal Metrology Department, Govt. of India
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[11px] text-slate-500 block">Certificate Reference</span>
                  <span className="font-mono text-base font-bold text-blue-600">
                    {matchedCert.certificateNumber}
                  </span>
                </div>
              </div>

              {/* Certificate Details 2-Column Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                {/* Column 1 */}
                <div className="space-y-4 p-5 bg-slate-50 rounded-xl border border-slate-200">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-500 block">
                      Instrument Type
                    </span>
                    <span className="font-semibold text-sm text-slate-900">
                      {matchedCert.instrumentType}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-500 block">
                      Serial Number / Model
                    </span>
                    <span className="font-mono text-xs font-bold text-blue-600">
                      {matchedCert.serialNumber} • {matchedCert.model}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-500 block">
                      Establishment / Trader Name
                    </span>
                    <span className="font-bold text-slate-900 text-sm">
                      {matchedCert.traderName}
                    </span>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      {matchedCert.address}
                    </p>
                  </div>
                </div>

                {/* Column 2 */}
                <div className="space-y-4 p-5 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase text-slate-500 block">
                        Issuing Date
                      </span>
                      <span className="font-semibold text-slate-900">
                        {matchedCert.dateOfIssue}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold uppercase text-slate-500 block">
                        Expiry Date
                      </span>
                      <span className="font-bold text-emerald-600">
                        {matchedCert.validUntil}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-500 block">
                      Issuing Authority & Officer
                    </span>
                    <span className="font-semibold text-slate-900">
                      {matchedCert.issuingAuthority}
                    </span>
                    <p className="text-[11px] text-slate-500">
                      Officer: {matchedCert.inspectorName} ({matchedCert.inspectorDesignation})
                    </p>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-500 block">
                      Verification Status
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      Active & Fully Compliant
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  onClick={() => {
                    if (onViewCertificate) onViewCertificate(matchedCert);
                    onNavigate('digital-certificate');
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors flex items-center justify-center space-x-2"
                >
                  <span className="material-symbols-outlined text-[16px]">visibility</span>
                  <span>View Full Digital Certificate</span>
                </button>

                <div className="flex items-center space-x-2 w-full sm:w-auto">
                  <button
                    onClick={() => alert(`Certificate ${matchedCert.certificateNumber} PDF downloaded.`)}
                    className="flex-1 sm:flex-none px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">download</span>
                    <span>Download PDF</span>
                  </button>
                  <button
                    onClick={() => setShowReportModal(true)}
                    className="flex-1 sm:flex-none px-4 py-2.5 border border-rose-200 hover:bg-rose-50 text-rose-700 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">report_problem</span>
                    <span>Report Discrepancy</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Report Discrepancy Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-rose-700 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[20px]">report_problem</span>
                Report Certificate Discrepancy
              </h3>
              <button
                onClick={() => setShowReportModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Notify Legal Metrology enforcement if the instrument in use differs in make, serial number, or broken seal from this digital certificate.
            </p>

            <form onSubmit={handleReportSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1">Issue Category</label>
                <select className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option>Broken / Tampered Lead Seal</option>
                  <option>Inaccurate Weighing / Underweight Deliveries</option>
                  <option>Serial Number Mismatch with Certificate</option>
                  <option>Expired Certificate in Commercial Use</option>
                  <option>Other Fraudulent Practices</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1">Description / Location Details</label>
                <textarea
                  rows={3}
                  placeholder="Provide store address or specific observations..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  required
                />
              </div>

              {reportSuccess && (
                <div className="p-3 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-semibold flex items-center space-x-2 border border-emerald-200">
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  <span>Discrepancy logged! Enforcement team will inspect within 48h.</span>
                </div>
              )}

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-lg shadow-xs"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
