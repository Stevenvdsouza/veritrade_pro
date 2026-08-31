export type ScreenId =
  | 'landing'
  | 'trader-dashboard'
  | 'register-instrument'
  | 'track-application'
  | 'verify-instrument'
  | 'inspector-dashboard'
  | 'digital-certificate'
  | 'verify-authenticity'
  | 'admin-portal';

export interface Instrument {
  id: string;
  name: string;
  type: string;
  category?: string;
  serialNumber: string;
  model: string;
  manufacturer?: string;
  status: 'Verified' | 'Pending' | 'Expired' | 'In Progress';
  expiryDate: string;
  location?: string;
  imageUrl?: string;
}

export interface ApplicationTimelineEvent {
  title: string;
  timestamp: string;
  description: string;
  status: 'completed' | 'current' | 'future';
  extraInfo?: {
    date?: string;
    time?: string;
    actionLabel?: string;
  };
}

export interface ApplicationRecord {
  id: string;
  refNumber: string;
  instrumentName: string;
  instrumentType: string;
  category: string;
  model: string;
  serialNumber: string;
  traderName: string;
  businessAddress: string;
  submissionDate: string;
  status: 'In Progress' | 'Pending' | 'Approved' | 'Rejected';
  inspectorAssigned?: string;
  timeline: ApplicationTimelineEvent[];
}

export interface InspectorWorkload {
  id: string;
  name: string;
  initials: string;
  district: string;
  verificationsYTD: number;
  pendingWorkload: number;
  workloadLevel: 'High' | 'Normal' | 'Low';
  status: 'On Duty' | 'Off Duty';
}

export interface CertificateData {
  certificateNumber: string;
  traderName: string;
  address: string;
  instrumentType: string;
  model: string;
  instrumentClass: string;
  serialNumber: string;
  dateOfIssue: string;
  validUntil: string;
  inspectorName: string;
  inspectorDesignation: string;
  districtZone: string;
  status: 'Active' | 'Expired' | 'Suspended';
  issuingAuthority: string;
}
