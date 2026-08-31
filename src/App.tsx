import React, { useState } from 'react';
import { ScreenId, Instrument, ApplicationRecord, CertificateData } from './types';
import { initialInstruments, defaultApplication, defaultCertificate, sampleCertificatesDatabase } from './mockData';
import { ScreenSwitcherBar } from './components/Navigation';
import { LandingPage } from './screens/LandingPage';
import { TraderDashboard } from './screens/TraderDashboard';
import { RegisterInstrument } from './screens/RegisterInstrument';
import { TrackApplication } from './screens/TrackApplication';
import { VerifyInstrument } from './screens/VerifyInstrument';
import { InspectorDashboard } from './screens/InspectorDashboard';
import { DigitalCertificate } from './screens/DigitalCertificate';
import { VerifyAuthenticity } from './screens/VerifyAuthenticity';
import { AdminPortal } from './screens/AdminPortal';

export const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('landing');
  const [instruments, setInstruments] = useState<Instrument[]>(initialInstruments);
  const [currentApplication, setCurrentApplication] = useState<ApplicationRecord>(defaultApplication);
  const [currentCertificate, setCurrentCertificate] = useState<CertificateData>(defaultCertificate);
  const [searchedCertId, setSearchedCertId] = useState<string>('LM-2023-8942');

  const handleNavigate = (screen: ScreenId) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchCertificate = (certId: string) => {
    setSearchedCertId(certId);
    if (sampleCertificatesDatabase[certId]) {
      setCurrentCertificate(sampleCertificatesDatabase[certId]);
    }
    handleNavigate('verify-authenticity');
  };

  const handleAddInstrument = (newInst: Partial<Instrument>) => {
    const created: Instrument = {
      id: `inst-${Date.now()}`,
      name: newInst.name || 'Electronic Measuring Scale',
      type: newInst.type || 'Class III',
      category: 'Weighing Instrument',
      serialNumber: newInst.serialNumber || `SN-${Math.floor(100000 + Math.random() * 900000)}`,
      model: newInst.model || 'WT-5000',
      manufacturer: newInst.manufacturer || 'PreciseTech Instruments',
      status: 'In Progress',
      expiryDate: 'Pending Verification',
      location: newInst.location || 'Warehouse B, Sector 4, Industrial Area',
    };

    setInstruments((prev) => [created, ...prev]);

    // Also update current application record
    const updatedApp: ApplicationRecord = {
      ...defaultApplication,
      refNumber: `APP-2024-${Math.floor(1000 + Math.random() * 9000)}`,
      instrumentName: `${created.name} (${created.type})`,
      serialNumber: created.serialNumber,
      model: created.model,
      submissionDate: 'Just now',
      status: 'In Progress',
    };
    setCurrentApplication(updatedApp);
  };

  const handleApproveVerification = () => {
    const generatedCert: CertificateData = {
      certificateNumber: `LMD-2024-${Math.floor(8000 + Math.random() * 1000)}`,
      traderName: 'Apex Manufacturing Ltd.',
      address: 'Plot 48, Okhla Phase III, Industrial Area, New Delhi - 110020',
      instrumentType: 'Electronic Platform Scale',
      model: 'Essae DS-852 Platform',
      instrumentClass: 'Class III',
      serialNumber: 'EPS-492-2023-X',
      dateOfIssue: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }),
      validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      inspectorName: 'R. Sharma',
      inspectorDesignation: 'Legal Metrology Officer (LMO)',
      districtZone: 'South District - Zone II, Delhi',
      status: 'Active',
      issuingAuthority: 'Legal Metrology Division, South District, Delhi',
    };
    setCurrentCertificate(generatedCert);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col justify-between">
      {/* Screen Render Switch */}
      <div className="flex-1">
        {currentScreen === 'landing' && (
          <LandingPage
            onNavigate={handleNavigate}
            onSearchCertificate={handleSearchCertificate}
          />
        )}

        {currentScreen === 'trader-dashboard' && (
          <TraderDashboard
            instruments={instruments}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'register-instrument' && (
          <RegisterInstrument
            onNavigate={handleNavigate}
            onAddInstrument={handleAddInstrument}
          />
        )}

        {currentScreen === 'track-application' && (
          <TrackApplication
            application={currentApplication}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'verify-instrument' && (
          <VerifyInstrument
            onNavigate={handleNavigate}
            onApproveVerification={handleApproveVerification}
          />
        )}

        {currentScreen === 'inspector-dashboard' && (
          <InspectorDashboard
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'digital-certificate' && (
          <DigitalCertificate
            certificate={currentCertificate}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'verify-authenticity' && (
          <VerifyAuthenticity
            initialCertId={searchedCertId}
            onNavigate={handleNavigate}
            onViewCertificate={(cert) => setCurrentCertificate(cert)}
          />
        )}

        {currentScreen === 'admin-portal' && (
          <AdminPortal
            onNavigate={handleNavigate}
          />
        )}
      </div>

      {/* Floating 9-Screen Quick Switcher Bar */}
      <ScreenSwitcherBar currentScreen={currentScreen} onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
