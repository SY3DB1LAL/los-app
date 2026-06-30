import React, { useState, createContext, useContext } from 'react';
export interface LOSApplication {
  ref: string;
  date: string;
  name: string;
  cnic: string;
  product: string;
  channel: string;
  limit: string;
  limitAmount: number;
  status: string;
  branch: string;
  officer: string;
  appliedDate: string;
  income: string;
  incomeAmount: number;
  employer: string;
  employment: string;
  docsReceived: number;
  docsPending: number;
  ecib: string;
  score: number | null;
  declineReason: string | null;
  stpProcessed: boolean;
  stpTimestamp: string | null;
  // Approval fields
  approvalStatus: string | null;
  approvedBy: string | null;
  approvedDate: string | null;
  sanctionedLimit: number | null;
  markupRate: string | null;
  annualFee: string | null;
  minPayment: string;
  conditions: string[];
  uwRecommendation: string | null;
  dbr: number | null;
  internalScore: number | null;
  approvalBand: string | null;
  // Handoff fields
  handoffStatus: string | null;
  handoffDate: string | null;
  handoffBy: string | null;
  ccmisAccountNo: string | null;
  cardProductionRef: string | null;
  cardStatus: string | null;
  activationStatus: string | null;
}
const INITIAL_APPLICATIONS: LOSApplication[] = [
{
  ref: 'LOS-2026-0284',
  date: '24 Jun',
  name: 'Kamran Raza',
  cnic: '42201-9988776-3',
  product: 'Visa Gold',
  channel: 'DSA',
  limit: 'PKR 500,000',
  limitAmount: 500000,
  status: 'Underwriting',
  branch: 'Clifton Branch Karachi',
  officer: 'Bilal Rehman',
  appliedDate: '24 Jun 2026',
  income: 'PKR 120,000/month',
  incomeAmount: 120000,
  employer: 'TechCorp Pvt Ltd',
  employment: 'Salaried',
  docsReceived: 3,
  docsPending: 2,
  ecib: 'Not yet pulled',
  score: null,
  declineReason: null,
  stpProcessed: false,
  stpTimestamp: null,
  approvalStatus: null,
  approvedBy: null,
  approvedDate: null,
  sanctionedLimit: null,
  markupRate: null,
  annualFee: null,
  minPayment: '5% or PKR 500',
  conditions: [],
  uwRecommendation: null,
  dbr: null,
  internalScore: null,
  approvalBand: null,
  handoffStatus: null,
  handoffDate: null,
  handoffBy: null,
  ccmisAccountNo: null,
  cardProductionRef: null,
  cardStatus: null,
  activationStatus: null
},
{
  ref: 'LOS-2026-0283',
  date: '24 Jun',
  name: 'Fareeha Noman',
  cnic: '35202-7766554-1',
  product: 'MC Gold',
  channel: 'Digital',
  limit: 'PKR 300,000',
  limitAmount: 300000,
  status: 'eCIB Pending',
  branch: 'Gulberg Branch Lahore',
  officer: 'Aisha Siddiqui',
  appliedDate: '24 Jun 2026',
  income: 'PKR 85,000/month',
  incomeAmount: 85000,
  employer: 'Noman & Co',
  employment: 'Salaried',
  docsReceived: 5,
  docsPending: 0,
  ecib: 'Consent obtained — pull pending',
  score: null,
  declineReason: null,
  stpProcessed: false,
  stpTimestamp: null,
  approvalStatus: null,
  approvedBy: null,
  approvedDate: null,
  sanctionedLimit: null,
  markupRate: null,
  annualFee: null,
  minPayment: '5% or PKR 500',
  conditions: [],
  uwRecommendation: null,
  dbr: null,
  internalScore: null,
  approvalBand: null,
  handoffStatus: null,
  handoffDate: null,
  handoffBy: null,
  ccmisAccountNo: null,
  cardProductionRef: null,
  cardStatus: null,
  activationStatus: null
},
{
  ref: 'LOS-2026-0282',
  date: '23 Jun',
  name: 'Shahzad Iqbal',
  cnic: '31303-5544332-9',
  product: 'Visa Classic',
  channel: 'Branch',
  limit: 'PKR 100,000',
  limitAmount: 100000,
  status: 'Approval Pending',
  branch: 'Blue Area Branch Islamabad',
  officer: 'Bilal Rehman',
  appliedDate: '23 Jun 2026',
  income: 'PKR 55,000/month',
  incomeAmount: 55000,
  employer: 'Govt of Pakistan',
  employment: 'Salaried',
  docsReceived: 5,
  docsPending: 0,
  ecib: 'Clear',
  score: 680,
  declineReason: null,
  stpProcessed: false,
  stpTimestamp: null,
  approvalStatus: 'Pending — BM Review',
  approvedBy: null,
  approvedDate: null,
  sanctionedLimit: 100000,
  markupRate: '36% p.a.',
  annualFee: 'PKR 1,500',
  minPayment: '5% or PKR 500',
  conditions: [],
  uwRecommendation: 'Approve — within policy, clean eCIB',
  dbr: 22.7,
  internalScore: 61,
  approvalBand: 'Branch Manager (BM)',
  handoffStatus: null,
  handoffDate: null,
  handoffBy: null,
  ccmisAccountNo: null,
  cardProductionRef: null,
  cardStatus: null,
  activationStatus: null
},
{
  ref: 'LOS-2026-0281',
  date: '23 Jun',
  name: 'Mehwish Tariq',
  cnic: '42101-3322110-7',
  product: 'Visa Platinum',
  channel: 'Branch',
  limit: 'PKR 1,500,000',
  limitAmount: 1500000,
  status: 'Approval Pending',
  branch: 'Main Branch Karachi',
  officer: 'Aisha Siddiqui',
  appliedDate: '23 Jun 2026',
  income: 'PKR 320,000/month',
  incomeAmount: 320000,
  employer: 'Engro Corporation',
  employment: 'Salaried',
  docsReceived: 5,
  docsPending: 0,
  ecib: 'Clear',
  score: 780,
  declineReason: null,
  stpProcessed: false,
  stpTimestamp: null,
  approvalStatus: 'Pending — CCH Review',
  approvedBy: null,
  approvedDate: null,
  sanctionedLimit: 1200000,
  markupRate: '30% p.a.',
  annualFee: 'PKR 8,500',
  minPayment: '5% or PKR 500',
  conditions: [],
  uwRecommendation:
  'Approve — limit adjusted to PKR 1.2M based on DBR headroom',
  dbr: 38.4,
  internalScore: 74,
  approvalBand: 'Consumer Credit Head (CCH)',
  handoffStatus: null,
  handoffDate: null,
  handoffBy: null,
  ccmisAccountNo: null,
  cardProductionRef: null,
  cardStatus: null,
  activationStatus: null
},
{
  ref: 'LOS-2026-0280',
  date: '22 Jun',
  name: 'Adnan Sheikh',
  cnic: '35301-1100998-5',
  product: 'Visa Gold',
  channel: 'DSA',
  limit: 'PKR 400,000',
  limitAmount: 400000,
  status: 'Underwriting',
  branch: 'DHA Branch Lahore',
  officer: 'Bilal Rehman',
  appliedDate: '22 Jun 2026',
  income: 'PKR 95,000/month',
  incomeAmount: 95000,
  employer: 'Sheikh Traders',
  employment: 'Self-employed',
  docsReceived: 4,
  docsPending: 1,
  ecib: 'Clear',
  score: 640,
  declineReason: null,
  stpProcessed: false,
  stpTimestamp: null,
  approvalStatus: 'Pending — RCO Review',
  approvedBy: null,
  approvedDate: null,
  sanctionedLimit: 250000,
  markupRate: '33% p.a.',
  annualFee: 'PKR 3,500',
  minPayment: '5% or PKR 500',
  conditions: [
  'International transactions blocked initially',
  'Cash advance not permitted initially',
  'Limit subject to 6-month review'],

  uwRecommendation:
  'Approve with conditions — limit reduced, elevated risk profile',
  dbr: 41.2,
  internalScore: 52,
  approvalBand: 'Regional Credit Officer (RCO)',
  handoffStatus: null,
  handoffDate: null,
  handoffBy: null,
  ccmisAccountNo: null,
  cardProductionRef: null,
  cardStatus: null,
  activationStatus: null
},
{
  ref: 'LOS-2026-0279',
  date: '22 Jun',
  name: 'Sobia Malik',
  cnic: '31201-9988776-3',
  product: 'MC Classic',
  channel: 'Digital',
  limit: 'PKR 150,000',
  limitAmount: 150000,
  status: 'Docs Pending',
  branch: 'F-10 Branch Islamabad',
  officer: 'Aisha Siddiqui',
  appliedDate: '22 Jun 2026',
  income: 'PKR 60,000/month',
  incomeAmount: 60000,
  employer: 'Allied School',
  employment: 'Salaried',
  docsReceived: 2,
  docsPending: 3,
  ecib: 'Not yet pulled',
  score: null,
  declineReason: null,
  stpProcessed: false,
  stpTimestamp: null,
  approvalStatus: null,
  approvedBy: null,
  approvedDate: null,
  sanctionedLimit: null,
  markupRate: null,
  annualFee: null,
  minPayment: '5% or PKR 500',
  conditions: [],
  uwRecommendation: null,
  dbr: null,
  internalScore: null,
  approvalBand: null,
  handoffStatus: null,
  handoffDate: null,
  handoffBy: null,
  ccmisAccountNo: null,
  cardProductionRef: null,
  cardStatus: null,
  activationStatus: null
},
{
  ref: 'LOS-2026-0278',
  date: '21 Jun',
  name: 'Tariq Jameel',
  cnic: '42301-7766554-1',
  product: 'Visa Gold',
  channel: 'Branch',
  limit: 'PKR 600,000',
  limitAmount: 600000,
  status: 'Approved',
  branch: 'Saddar Branch Karachi',
  officer: 'Bilal Rehman',
  appliedDate: '21 Jun 2026',
  income: 'PKR 140,000/month',
  incomeAmount: 140000,
  employer: 'Jameel Industries',
  employment: 'Self-employed',
  docsReceived: 5,
  docsPending: 0,
  ecib: 'Clear',
  score: 710,
  declineReason: null,
  stpProcessed: false,
  stpTimestamp: null,
  approvalStatus: 'Approved',
  approvedBy: 'Farrukh Ansari (ACH)',
  approvedDate: '23 Jun 2026',
  sanctionedLimit: 600000,
  markupRate: '33% p.a.',
  annualFee: 'PKR 3,500',
  minPayment: '5% or PKR 500',
  conditions: [],
  uwRecommendation: 'Approve — full limit supportable, strong income profile',
  dbr: 30.0,
  internalScore: 68,
  approvalBand: 'Area Credit Head (ACH)',
  handoffStatus: 'Handoff Complete',
  handoffDate: '23 Jun 2026',
  handoffBy: 'System Auto',
  ccmisAccountNo: 'CC-2026-14278',
  cardProductionRef: 'CPO-2026-0504',
  cardStatus: 'Ordered',
  activationStatus: 'Pending Activation'
},
{
  ref: 'LOS-2026-0277',
  date: '21 Jun',
  name: 'Huma Baig',
  cnic: '35401-5544332-9',
  product: 'Visa Classic',
  channel: 'DSA',
  limit: 'PKR 100,000',
  limitAmount: 100000,
  status: '⚡ STP Approved',
  branch: 'Model Town Branch Lahore',
  officer: 'Aisha Siddiqui',
  appliedDate: '21 Jun 2026',
  income: 'PKR 48,000/month',
  incomeAmount: 48000,
  employer: 'Punjab Govt Hospital',
  employment: 'Salaried',
  docsReceived: 5,
  docsPending: 0,
  ecib: 'Clear',
  score: 655,
  declineReason: null,
  stpProcessed: true,
  stpTimestamp: '21 Jun 2026 — 3 min 48 sec',
  approvalStatus: 'Approved',
  approvedBy: 'System Auto (STP)',
  approvedDate: '21 Jun 2026',
  sanctionedLimit: 100000,
  markupRate: '36% p.a.',
  annualFee: 'PKR 1,500',
  minPayment: '5% or PKR 500',
  conditions: [],
  uwRecommendation: 'Auto-approved via STP — all thresholds met',
  dbr: 22.7,
  internalScore: 61,
  approvalBand: 'Branch Manager (BM)',
  handoffStatus: 'Handoff Complete',
  handoffDate: '22 Jun 2026',
  handoffBy: 'System Auto',
  ccmisAccountNo: 'CC-2026-14277',
  cardProductionRef: 'CPO-2026-0501',
  cardStatus: 'In Production',
  activationStatus: 'Pending Activation'
},
{
  ref: 'LOS-2026-0276',
  date: '20 Jun',
  name: 'Imran Siddiqui',
  cnic: '31101-3322110-7',
  product: 'MC Gold',
  channel: 'Branch',
  limit: 'PKR 350,000',
  limitAmount: 350000,
  status: 'Declined',
  branch: 'G-9 Branch Islamabad',
  officer: 'Bilal Rehman',
  appliedDate: '20 Jun 2026',
  income: 'PKR 75,000/month',
  incomeAmount: 75000,
  employer: 'Private Limited',
  employment: 'Salaried',
  docsReceived: 5,
  docsPending: 0,
  ecib: 'Adverse — 60+ DPD at Bank Alfalah',
  score: 420,
  declineReason: 'eCIB adverse — existing delinquency at another bank',
  stpProcessed: false,
  stpTimestamp: null,
  approvalStatus: 'Declined',
  approvedBy: null,
  approvedDate: '20 Jun 2026',
  sanctionedLimit: null,
  markupRate: null,
  annualFee: null,
  minPayment: '5% or PKR 500',
  conditions: [],
  uwRecommendation: null,
  dbr: null,
  internalScore: null,
  approvalBand: null,
  handoffStatus: null,
  handoffDate: null,
  handoffBy: null,
  ccmisAccountNo: null,
  cardProductionRef: null,
  cardStatus: null,
  activationStatus: null
},
{
  ref: 'LOS-2026-0275',
  date: '20 Jun',
  name: 'Zainab Rehman',
  cnic: '42401-1100998-5',
  product: 'Visa Platinum',
  channel: 'Digital',
  limit: 'PKR 2,000,000',
  limitAmount: 2000000,
  status: 'Pending Activation',
  branch: 'Clifton Branch Karachi',
  officer: 'Aisha Siddiqui',
  appliedDate: '20 Jun 2026',
  income: 'PKR 450,000/month',
  incomeAmount: 450000,
  employer: 'Rehman Holdings',
  employment: 'Self-employed',
  docsReceived: 5,
  docsPending: 0,
  ecib: 'Clear',
  score: 810,
  declineReason: null,
  stpProcessed: true,
  stpTimestamp: '20 Jun 2026 — 4 min 12 sec',
  approvalStatus: 'Approved',
  approvedBy: 'System Auto (STP)',
  approvedDate: '20 Jun 2026',
  sanctionedLimit: 2000000,
  markupRate: '30% p.a.',
  annualFee: 'PKR 8,500',
  minPayment: '5% or PKR 500',
  conditions: [],
  uwRecommendation: 'Auto-approved via STP',
  dbr: 28.0,
  internalScore: 81,
  approvalBand: 'Consumer Credit Head (CCH)',
  handoffStatus: 'Handoff Complete',
  handoffDate: '20 Jun 2026',
  handoffBy: 'System Auto',
  ccmisAccountNo: 'CC-2026-14275',
  cardProductionRef: 'CPO-2026-0498',
  cardStatus: 'In Transit',
  activationStatus: 'Pending Activation'
}];

