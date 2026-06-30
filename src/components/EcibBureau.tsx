import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Shield,
  FileText,
  User,
  CreditCard,
  DollarSign } from
'lucide-react';
// Applications flow into this module from
// Document Management when status = eCIB Pending.
// In production this would be an API call.
// Here we derive eligible applications as those
// with ecibStatus = 'Pending' or already pulled.
const getEcibStatusFromPipelineStatus = (pipelineStatus: string): string => {
  if (pipelineStatus === 'eCIB Pending') return 'Pending';
  return '';
};
// This array represents applications that have
// completed Document Management and entered
// the eCIB stage. Any application in the
// Pipeline Dashboard with status 'eCIB Pending'
// should have a corresponding entry here.
// Status is driven by ecibStatus field:
//   'Pending' — pull not yet run
//   'Clear' — no adverse flags
//   'Review' — manual assessment needed
//   'Adverse' — automatic decline triggered
// --- DATA ---
const INITIAL_APPLICATIONS = [
{
  ref: 'LOS-2026-0282',
  name: 'Shahzad Iqbal',
  cnic: '31303-5544332-9',
  product: 'Visa Classic',
  limitRequested: 100000,
  employmentType: 'Salaried',
  employer: 'Govt of Pakistan',
  monthlyIncome: 55000,
  channel: 'Branch',
  officer: 'Bilal Rehman',
  consentOnFile: true,
  consentDate: '23 Jun 2026',
  ecibStatus: 'Clear',
  ecibPulledOn: '23 Jun 2026 03:15 PM',
  ecibPulledBy: 'System Auto',
  ecibScore: 680,
  ecibRef: 'ECIB-2026-KHI-44821',
  totalExistingObligations: 12000,
  existingFacilities: [
  {
    bank: 'Bank Alfalah',
    type: 'Personal Loan',
    limit: 200000,
    outstanding: 48000,
    emi: 6000,
    dpd: 0,
    status: 'Regular',
    openedDate: 'Mar 2024'
  },
  {
    bank: 'HBL',
    type: 'Credit Card',
    limit: 50000,
    outstanding: 18000,
    emi: 0,
    dpd: 0,
    status: 'Regular',
    openedDate: 'Jan 2023'
  }],

  settledFacilities: [],
  writtenOffFacilities: [],
  recentEnquiries: 2,
  adverseFlags: [],
  recommendation: 'Clear — proceed to underwriting',
  recommendationColor: '#10b981'
},
{
  ref: 'LOS-2026-0281',
  name: 'Mehwish Tariq',
  cnic: '42101-3322110-7',
  product: 'Visa Platinum',
  limitRequested: 1500000,
  employmentType: 'Salaried',
  employer: 'Engro Corporation',
  monthlyIncome: 320000,
  channel: 'Branch',
  officer: 'Aisha Siddiqui',
  consentOnFile: true,
  consentDate: '23 Jun 2026',
  ecibStatus: 'Clear',
  ecibPulledOn: '24 Jun 2026 09:00 AM',
  ecibPulledBy: 'System Auto',
  ecibScore: 780,
  ecibRef: 'ECIB-2026-KHI-44830',
  totalExistingObligations: 85000,
  existingFacilities: [
  {
    bank: 'MCB',
    type: 'Car Finance',
    limit: 2500000,
    outstanding: 980000,
    emi: 55000,
    dpd: 0,
    status: 'Regular',
    openedDate: 'Jun 2022'
  },
  {
    bank: 'UBL',
    type: 'Credit Card',
    limit: 500000,
    outstanding: 120000,
    emi: 0,
    dpd: 0,
    status: 'Regular',
    openedDate: 'Apr 2021'
  },
  {
    bank: 'Standard Chartered',
    type: 'Credit Card',
    limit: 800000,
    outstanding: 310000,
    emi: 0,
    dpd: 0,
    status: 'Regular',
    openedDate: 'Aug 2020'
  }],

  settledFacilities: [],
  writtenOffFacilities: [],
  recentEnquiries: 1,
  adverseFlags: [],
  recommendation: 'Clear — proceed to underwriting',
  recommendationColor: '#10b981'
},
{
  ref: 'LOS-2026-0280',
  name: 'Adnan Sheikh',
  cnic: '35301-1100998-5',
  product: 'Visa Gold',
  limitRequested: 400000,
  employmentType: 'Self-Employed',
  employer: 'Sheikh Traders',
  monthlyIncome: 95000,
  channel: 'DSA',
  officer: 'Bilal Rehman',
  consentOnFile: true,
  consentDate: '22 Jun 2026',
  ecibStatus: 'Review',
  ecibPulledOn: '23 Jun 2026 10:30 AM',
  ecibPulledBy: 'System Auto',
  ecibScore: 540,
  ecibRef: 'ECIB-2026-LHE-44801',
  totalExistingObligations: 42000,
  existingFacilities: [
  {
    bank: 'Faysal Bank',
    type: 'Business Finance',
    limit: 1000000,
    outstanding: 620000,
    emi: 38000,
    dpd: 0,
    status: 'Regular',
    openedDate: 'Jan 2023'
  },
  {
    bank: 'Meezan Bank',
    type: 'Credit Card',
    limit: 100000,
    outstanding: 94000,
    emi: 0,
    dpd: 29,
    status: 'Late — 30-59 DPD',
    openedDate: 'Mar 2022'
  }],

  settledFacilities: [
  {
    bank: 'Allied Bank',
    type: 'Personal Loan',
    settledAmount: 80000,
    settledDate: 'Dec 2023',
    originalAmount: 150000,
    note: 'Settled at discount — eCIB flagged'
  }],

  writtenOffFacilities: [],
  recentEnquiries: 4,
  adverseFlags: [
  'Credit card at Meezan Bank — 29 DPD (borderline)',
  'Previous settlement at Allied Bank — Dec 2023',
  '4 bureau enquiries in last 90 days — elevated credit seeking'],

  recommendation: 'Manual review required — senior underwriter',
  recommendationColor: '#dd6b20'
},
{
  ref: 'LOS-2026-0276',
  name: 'Imran Siddiqui',
  cnic: '31101-3322110-7',
  product: 'MC Gold',
  limitRequested: 350000,
  employmentType: 'Salaried',
  employer: 'Private Limited',
  monthlyIncome: 75000,
  channel: 'Branch',
  officer: 'Bilal Rehman',
  consentOnFile: true,
  consentDate: '20 Jun 2026',
  ecibStatus: 'Adverse',
  ecibPulledOn: '20 Jun 2026 02:45 PM',
  ecibPulledBy: 'System Auto',
  ecibScore: 420,
  ecibRef: 'ECIB-2026-ISB-44780',
  totalExistingObligations: 68000,
  existingFacilities: [
  {
    bank: 'Bank Alfalah',
    type: 'Credit Card',
    limit: 200000,
    outstanding: 198000,
    emi: 0,
    dpd: 62,
    status: '60-89 DPD',
    openedDate: 'Feb 2021'
  },
  {
    bank: 'HBL',
    type: 'Personal Loan',
    limit: 500000,
    outstanding: 312000,
    emi: 28000,
    dpd: 0,
    status: 'Regular',
    openedDate: 'Sep 2022'
  }],

  settledFacilities: [],
  writtenOffFacilities: [
  {
    bank: 'JS Bank',
    type: 'Credit Card',
    writtenOffAmount: 85000,
    writtenOffDate: 'Jun 2022',
    note: 'Written off — account never recovered'
  }],

  recentEnquiries: 6,
  adverseFlags: [
  'Write-off at JS Bank — Jun 2022 (automatic decline trigger)',
  'Credit card at Bank Alfalah — 62 DPD (active default)',
  '6 bureau enquiries in 90 days — high credit seeking'],

  recommendation: 'Automatic decline — write-off history',
  recommendationColor: '#e53e3e'
},
{
  ref: 'LOS-2026-0278',
  name: 'Tariq Jameel',
  cnic: '42301-7766554-1',
  product: 'Visa Gold',
  limitRequested: 600000,
  employmentType: 'Self-Employed',
  employer: 'Jameel Industries',
  monthlyIncome: 140000,
  channel: 'Branch',
  officer: 'Bilal Rehman',
  consentOnFile: true,
  consentDate: '21 Jun 2026',
  ecibStatus: 'Pending',
  ecibPulledOn: null,
  ecibPulledBy: null,
  ecibScore: null,
  ecibRef: null,
  totalExistingObligations: 0,
  existingFacilities: [],
  settledFacilities: [],
  writtenOffFacilities: [],
  recentEnquiries: 0,
  adverseFlags: [],
  recommendation: 'eCIB pull required',
  recommendationColor: '#8faaa5'
}];

