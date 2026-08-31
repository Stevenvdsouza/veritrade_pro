import React from 'react';
import { ScreenId, CertificateData } from '../types';
import { defaultCertificate } from '../mockData';
import { IndiaEmblem, AshokaChakraWatermark, DigitalSignatureScript, QRCodeSVG } from '../components/Emblems';
import { PublicHeader } from '../components/Navigation';

interface DigitalCertificateProps {
  certificate?: CertificateData;
  onNavigate: (screen: ScreenId) => void;
}

export const DigitalCertificate: React.FC<DigitalCertificateProps> = ({
  certificate = defaultCertificate,
  onNavigate,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    alert(`Certificate ${certificate.certificateNumber} downloaded as official digitally-signed PDF.`);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between">
      <PublicHeader currentScreen="digital-certificate" onNavigate={onNavigate} />

      {/* Main Certificate Viewer */}
      <main className="flex-1 py-8 px-4 sm:px-8 pb-20">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Action Toolbar */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
            <div className="flex items-center space-x-3">
              <span className="material-symbols-outlined text-[24px] text-emerald-600">verified</span>
              <div>
                <h1 className="text-sm font-bold text-slate-900">
                  Official Digital Certificate of Verification
                </h1>
                <p className="text-xs text-slate-500">
                  Cryptographically verified & compliant under Legal Metrology Act, 2009
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => onNavigate('verify-authenticity')}
                className="px-3 py-1.5 border border-slate-200 text-blue-600 hover:bg-slate-50 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">qr_code_scanner</span>
                <span>Verify Online</span>
              </button>
              <button
                onClick={handlePrint}
                className="px-3.5 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">print</span>
                <span>Print</span>
              </button>
              <button
                onClick={handleDownloadPDF}
                className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-md shadow-xs transition-colors flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">download</span>
                <span>Download as PDF</span>
              </button>
            </div>
          </div>

          {/* Official "Paper" Certificate Container */}
          <div
            id="certificate-print-area"
            className="bg-white rounded-xl border-4 border-slate-800 shadow-xl p-8 sm:p-12 relative overflow-hidden text-slate-900"
          >
            {/* Watermark Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <AshokaChakraWatermark className="w-[450px] h-[450px] text-slate-900/4" />
            </div>

            {/* Inner Double Border */}
            <div className="border border-slate-200 p-6 sm:p-8 rounded-lg relative z-10 space-y-6">
              {/* Header Section */}
              <div className="text-center space-y-2">
                <div className="flex justify-center mb-2">
                  <IndiaEmblem className="w-16 h-20 text-slate-900" />
                </div>
                <h2 className="text-sm font-extrabold tracking-widest uppercase text-slate-900">
                  GOVERNMENT OF INDIA
                </h2>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Department of Consumer Affairs • Legal Metrology Division
                </h3>
                <div className="inline-block border-y-2 border-slate-900 py-1 px-8 my-2">
                  <h4 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 uppercase">
                    CERTIFICATE OF VERIFICATION
                  </h4>
                </div>
                <p className="text-[11px] text-slate-500 italic">
                  [Issued under Section 24 of the Legal Metrology Act, 2009 and Rule 27 of the Legal Metrology (General) Rules, 2011]
                </p>
              </div>

              {/* Certificate Number & Meta */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-3 text-xs">
                <div>
                  <span className="text-slate-500">Certificate Number:</span>{' '}
                  <span className="font-mono font-bold text-blue-600 text-sm">
                    {certificate.certificateNumber}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500">Issuing Authority:</span>{' '}
                  <span className="font-semibold text-slate-900">{certificate.issuingAuthority}</span>
                </div>
              </div>

              {/* Trader Details */}
              <div className="space-y-1 text-xs">
                <p className="leading-relaxed text-slate-700">
                  This is to certify that the weighing / measuring instrument described below, belonging to:
                </p>
                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200">
                  <p className="text-sm font-bold text-slate-900">{certificate.traderName}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{certificate.address}</p>
                </div>
                <p className="text-[11px] text-slate-500">
                  has been verified, tested, and found to conform to the standards and maximum permissible error specifications prescribed under the Legal Metrology Act.
                </p>
              </div>

              {/* Instrument Details Table */}
              <div>
                <table className="w-full text-xs border border-slate-200 rounded-lg overflow-hidden">
                  <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2.5 text-left">Type of Instrument</th>
                      <th className="p-2.5 text-left">Model / Make</th>
                      <th className="p-2.5 text-left">Accuracy Class</th>
                      <th className="p-2.5 text-left">Serial Number</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="bg-white">
                      <td className="p-2.5 font-semibold text-slate-900">{certificate.instrumentType}</td>
                      <td className="p-2.5 text-slate-600">{certificate.model}</td>
                      <td className="p-2.5 font-mono font-bold text-blue-600">{certificate.instrumentClass}</td>
                      <td className="p-2.5 font-mono font-bold text-slate-900">{certificate.serialNumber}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Validity and QR Code Box */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center bg-slate-50 p-4 rounded-lg border border-slate-200">
                {/* QR Code */}
                <div className="flex justify-center sm:justify-start cursor-pointer" onClick={() => onNavigate('verify-authenticity')}>
                  <QRCodeSVG code={certificate.certificateNumber} size={90} />
                </div>

                {/* Validity Dates */}
                <div className="text-xs space-y-1 sm:col-span-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">
                        Date of Issue
                      </span>
                      <span className="font-bold text-slate-900">{certificate.dateOfIssue}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">
                        Valid Until
                      </span>
                      <span className="font-bold text-emerald-600">{certificate.validUntil}</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-500 pt-1">
                    Scan the QR code or visit <span className="font-mono text-blue-600">e-werifi/verify</span> to check live validity.
                  </p>
                </div>
              </div>

              {/* Official Digital Signature Footer */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-[10px] text-slate-500 space-y-0.5">
                  <p>Security Stamping Seal ID: <span className="font-mono font-bold text-slate-900">LMD-SEC-88219</span></p>
                  <p>Digitally generated & signed via Legal Metrology Verification System.</p>
                </div>

                <DigitalSignatureScript
                  name={certificate.inspectorName}
                  designation={`${certificate.inspectorDesignation} (${certificate.districtZone})`}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
