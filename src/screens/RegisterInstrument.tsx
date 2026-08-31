import React, { useState } from 'react';
import { ScreenId, Instrument } from '../types';
import { DashboardSidebar } from '../components/Navigation';

interface RegisterInstrumentProps {
  onNavigate: (screen: ScreenId) => void;
  onAddInstrument: (newInst: Partial<Instrument>) => void;
}

export const RegisterInstrument: React.FC<RegisterInstrumentProps> = ({
  onNavigate,
  onAddInstrument,
}) => {
  const [formData, setFormData] = useState({
    instrumentType: 'Non-Automatic Weighing Instrument (Class III)',
    manufacturer: '',
    model: '',
    serialNumber: '',
    businessAddress: 'Warehouse B, Sector 4, Industrial Area, New Delhi - 110020',
    capacity: '30 kg (e=5g)',
  });

  const [uploadedFile, setUploadedFile] = useState<string | null>(
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.serialNumber || !formData.model) {
      alert('Please fill in required fields (Model and Serial Number)');
      return;
    }

    onAddInstrument({
      name: formData.instrumentType.split('(')[0].trim() || 'Electronic Scale',
      type: formData.instrumentType.includes('Class') ? 'Class III' : 'Volumetric',
      serialNumber: formData.serialNumber,
      model: `${formData.manufacturer ? formData.manufacturer + ' / ' : ''}${formData.model}`,
      manufacturer: formData.manufacturer || 'PreciseTech Instruments',
      status: 'In Progress',
      location: formData.businessAddress,
    });

    setSubmitted(true);
    setTimeout(() => {
      onNavigate('track-application');
    }, 600);
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <DashboardSidebar role="trader" activeTab="instruments" onNavigate={onNavigate} />

      {/* Main Form Content */}
      <main className="flex-1 flex flex-col min-w-0 pb-16">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sm:px-8">
          <div>
            <div className="flex items-center space-x-2 text-xs text-slate-500 mb-0.5">
              <button onClick={() => onNavigate('trader-dashboard')} className="hover:underline">
                Trader Dashboard
              </button>
              <span>/</span>
              <button onClick={() => onNavigate('trader-dashboard')} className="hover:underline">
                Applications
              </button>
              <span>/</span>
              <span className="text-blue-600 font-semibold">New Registration</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900">
              Register New Measuring Instrument
            </h1>
          </div>
        </header>

        <div className="p-6 sm:p-8 max-w-4xl space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Form Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
              <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Instrument Details</h2>
                  <p className="text-xs text-slate-500">Equipment specifications and installation address</p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md">
                  Form LM-1
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Instrument Type */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Instrument Type <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.instrumentType}
                    onChange={(e) => setFormData({ ...formData, instrumentType: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="Non-Automatic Weighing Instrument (Class III)">
                      Non-Automatic Weighing Instrument (Class III - Commercial / Retail Scale)
                    </option>
                    <option value="Electronic Precision Balance (Class II)">
                      Electronic Precision Balance (Class II - Laboratory / Jewelry)
                    </option>
                    <option value="Industrial Platform Scale (Class III)">
                      Industrial Platform Scale (Class III - Heavy Duty / Warehouse)
                    </option>
                    <option value="Fuel Dispensing Unit (Volumetric)">
                      Fuel Dispensing Unit (Volumetric Flow Measure - Petrol/Diesel)
                    </option>
                    <option value="Electronic Taxi Meter (Distance/Time)">
                      Electronic Taxi Meter (Distance/Time Measure)
                    </option>
                    <option value="Linear Length Measure (Commercial Meter Bar)">
                      Linear Length Measure (Commercial Meter Bar)
                    </option>
                  </select>
                </div>

                {/* Brand / Manufacturer */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Brand / Manufacturer <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Essae, Mettler Toledo, Avery"
                    value={formData.manufacturer}
                    onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                {/* Model Number */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Model Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. WT-5000 / DS-852"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                {/* Serial Number */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Serial Number (as stamped on plate) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. SN-998273-AB"
                    value={formData.serialNumber}
                    onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs font-mono rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase"
                    required
                  />
                </div>

                {/* Max Capacity & Accuracy */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Max Capacity & Verification Scale Interval (e)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 500 kg (e=100g) or 30 kg (e=5g)"
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Shop / Business Address */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Shop / Physical Business Installation Address <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    value={formData.businessAddress}
                    onChange={(e) => setFormData({ ...formData, businessAddress: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                {/* Instrument Photo Upload */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Instrument Identification Photo / Plate Image
                  </label>
                  <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100/70 transition-colors cursor-pointer relative">
                    {uploadedFile ? (
                      <div className="flex items-center gap-4 w-full">
                        <img
                          src={uploadedFile}
                          alt="Instrument Preview"
                          className="w-20 h-20 object-cover rounded-lg border border-slate-200"
                        />
                        <div className="flex-1 text-xs">
                          <p className="font-semibold text-slate-900">scale_nameplate_photo.jpg</p>
                          <p className="text-slate-500">1.4 MB • Stamped serial plate clear</p>
                          <button
                            type="button"
                            onClick={() => setUploadedFile(null)}
                            className="text-rose-600 font-semibold mt-1 hover:underline"
                          >
                            Remove / Replace
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-2">
                        <span className="material-symbols-outlined text-[32px] text-blue-600 mb-1">
                          cloud_upload
                        </span>
                        <p className="text-xs font-semibold text-slate-800">
                          Click to upload or drag and drop instrument photo
                        </p>
                        <p className="text-[10px] text-slate-500">
                          PNG, JPG or PDF up to 5MB (shows nameplate and seal area)
                        </p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              setUploadedFile(URL.createObjectURL(e.target.files[0]));
                            }
                          }}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Contextual Notice Card */}
            <div className="bg-blue-50 border border-blue-200/80 rounded-xl p-4 flex items-start space-x-3">
              <span className="material-symbols-outlined text-[22px] text-blue-600 shrink-0 mt-0.5">
                info
              </span>
              <div className="text-xs text-blue-900">
                <h4 className="font-bold mb-0.5">Verification Cycle Information</h4>
                <p className="text-blue-800 leading-relaxed">
                  Note: Based on selected instrument type (<span className="font-semibold">{formData.instrumentType}</span>), mandatory re-verification is required every 12 months under Legal Metrology (General) Rules. A verification officer will be scheduled within 3 to 5 business days upon submission.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('trader-dashboard')}
                className="px-5 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitted}
                className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {submitted ? (
                  <>
                    <span className="material-symbols-outlined text-[16px] animate-spin">
                      progress_activity
                    </span>
                    <span>Submitting Application...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[16px]">send</span>
                    <span>Submit for Verification</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};