interface LOSContextType {
  applications: LOSApplication[];
  updateApplication: (ref: string, updates: Partial<LOSApplication>) => void;
  addApplication: (app: LOSApplication) => void;
  getApplication: (ref: string) => LOSApplication | undefined;
  // Derived
  pendingApproval: LOSApplication[];
  handoffReady: LOSApplication[];
  inPipeline: LOSApplication[];
}
const LOSContext = createContext<LOSContextType | null>(null);
export function LosDataProvider({ children }: {children: React.ReactNode;}) {
  const [applications, setApplications] =
  useState<LOSApplication[]>(INITIAL_APPLICATIONS);
  const updateApplication = (ref: string, updates: Partial<LOSApplication>) => {
    setApplications((prev) =>
    prev.map((a) =>
    a.ref === ref ?
    {
      ...a,
      ...updates
    } :
    a
    )
    );
  };
  const addApplication = (app: LOSApplication) => {
    setApplications((prev) => [app, ...prev]);
  };
  const getApplication = (ref: string) =>
  applications.find((a) => a.ref === ref);
  const pendingApproval = applications.filter((a) =>
  a.approvalStatus?.includes('Pending')
  );
  const handoffReady = applications.filter(
    (a) =>
    a.approvalStatus === 'Approved' && a.handoffStatus !== 'Handoff Complete'
  );
  const inPipeline = applications.filter(
    (a) => !['Declined'].includes(a.status)
  );
  return (
    <LOSContext.Provider
      value={{
        applications,
        updateApplication,
        addApplication,
        getApplication,
        pendingApproval,
        handoffReady,
        inPipeline
      }}>
      
      {children}
    </LOSContext.Provider>);

}
export function useLosData() {
  const ctx = useContext(LOSContext);
  if (!ctx) throw new Error('useLosData must be used inside LosDataProvider');
  return ctx;
}