// --- COMPONENTS ---
export function EcibBureau({
  setActiveModule


}: {setActiveModule: (m: string) => void;}) {
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRef, setSelectedRef] = useState('LOS-2026-0280');
  const [pulling, setPulling] = useState(false);
  const [pullProgress, setPullProgress] = useState(0);
  const [pullText, setPullText] = useState('Connecting to SBP eCIB system...');
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'info' | 'error';
  } | null>(null);
  const [modalState, setModalState] = useState<{
    type: 'release' | 'refer' | 'override' | 'decline';
    app: any;
  } | null>(null);
  const showToast = (
  message: string,
  type: 'success' | 'info' | 'error' = 'success') =>
  {
    setToast({
      message,
      type
    });
    setTimeout(() => setToast(null), 4000);
  };
  const filteredApps = useMemo(() => {
    return applications.filter(
      (app) =>
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.ref.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.cnic.includes(searchQuery)
    );
  }, [applications, searchQuery]);
  const selectedApp =
  applications.find((a) => a.ref === selectedRef) || applications[0];
  const handlePullReport = () => {
    setPulling(true);
    setPullProgress(0);
    setPullText('Connecting to SBP eCIB system...');
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setPullProgress(progress);
      if (progress === 40) setPullText('Retrieving credit history...');
      if (progress === 80) setPullText('Processing report...');
      if (progress >= 100) {
        clearInterval(interval);
        setPulling(false);
        // Simulate pull for Tariq Jameel
        if (selectedApp.ref === 'LOS-2026-0278') {
          setApplications((apps) =>
          apps.map((app) => {
            if (app.ref === 'LOS-2026-0278') {
              return {
                ...app,
                ecibStatus: 'Clear',
                ecibScore: 710,
                ecibRef: 'ECIB-2026-KHI-44855',
                ecibPulledOn: new Date().toLocaleString('en-PK', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: true
                }),
                ecibPulledBy: 'Soban.Najam1',
                totalExistingObligations: 42000,
                existingFacilities: [
                {
                  bank: 'Habib Bank',
                  type: 'Car Finance',
                  limit: 1800000,
                  outstanding: 980000,
                  emi: 42000,
                  dpd: 0,
                  status: 'Regular',
                  openedDate: 'Jan 2024'
                }],

                recommendation: 'Clear — proceed to underwriting',
                recommendationColor: '#10b981'
              };
            }
            return app;
          })
          );
          showToast(
            'eCIB report retrieved — ECIB-2026-KHI-44855 — Score: 710 — Clear'
          );
        }
      }
    }, 125); // 2.5s total
  };
  const handleAction = (
  action: 'release' | 'refer' | 'override' | 'decline',
  ref: string,
  extraData?: any) =>
  {
    setApplications((apps) => apps.filter((a) => a.ref !== ref));
    setModalState(null);
    if (action === 'release')
    showToast(
      `Released to underwriting — ${ref} — assigned to ${extraData.underwriter}`
    );
    if (action === 'refer')
    showToast(`Referred to ACH for manual review — ${ref}`);
    if (action === 'override')
    showToast(
      `Override applied — ${ref} — released to underwriting — CCO ref ${extraData.ccoRef} on record`
    );
    if (action === 'decline')
    showToast(
      `Application declined — ${ref} — decline letter queued — cooling period applied until ${new Date(
        Date.now() + 31536000000
      ).toLocaleDateString('en-PK', {
        month: 'short',
        year: 'numeric'
      })}`
    );
    // Select next available
    const nextApp = applications.find((a) => a.ref !== ref);
    if (nextApp) setSelectedRef(nextApp.ref);
  };
  const getScoreBand = (score: number | null) => {
    if (!score)
    return {
      label: 'Pending',
      color: '#8faaa5',
      bg: '#f0f2f5'
    };
    if (score >= 750)
    return {
      label: 'Excellent',
      color: '#10b981',
      bg: '#d1fae5'
    };
    if (score >= 650)
    return {
      label: 'Good',
      color: '#00c996',
      bg: '#ccf4ea'
    };
    if (score >= 550)
    return {
      label: 'Fair',
      color: '#d97706',
      bg: '#fef3c7'
    };
    if (score >= 450)
    return {
      label: 'Weak',
      color: '#ea580c',
      bg: '#ffedd5'
    };
    return {
      label: 'Poor',
      color: '#e53e3e',
      bg: '#fee2e2'
    };
  };
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Clear':
        return (
          <span className="px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">
            ✓ Clear
          </span>);

      case 'Review':
        return (
          <span className="px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-700">
            ⚠ Review
          </span>);

      case 'Adverse':
        return (
          <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-700">
            ✗ Adverse
          </span>);

      case 'Pending':
        return (
          <span className="px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
            ⏳ Pending
          </span>);

      default:
        return null;
    }
  };
  const formatMoney = (val: number) =>
  new Intl.NumberFormat('en-PK').format(val);
  return (
    <div className="flex flex-col h-full">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#1a2e35] mb-2">
          eCIB & Bureau
        </h1>
        <p className="text-sm text-[#4a7a72] max-w-3xl leading-relaxed">
          State Bank of Pakistan credit bureau checks for all applications
          cleared from Document Management. eCIB pull requires signed applicant
          consent on file. Results determine automatic decline, manual review,
          or clearance to Credit Underwriting. Mandatory per SBP BPRD Circular
          No. 06 of 2018.
        </p>
      </div>

      {/* KPI TILES */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#00c996]">
          <div className="text-3xl font-bold text-[#1a2e35]">
            {applications.length}
          </div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Applications in eCIB Stage
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Released from Document Management
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#10b981]">
          <div className="text-3xl font-bold text-[#1a2e35]">
            {applications.filter((a) => a.ecibStatus === 'Clear').length}
          </div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Clear — Proceed to Underwriting
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">No adverse flags</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#d97706]">
          <div className="text-3xl font-bold text-[#1a2e35]">
            {applications.filter((a) => a.ecibStatus === 'Review').length}
          </div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Manual Review Required
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Senior underwriter attention
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#e53e3e]">
          <div className="text-3xl font-bold text-[#1a2e35]">
            {applications.filter((a) => a.ecibStatus === 'Adverse').length}
          </div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Automatic Decline
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Write-off or active default detected
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#ea580c]">
          <div className="text-3xl font-bold text-[#1a2e35]">
            {applications.filter((a) => a.ecibStatus === 'Pending').length}
          </div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            eCIB Pull Pending
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Consent verified — pull not yet run
          </div>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="flex flex-1 min-h-0 gap-6">
        {/* LEFT PANEL: QUEUE */}
        <div className="w-[38%] flex flex-col bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-[#1a2e35]">Bureau Queue</h2>
              <span className="bg-[#00c996] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {filteredApps.length}
              </span>
            </div>
          </div>
          <div className="p-3 border-b border-gray-200">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={16} />
              
              <input
                type="text"
                placeholder="Search name, ref, CNIC..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#00c996] focus:ring-1 focus:ring-[#00c996]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)} />
              
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {filteredApps.map((app) => {
              const isActive = app.ref === selectedRef;
              const scoreBand = getScoreBand(app.ecibScore);
              return (
                <div
                  key={app.ref}
                  onClick={() => setSelectedRef(app.ref)}
                  className={`p-[12px_14px] mb-[8px] rounded-[8px] border cursor-pointer transition-colors ${isActive ? 'bg-[rgba(0,201,150,0.04)] border-l-[3px] border-l-[#00c996] border-[#e8f0ee]' : 'bg-white border-[#e8f0ee] hover:bg-[rgba(0,201,150,0.02)] border-l-[3px] border-l-transparent'}`}>
                  
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[10px] text-gray-500">{app.ref}</span>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                      {app.channel}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[13px] font-bold text-[#1a2e35]">
                      {app.name}
                    </span>
                    {getStatusBadge(app.ecibStatus)}
                  </div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] text-gray-500">
                      {app.product}
                    </span>
                    <span className="text-[11px] font-medium text-gray-700">
                      PKR {formatMoney(app.limitRequested)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {app.ecibScore ?
                    <>
                        <span
                        className="text-[20px] font-bold"
                        style={{
                          color: scoreBand.color
                        }}>
                        
                          {app.ecibScore}
                        </span>
                        <span
                        className="text-[10px] font-medium px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: scoreBand.bg,
                          color: scoreBand.color
                        }}>
                        
                          {scoreBand.label}
                        </span>
                      </> :

                    <span className="text-[20px] font-bold text-[#8faaa5]">
                        —
                      </span>
                    }
                  </div>
                  {app.adverseFlags.length > 0 &&
                  <div className="mt-2 text-[10px] px-[8px] py-[4px] rounded-[4px] bg-[rgba(229,62,62,0.08)] text-[#e53e3e] flex items-center gap-1.5">
                      <AlertTriangle size={12} />
                      <span className="font-medium">
                        ⚠ {app.adverseFlags.length} adverse flag(s)
                      </span>
                    </div>
                  }
                </div>);

            })}
            {filteredApps.length === 0 &&
            <div className="text-center py-8 text-gray-500 text-sm">
                No applications found.
              </div>
            }
          </div>
        </div>

        {/* RIGHT PANEL: DETAIL */}
        {!selectedApp &&
        applications.filter((a) => a.ecibStatus === 'Pending').length > 0 &&
        <div className="w-[62%] flex flex-col">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-amber-800 text-sm font-medium shadow-sm">
                {applications.filter((a) => a.ecibStatus === 'Pending').length}{' '}
                application(s) awaiting eCIB pull. Select from the queue to
                proceed.
              </div>
            </div>
        }

        {!selectedApp && applications.length === 0 &&
        <div className="w-[62%] flex flex-col items-center justify-center bg-white rounded-lg border border-gray-200 shadow-sm p-10 text-center">
            <Shield size={48} className="text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-[#1a2e35] mb-2">
              No applications in eCIB queue.
            </h3>
            <p className="text-sm text-gray-500 mb-6 max-w-sm">
              Applications appear here automatically once Document Management is
              complete.
            </p>
            <button
            onClick={() => setActiveModule('docs')}
            className="bg-[#00c996] hover:bg-[#00b386] text-white px-4 py-2 rounded-md font-medium text-sm transition-colors flex items-center gap-2">
            
              Go to Document Management <ChevronRight size={16} />
            </button>
          </div>
        }

        {selectedApp &&
        <div className="w-[62%] flex flex-col bg-gray-50 rounded-lg border border-gray-200 shadow-sm overflow-hidden relative">
            {/* Detail Header */}
            <div className="p-[18px] border-b border-[#e8f0ee] bg-white relative">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-semibold bg-gray-200 text-gray-700 px-2 py-0.5 rounded">
                  {selectedApp.ref}
                </span>
                <span className="text-xs font-semibold bg-gray-200 text-gray-700 px-2 py-0.5 rounded">
                  {selectedApp.product}
                </span>
                <span className="text-xs font-semibold bg-gray-200 text-gray-700 px-2 py-0.5 rounded">
                  {selectedApp.channel}
                </span>
              </div>
              <h2 className="text-[18px] font-[700] text-[#1a2e35] mb-2">
                {selectedApp.name}
              </h2>
              <div className="text-[11px] text-[#8faaa5] flex items-center gap-2">
                <span>Officer: {selectedApp.officer}</span>
                <span>|</span>
                <span>Report Ref: {selectedApp.ecibRef || '—'}</span>
                <span>|</span>
                <span>
                  Pulled:{' '}
                  {selectedApp.ecibPulledOn ?
                `${selectedApp.ecibPulledOn} by ${selectedApp.ecibPulledBy}` :
                '—'}
                </span>
              </div>
              <div className="absolute top-[18px] right-[18px]">
                {selectedApp.ecibStatus === 'Pending' &&
              <button
                onClick={handlePullReport}
                disabled={
                pulling || selectedApp.writtenOffFacilities?.length > 0
                }
                className="bg-[#00c996] hover:bg-[#00b386] text-white px-4 py-2 rounded-md font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                
                    Pull eCIB Report
                  </button>
              }
                {selectedApp.ecibStatus === 'Clear' &&
              <button
                onClick={() =>
                setModalState({
                  type: 'release',
                  app: selectedApp
                })
                }
                disabled={selectedApp.writtenOffFacilities?.length > 0}
                className="bg-[#00c996] hover:bg-[#00b386] text-white px-4 py-2 rounded-md font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                
                    Release to Underwriting
                  </button>
              }
                {selectedApp.ecibStatus === 'Review' &&
              <button
                onClick={() =>
                setModalState({
                  type: 'refer',
                  app: selectedApp
                })
                }
                disabled={selectedApp.writtenOffFacilities?.length > 0}
                className="bg-[#d97706] hover:bg-[#b45309] text-white px-4 py-2 rounded-md font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                
                    Refer to Senior Underwriter
                  </button>
              }
                {selectedApp.ecibStatus === 'Adverse' &&
              <button
                onClick={() =>
                setModalState({
                  type: 'decline',
                  app: selectedApp
                })
                }
                disabled={selectedApp.writtenOffFacilities?.length > 0}
                className="bg-[#e53e3e] hover:bg-[#c53030] text-white px-4 py-2 rounded-md font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                
                    Initiate Decline
                  </button>
              }
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {/* SECTION 1: eCIB Score Card */}
              {selectedApp.ecibStatus !== 'Pending' &&
            <div className="p-[16px_18px] mb-[12px] border border-[rgba(0,201,150,0.13)] rounded-[8px] bg-white">
                  <h3 className="text-[11px] font-[600] text-[#8faaa5] uppercase tracking-[0.06em] mb-[12px] pb-[8px] border-b border-[#f0f2f5]">
                    eCIB Score Card
                  </h3>
                  <div className="grid grid-cols-3 gap-6">
                    {/* Col 1: Score */}
                    <div className="pr-6 border-r border-gray-100">
                      <div className="text-center">
                        <div
                      className="text-[44px] font-[800] leading-none mb-1"
                      style={{
                        color: getScoreBand(selectedApp.ecibScore).color
                      }}>
                      
                          {selectedApp.ecibScore}
                        </div>
                        <div
                      className="text-[12px] font-[600] mb-4"
                      style={{
                        color: getScoreBand(selectedApp.ecibScore).color
                      }}>
                      
                          {getScoreBand(selectedApp.ecibScore).label}
                        </div>

                        {/* Score Bar */}
                        <div className="relative w-full mb-1">
                          <div
                        className="h-[6px] rounded-[3px] w-full overflow-hidden"
                        style={{
                          background:
                          'linear-gradient(90deg, #e53e3e 0%, #e53e3e 22%, #ea580c 22%, #ea580c 36%, #dd6b20 36%, #dd6b20 50%, #00c996 50%, #00c996 72%, #10b981 72%, #10b981 100%)'
                        }}>
                      </div>
                          <div
                        className="absolute top-[-3px] w-[10px] h-[12px] bg-white border border-gray-300 rounded-full shadow-sm"
                        style={{
                          left: `calc(${Math.max(0, Math.min(100, (selectedApp.ecibScore! - 300) / 550 * 100))}% - 5px)`
                        }}>
                      </div>
                        </div>
                        <div className="flex justify-between text-[9px] text-[#8faaa5]">
                          <span>300</span>
                          <span>850</span>
                        </div>
                      </div>
                    </div>

                    {/* Col 2: Obligations */}
                    <div className="pr-6 border-r border-gray-100 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-gray-500">
                          Total Facilities
                        </span>
                        <span className="text-[13px] font-medium text-gray-900">
                          {selectedApp.existingFacilities.length}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-gray-500">
                          Total Outstanding
                        </span>
                        <span className="text-[13px] font-medium text-gray-900">
                          PKR{' '}
                          {formatMoney(
                        selectedApp.existingFacilities.reduce(
                          (sum, f) => sum + f.outstanding,
                          0
                        )
                      )}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-gray-500">
                          Monthly Obligations
                        </span>
                        <span className="text-[13px] font-medium text-gray-900">
                          PKR{' '}
                          {formatMoney(selectedApp.totalExistingObligations)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-gray-500">
                          Net Income
                        </span>
                        <span className="text-[13px] font-medium text-gray-900">
                          PKR {formatMoney(selectedApp.monthlyIncome)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-gray-50">
                        <span className="text-[10px] text-gray-500">
                          Existing DBR
                        </span>
                        <span
                      className={`text-[13px] font-bold ${selectedApp.totalExistingObligations / selectedApp.monthlyIncome < 0.3 ? 'text-green-600' : selectedApp.totalExistingObligations / selectedApp.monthlyIncome <= 0.4 ? 'text-amber-600' : 'text-red-600'}`}>
                      
                          {(
                      selectedApp.totalExistingObligations /
                      selectedApp.monthlyIncome *
                      100).
                      toFixed(1)}
                          %
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-gray-500">
                          Available Headroom
                        </span>
                        <span className="text-[13px] font-medium text-gray-900">
                          PKR{' '}
                          {formatMoney(
                        selectedApp.monthlyIncome * 0.5 -
                        selectedApp.totalExistingObligations
                      )}
                        </span>
                      </div>
                    </div>

                    {/* Col 3: Bureau Checks */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          {selectedApp.recentEnquiries <= 4 ?
                      <CheckCircle size={14} className="text-green-500" /> :

                      <AlertTriangle
                        size={14}
                        className="text-amber-500" />

                      }
                          <span className="text-[11px] text-gray-700">
                            Recent Enquiries (90 days)
                          </span>
                        </div>
                        <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${selectedApp.recentEnquiries <= 4 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      
                          {selectedApp.recentEnquiries}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <CheckCircle size={14} className="text-green-500" />
                          <span className="text-[11px] text-gray-700">
                            NADRA Verified
                          </span>
                        </div>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-green-100 text-green-700">
                          Yes
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          {selectedApp.writtenOffFacilities.length > 0 ?
                      <XCircle size={14} className="text-red-500" /> :

                      <CheckCircle size={14} className="text-green-500" />
                      }
                          <span className="text-[11px] text-gray-700">
                            UNSC / Proscribed
                          </span>
                        </div>
                        <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${selectedApp.writtenOffFacilities.length > 0 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      
                          {selectedApp.writtenOffFacilities.length > 0 ?
                      'Match' :
                      'Clear'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <CheckCircle size={14} className="text-green-500" />
                          <span className="text-[11px] text-gray-700">
                            PEP Status
                          </span>
                        </div>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-green-100 text-green-700">
                          Clear
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
            }

              {/* SECTION 2: Active Facilities */}
              {selectedApp.ecibStatus !== 'Pending' &&
            <div className="p-[16px_18px] mb-[12px] border border-[rgba(0,201,150,0.13)] rounded-[8px] bg-white">
                  <h3 className="text-[11px] font-[600] text-[#8faaa5] uppercase tracking-[0.06em] mb-[12px] pb-[8px] border-b border-[#f0f2f5]">
                    Active Facilities
                  </h3>
                  {selectedApp.existingFacilities.length > 0 ?
              <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr>
                            <th className="w-[25%] text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee]">
                              Bank
                            </th>
                            <th className="w-[18%] text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee]">
                              Type
                            </th>
                            <th className="w-[14%] text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee] text-right">
                              Limit
                            </th>
                            <th className="w-[14%] text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee] text-right">
                              Outstanding
                            </th>
                            <th className="w-[12%] text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee] text-right">
                              EMI
                            </th>
                            <th className="w-[17%] text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee]">
                              Classification
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedApp.existingFacilities.map((f, i) => {
                      let classification = 'Regular';
                      let classColor = 'bg-green-100 text-green-700';
                      if (f.dpd > 0 && f.dpd < 30) {
                        classification = 'OAEM';
                        classColor = 'bg-amber-100 text-amber-700';
                      } else if (f.dpd >= 30 && f.dpd < 90) {
                        classification = 'Substandard';
                        classColor = 'bg-orange-100 text-orange-700';
                      } else if (f.dpd >= 90 && f.dpd < 180) {
                        classification = 'Doubtful';
                        classColor = 'bg-red-100 text-red-700';
                      } else if (f.dpd >= 180) {
                        classification = 'Loss';
                        classColor = 'bg-red-900 text-white';
                      }
                      return (
                        <tr
                          key={i}
                          className={
                          i % 2 === 0 ? 'bg-[#ffffff]' : 'bg-[#f9fbfa]'
                          }>
                          
                                <td className="text-[11px] p-[10px_12px] font-medium text-[#1a2e35]">
                                  {f.bank}
                                </td>
                                <td className="text-[11px] p-[10px_12px] text-gray-600">
                                  {f.type}
                                </td>
                                <td className="text-[11px] p-[10px_12px] text-right text-gray-900">
                                  {formatMoney(f.limit)}
                                </td>
                                <td className="text-[11px] p-[10px_12px] text-right text-gray-900">
                                  {formatMoney(f.outstanding)}
                                </td>
                                <td className="text-[11px] p-[10px_12px] text-right text-gray-900">
                                  {formatMoney(f.emi)}
                                </td>
                                <td className="text-[11px] p-[10px_12px]">
                                  <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${classColor}`}>
                              
                                    {classification}
                                  </span>
                                </td>
                              </tr>);

                    })}
                        </tbody>
                        <tfoot>
                          <tr className="bg-[#f9fbfa] border-t-[2px] border-[#e8f0ee]">
                            <td
                        colSpan={2}
                        className="text-[11px] font-[600] p-[10px_12px] text-right text-[#1a2e35]">
                        
                              Total:
                            </td>
                            <td className="text-[11px] font-[600] p-[10px_12px] text-right text-[#1a2e35]">
                              {formatMoney(
                          selectedApp.existingFacilities.reduce(
                            (s, f) => s + f.limit,
                            0
                          )
                        )}
                            </td>
                            <td className="text-[11px] font-[600] p-[10px_12px] text-right text-[#1a2e35]">
                              {formatMoney(
                          selectedApp.existingFacilities.reduce(
                            (s, f) => s + f.outstanding,
                            0
                          )
                        )}
                            </td>
                            <td className="text-[11px] font-[600] p-[10px_12px] text-right text-[#1a2e35]">
                              {formatMoney(
                          selectedApp.existingFacilities.reduce(
                            (s, f) => s + f.emi,
                            0
                          )
                        )}
                            </td>
                            <td></td>
                          </tr>
                        </tfoot>
                      </table>
                    </div> :

              <div className="text-center py-4 text-gray-500 text-[11px]">
                      No active credit facilities reported
                    </div>
              }
                </div>
            }

              {/* SECTION 3: Settled Facilities */}
              {selectedApp.ecibStatus !== 'Pending' &&
            selectedApp.settledFacilities.length > 0 &&
            <div className="p-[16px_18px] mb-[12px] border border-[rgba(0,201,150,0.13)] border-l-4 border-l-[#d97706] rounded-[8px] bg-white">
                    <h3 className="text-[11px] font-[600] text-[#8faaa5] uppercase tracking-[0.06em] mb-[12px] pb-[8px] border-b border-[#f0f2f5]">
                      Settled Facilities
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr>
                            <th className="text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee]">
                              Bank
                            </th>
                            <th className="text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee]">
                              Type
                            </th>
                            <th className="text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee] text-right">
                              Original
                            </th>
                            <th className="text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee] text-right">
                              Settled Amount
                            </th>
                            <th className="text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee]">
                              Date
                            </th>
                            <th className="text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee]">
                              Note
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedApp.settledFacilities.map((f, i) =>
                    <tr
                      key={i}
                      className={
                      i % 2 === 0 ? 'bg-[#ffffff]' : 'bg-[#f9fbfa]'
                      }>
                      
                              <td className="text-[11px] p-[10px_12px] font-medium text-[#1a2e35]">
                                {f.bank}
                              </td>
                              <td className="text-[11px] p-[10px_12px] text-gray-600">
                                {f.type}
                              </td>
                              <td className="text-[11px] p-[10px_12px] text-right text-gray-900">
                                {formatMoney(f.originalAmount)}
                              </td>
                              <td className="text-[11px] p-[10px_12px] text-right font-medium text-[#d97706]">
                                {formatMoney(f.settledAmount)}
                              </td>
                              <td className="text-[11px] p-[10px_12px] text-gray-500">
                                {f.settledDate}
                              </td>
                              <td className="text-[11px] p-[10px_12px] text-gray-600">
                                {f.note}
                              </td>
                            </tr>
                    )}
                        </tbody>
                      </table>
                    </div>
                  </div>
            }

              {/* SECTION 4: Written-Off Facilities */}
              {selectedApp.ecibStatus !== 'Pending' &&
            selectedApp.writtenOffFacilities.length > 0 &&
            <div className="p-[16px_18px] mb-[12px] border border-[rgba(0,201,150,0.13)] border-l-4 border-l-[#e53e3e] rounded-[8px] bg-white">
                    <div className="bg-red-50 text-red-800 text-xs font-bold p-3 rounded mb-4 flex items-center gap-2">
                      <AlertTriangle size={14} /> Automatic decline trigger — no
                      exceptions
                    </div>
                    <h3 className="text-[11px] font-[600] text-[#8faaa5] uppercase tracking-[0.06em] mb-[12px] pb-[8px] border-b border-[#f0f2f5]">
                      Written-Off Facilities
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr>
                            <th className="text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee]">
                              Bank
                            </th>
                            <th className="text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee]">
                              Type
                            </th>
                            <th className="text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee] text-right">
                              Written-Off Amount
                            </th>
                            <th className="text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee]">
                              Date
                            </th>
                            <th className="text-[10px] font-[600] text-[#8faaa5] uppercase p-[8px_12px] border-b-[2px] border-[#e8f0ee]">
                              Note
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedApp.writtenOffFacilities.map((f, i) =>
                    <tr
                      key={i}
                      className={
                      i % 2 === 0 ? 'bg-red-50/30' : 'bg-red-50/60'
                      }>
                      
                              <td className="text-[11px] p-[10px_12px] font-bold text-red-900">
                                {f.bank}
                              </td>
                              <td className="text-[11px] p-[10px_12px] text-red-800">
                                {f.type}
                              </td>
                              <td className="text-[11px] p-[10px_12px] text-right font-bold text-red-700">
                                {formatMoney(f.writtenOffAmount)}
                              </td>
                              <td className="text-[11px] p-[10px_12px] text-red-800">
                                {f.writtenOffDate}
                              </td>
                              <td className="text-[11px] p-[10px_12px] text-red-700">
                                {f.note}
                              </td>
                            </tr>
                    )}
                        </tbody>
                      </table>
                    </div>
                  </div>
            }

              {/* SECTION 5: Adverse Flags */}
              {selectedApp.ecibStatus !== 'Pending' &&
            selectedApp.adverseFlags.length > 0 &&
            <div className="p-[16px_18px] mb-[12px] border border-[rgba(0,201,150,0.13)] rounded-[8px] bg-white">
                    <h3 className="text-[11px] font-[600] text-[#8faaa5] uppercase tracking-[0.06em] mb-[12px] pb-[8px] border-b border-[#f0f2f5]">
                      Adverse Flags
                    </h3>
                    <div className="space-y-[6px]">
                      {selectedApp.adverseFlags.map((flag, i) => {
                  const isRed =
                  flag.toLowerCase().includes('write-off') ||
                  flag.toLowerCase().includes('60') ||
                  flag.toLowerCase().includes('90') ||
                  flag.toLowerCase().includes('decline');
                  return (
                    <div
                      key={i}
                      className={`p-[10px_14px] rounded-[6px] flex items-center gap-3 text-[11px] text-[#1a2e35] ${isRed ? 'bg-[rgba(229,62,62,0.06)] border-l-[3px] border-l-[#e53e3e]' : 'bg-[rgba(221,107,32,0.06)] border-l-[3px] border-l-[#dd6b20]'}`}>
                      
                            <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${isRed ? 'bg-red-200 text-red-800' : 'bg-amber-200 text-amber-800'}`}>
                        
                              {i + 1}
                            </div>
                            <div className="font-medium">{flag}</div>
                          </div>);

                })}
                    </div>
                  </div>
            }

              {/* SECTION 6: Action Panel */}
              {selectedApp.ecibStatus !== 'Pending' &&
            <div
              className={`p-[16px_18px] rounded-[8px] border-2 ${selectedApp.ecibStatus === 'Clear' ? 'bg-green-50 border-green-200' : selectedApp.ecibStatus === 'Review' ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200'}`}>
              
                  <h4
                className={`font-bold mb-1 text-[14px] ${selectedApp.ecibStatus === 'Clear' ? 'text-green-800' : selectedApp.ecibStatus === 'Review' ? 'text-amber-800' : 'text-red-800'}`}>
                
                    {selectedApp.ecibStatus === 'Clear' ?
                'Application cleared — all eCIB checks passed' :
                selectedApp.ecibStatus === 'Review' ?
                'Manual review required — senior underwriter' :
                'Automatic decline — write-off history detected'}
                  </h4>
                  <p
                className={`text-[12px] mb-4 ${selectedApp.ecibStatus === 'Clear' ? 'text-green-700' : selectedApp.ecibStatus === 'Review' ? 'text-amber-700' : 'text-red-700'}`}>
                
                    {selectedApp.ecibStatus === 'Clear' ?
                `DBR headroom confirmed: PKR ${formatMoney(selectedApp.monthlyIncome * 0.5 - selectedApp.totalExistingObligations)} available` :
                selectedApp.ecibStatus === 'Review' ?
                'Application requires manual review due to borderline DPDs, high enquiries, or previous settlements.' :
                'Application cannot proceed under standard policy.'}
                  </p>

                  {selectedApp.ecibStatus === 'Clear' &&
              <button
                onClick={() =>
                setModalState({
                  type: 'release',
                  app: selectedApp
                })
                }
                disabled={selectedApp.writtenOffFacilities?.length > 0}
                className="w-full bg-[#00c996] hover:bg-[#00b386] text-white py-2.5 rounded-md font-bold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4">
                
                      Release to Underwriting
                    </button>
              }
                  {selectedApp.ecibStatus === 'Review' &&
              <>
                      <button
                  onClick={() =>
                  setModalState({
                    type: 'refer',
                    app: selectedApp
                  })
                  }
                  disabled={selectedApp.writtenOffFacilities?.length > 0}
                  className="w-full bg-[#d97706] hover:bg-[#b45309] text-white py-2.5 rounded-md font-bold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4">
                  
                        Refer to Senior Underwriter
                      </button>
                      <div className="text-center mt-3">
                        <button
                    onClick={() =>
                    setModalState({
                      type: 'override',
                      app: selectedApp
                    })
                    }
                    disabled={
                    selectedApp.writtenOffFacilities?.length > 0
                    }
                    className="text-xs font-medium text-gray-500 hover:text-gray-700 border border-gray-300 rounded px-3 py-1.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                    
                          Override — Force Clear
                        </button>
                        <div className="text-[10px] text-gray-400 mt-1">
                          For use only with written CCO authorisation
                        </div>
                      </div>
                    </>
              }
                  {selectedApp.ecibStatus === 'Adverse' &&
              <button
                onClick={() =>
                setModalState({
                  type: 'decline',
                  app: selectedApp
                })
                }
                disabled={selectedApp.writtenOffFacilities?.length > 0}
                className="w-full bg-[#e53e3e] hover:bg-[#c53030] text-white py-2.5 rounded-md font-bold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4">
                
                      Initiate Decline
                    </button>
              }
                </div>
            }

              {/* Pending Pull Action Panel */}
              {selectedApp.ecibStatus === 'Pending' &&
            <div className="bg-white border-l-4 border-l-[#d97706] border border-gray-200 rounded-lg p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-[#1a2e35] text-lg">
                      eCIB Pull Authorization
                    </h3>
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                      <CheckCircle size={12} /> Consent Verified
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    ✓ Signed consent on file — {selectedApp.consentDate}
                    <br />
                    eCIB pull authorised by consent obtained in Document
                    Management stage.
                  </p>
                  <div className="bg-gray-50 p-4 rounded border border-gray-200 mb-4 text-sm">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-gray-500">CNIC:</span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          {selectedApp.cnic}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Name:</span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          {selectedApp.name}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Query Type:</span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          Individual Consumer Credit Enquiry
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Purpose:</span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          Credit Card Application Assessment
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                onClick={handlePullReport}
                disabled={pulling}
                className="w-full bg-[#00c996] hover:bg-[#00b386] text-white py-3 rounded-md font-bold text-sm transition-colors disabled:opacity-80 relative overflow-hidden">
                
                    {pulling ?
                <div className="relative z-10 flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        {pullText}
                      </div> :

                'Pull eCIB Report Now'
                }
                    {pulling &&
                <div
                  className="absolute top-0 left-0 h-full bg-black/10 transition-all duration-100 ease-linear"
                  style={{
                    width: `${pullProgress}%`
                  }}>
                </div>
                }
                  </button>
                </div>
            }
            </div>
          </div>
        }
      </div>

      {/* MODALS */}
      {modalState &&
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div
            className={`p-4 border-b flex justify-between items-center ${modalState.type === 'release' ? 'bg-green-50 border-green-100 text-green-800' : modalState.type === 'refer' ? 'bg-amber-50 border-amber-100 text-amber-800' : modalState.type === 'decline' ? 'bg-red-50 border-red-100 text-red-800' : 'bg-gray-50 border-gray-200 text-gray-800'}`}>
            
              <h3 className="font-bold text-lg">
                {modalState.type === 'release' ?
              'Release to Credit Underwriting' :
              modalState.type === 'refer' ?
              'Refer to Senior Underwriter' :
              modalState.type === 'decline' ?
              'Initiate Application Decline' :
              'Override — Force Clear'}
              </h3>
              <button
              onClick={() => setModalState(null)}
              className="text-gray-400 hover:text-gray-600">
              
                <XCircle size={20} />
              </button>
            </div>

            <div className="p-5 overflow-y-auto">
              <div className="bg-gray-50 p-3 rounded border border-gray-200 mb-4 text-sm">
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-gray-500">
                    Ref:{' '}
                    <span className="font-medium text-[#1a2e35]">
                      {modalState.app.ref}
                    </span>
                  </div>
                  <div className="text-gray-500">
                    Name:{' '}
                    <span className="font-medium text-[#1a2e35]">
                      {modalState.app.name}
                    </span>
                  </div>
                  <div className="text-gray-500">
                    Product:{' '}
                    <span className="font-medium text-[#1a2e35]">
                      {modalState.app.product}
                    </span>
                  </div>
                  <div className="text-gray-500">
                    Score:{' '}
                    <span className="font-medium text-[#1a2e35]">
                      {modalState.app.ecibScore || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>

              {modalState.type === 'release' &&
            <div className="space-y-4">
                  <div className="text-sm">
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-600">Existing DBR:</span>{' '}
                      <span className="font-medium">
                        {(
                    modalState.app.totalExistingObligations /
                    modalState.app.monthlyIncome *
                    100).
                    toFixed(1)}
                        %
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Headroom:</span>{' '}
                      <span className="font-medium">
                        PKR{' '}
                        {formatMoney(
                      modalState.app.monthlyIncome * 0.5 -
                      modalState.app.totalExistingObligations
                    )}
                      </span>
                    </div>
                  </div>
                  <div className="bg-blue-50 p-3 rounded border border-blue-100 text-sm">
                    <span className="font-medium text-blue-800">
                      Assigned Underwriter:
                    </span>
                    <br />
                    <span className="text-blue-700">
                      {modalState.app.product.includes('Platinum') ||
                  modalState.app.product.includes('World') ?
                  'Noman Baig (Sr Underwriter)' :
                  'Farrukh Ansari'}
                    </span>
                  </div>
                  <label className="flex items-start gap-2 text-sm mt-4 cursor-pointer">
                    <input
                  type="checkbox"
                  className="mt-1"
                  required
                  id="release-check" />
                
                    <span className="text-gray-700">
                      I confirm that the eCIB report has been reviewed and no
                      adverse flags are present.
                    </span>
                  </label>
                </div>
            }

              {modalState.type === 'refer' &&
            <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Referral Note *
                    </label>
                    <textarea
                  className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#00c996] focus:border-[#00c996]"
                  rows={3}
                  defaultValue={`Refer for manual review — ${modalState.app.adverseFlags.join(', ')}`}>
                </textarea>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Referred To
                      </label>
                      <input
                    type="text"
                    readOnly
                    value="Area Credit Head (ACH)"
                    className="w-full border border-gray-300 rounded-md p-2 text-sm bg-gray-50 text-gray-500" />
                  
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Priority
                      </label>
                      <select className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#00c996] focus:border-[#00c996]">
                        <option>Standard</option>
                        <option>Urgent</option>
                      </select>
                    </div>
                  </div>
                </div>
            }

              {modalState.type === 'override' &&
            <div className="space-y-4">
                  <div className="bg-red-50 p-3 rounded border border-red-200 text-sm text-red-800 font-medium flex items-start gap-2">
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                    This override requires written Chief Credit Officer
                    approval. Proceeding without CCO sign-off is a policy
                    violation.
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      CCO Authorisation Reference *
                    </label>
                    <input
                  type="text"
                  id="cco-ref"
                  placeholder="e.g. CCO-APP-2026-089"
                  className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#00c996] focus:border-[#00c996]" />
                
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Justification *
                    </label>
                    <textarea
                  className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#00c996] focus:border-[#00c996]"
                  rows={4}
                  placeholder="Provide detailed justification for overriding eCIB adverse flags...">
                </textarea>
                    <div className="text-xs text-gray-500 mt-1">
                      Minimum 100 characters required.
                    </div>
                  </div>
                </div>
            }

              {modalState.type === 'decline' &&
            <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Decline Reason
                    </label>
                    <textarea
                  readOnly
                  className="w-full border border-gray-300 rounded-md p-2 text-sm bg-gray-50 text-gray-600"
                  rows={2}
                  value={`eCIB adverse — ${modalState.app.writtenOffFacilities.length > 0 ? 'Write-off history detected' : 'Active default detected'}`}>
                </textarea>
                  </div>
                  <div className="bg-gray-50 p-3 rounded border border-gray-200 text-sm space-y-2">
                    <div>
                      <span className="font-medium text-gray-700">
                        Decline Letter:
                      </span>{' '}
                      Applicant will be notified per SBP consumer protection
                      guidelines — letter generated automatically.
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">
                        Notification:
                      </span>{' '}
                      SMS + Written Letter
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">
                        Cooling Period:
                      </span>{' '}
                      Applicant may not reapply for 12 months per bank credit
                      policy.
                    </div>
                  </div>
                </div>
            }
            </div>

            <div className="p-4 border-t bg-gray-50 flex justify-end gap-3">
              <button
              onClick={() => setModalState(null)}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800">
              
                Cancel
              </button>
              <button
              onClick={() => {
                if (modalState.type === 'release') {
                  if (
                  !(
                  document.getElementById(
                    'release-check'
                  ) as HTMLInputElement)?.
                  checked)

                  return alert('Please check the declaration box.');
                  handleAction('release', modalState.app.ref, {
                    underwriter:
                    modalState.app.product.includes('Platinum') ||
                    modalState.app.product.includes('World') ?
                    'Noman Baig' :
                    'Farrukh Ansari'
                  });
                } else if (modalState.type === 'refer') {
                  handleAction('refer', modalState.app.ref);
                } else if (modalState.type === 'override') {
                  const ref = (
                  document.getElementById('cco-ref') as HTMLInputElement)?.
                  value;
                  if (!ref) return alert('CCO Reference is required');
                  handleAction('override', modalState.app.ref, {
                    ccoRef: ref
                  });
                } else if (modalState.type === 'decline') {
                  handleAction('decline', modalState.app.ref);
                }
              }}
              className={`px-4 py-2 text-sm font-medium text-white rounded-md transition-colors ${modalState.type === 'release' ? 'bg-[#00c996] hover:bg-[#00b386]' : modalState.type === 'refer' ? 'bg-[#d97706] hover:bg-[#b45309]' : modalState.type === 'decline' ? 'bg-[#e53e3e] hover:bg-[#c53030]' : 'bg-gray-800 hover:bg-gray-900'}`}>
              
                {modalState.type === 'release' ?
              'Confirm Release' :
              modalState.type === 'refer' ?
              'Confirm Referral' :
              modalState.type === 'decline' ?
              'Confirm Decline' :
              'Confirm Override'}
              </button>
            </div>
          </div>
        </div>
      }

      {/* TOAST */}
      {toast &&
      <div className="fixed bottom-6 right-6 bg-[#1a2e35] text-white px-4 py-3 rounded shadow-lg border-l-4 border-l-[#00c996] flex items-center gap-3 z-50 animate-[fadeIn_0.3s_ease-out]">
          <CheckCircle size={18} className="text-[#00c996]" />
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      }
    </div>);

}