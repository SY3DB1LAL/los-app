import React, { useMemo, useState } from 'react';
import {
  Search,
  Calculator,
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText,
  User,
  CreditCard,
  Shield,
  ChevronRight } from
'lucide-react';
// --- DATA ---
const UNDERWRITING_APPS = [
{
  ref: 'LOS-2026-0282',
  name: 'Shahzad Iqbal',
  cnic: '31303-5544332-9',
  product: 'Visa Classic',
  limitRequested: 100000,
  employmentType: 'Salaried',
  employer: 'Govt of Pakistan',
  verifiedIncome: 55000,
  existingObligations: 12000,
  ecibScore: 680,
  ecibStatus: 'Clear',
  existingFacilities: [
  {
    bank: 'Bank Alfalah',
    type: 'Personal Loan',
    outstanding: 48000,
    emi: 6000
  },
  {
    bank: 'HBL',
    type: 'Credit Card',
    outstanding: 18000,
    emi: 0
  }],

  channel: 'Branch',
  officer: 'Bilal Rehman',
  assignedUnderwriter: 'Farrukh Ansari',
  submittedToUW: '24 Jun 2026',
  uwStatus: 'Under Review',
  blacklistCheck: 'Clear',
  sanctionedLimit: null,
  uwRecommendation: null,
  declineReason: null,
  internalScore: null
},
{
  ref: 'LOS-2026-0281',
  name: 'Mehwish Tariq',
  cnic: '42101-3322110-7',
  product: 'Visa Platinum',
  limitRequested: 1500000,
  employmentType: 'Salaried',
  employer: 'Engro Corporation',
  verifiedIncome: 320000,
  existingObligations: 85000,
  ecibScore: 780,
  ecibStatus: 'Clear',
  existingFacilities: [
  {
    bank: 'MCB',
    type: 'Car Finance',
    outstanding: 980000,
    emi: 55000
  },
  {
    bank: 'UBL',
    type: 'Credit Card',
    outstanding: 120000,
    emi: 0
  },
  {
    bank: 'Standard Chartered',
    type: 'Credit Card',
    outstanding: 310000,
    emi: 0
  }],

  channel: 'Branch',
  officer: 'Aisha Siddiqui',
  assignedUnderwriter: 'Noman Baig',
  submittedToUW: '24 Jun 2026',
  uwStatus: 'Assessed — Pending Approval',
  blacklistCheck: 'Clear',
  sanctionedLimit: 1200000,
  uwRecommendation:
  'Approve — limit adjusted from PKR 1.5M to PKR 1.2M based on DBR headroom',
  declineReason: null,
  internalScore: 74
},
{
  ref: 'LOS-2026-0280',
  name: 'Adnan Sheikh',
  cnic: '35301-1100998-5',
  product: 'Visa Gold',
  limitRequested: 400000,
  employmentType: 'Self-Employed',
  employer: 'Sheikh Traders',
  verifiedIncome: 95000,
  existingObligations: 42000,
  ecibScore: 540,
  ecibStatus: 'Review',
  existingFacilities: [
  {
    bank: 'Faysal Bank',
    type: 'Business Finance',
    outstanding: 620000,
    emi: 38000
  },
  {
    bank: 'Meezan Bank',
    type: 'Credit Card',
    outstanding: 94000,
    emi: 0
  }],

  channel: 'DSA',
  officer: 'Bilal Rehman',
  assignedUnderwriter: 'Farrukh Ansari',
  submittedToUW: '23 Jun 2026',
  uwStatus: 'Under Review',
  blacklistCheck: 'Clear',
  sanctionedLimit: null,
  uwRecommendation: null,
  declineReason: null,
  internalScore: null
}];

// --- COMPONENTS ---
export function CreditUnderwriting({
  setActiveModule


}: {setActiveModule: (m: string) => void;}) {
  const [applications, setApplications] = useState(UNDERWRITING_APPS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRef, setSelectedRef] = useState('LOS-2026-0282');
  // Assessment Form State
  const [sanctionedLimitInput, setSanctionedLimitInput] =
  useState<number>(100000);
  const [recommendation, setRecommendation] = useState<string>('');
  const [approvalNotes, setApprovalNotes] = useState('');
  const [conditions, setConditions] = useState<string[]>([]);
  const [otherCondition, setOtherCondition] = useState('');
  const [declineReason, setDeclineReason] = useState('');
  const [declineNotes, setDeclineNotes] = useState('');
  const [referralReason, setReferralReason] = useState('');
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'info' | 'error';
  } | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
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
  const formatMoney = (val: number) =>
  new Intl.NumberFormat('en-PK').format(val);
  // Derived Data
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
  // KPI Calculations
  const kpiUnderReview = applications.filter(
    (a) => a.uwStatus === 'Under Review'
  ).length;
  const kpiAssessed = applications.filter(
    (a) => a.uwStatus === 'Assessed — Pending Approval'
  ).length;
  const avgScore =
  Math.round(
    applications.reduce((sum, a) => sum + (a.ecibScore || 0), 0) /
    applications.filter((a) => a.ecibScore).length
  ) || 0;
  const kpiDbrBreaches = applications.filter((a) => {
    const dbr =
    (a.existingObligations + a.limitRequested * 0.05) / a.verifiedIncome *
    100;
    return dbr > 50;
  }).length;
  // DBR Calculations for selected app
  const minPaymentOnNewCard = sanctionedLimitInput * 0.05;
  const totalObligations = selectedApp.existingObligations + minPaymentOnNewCard;
  const dbr = totalObligations / selectedApp.verifiedIncome * 100;
  const maxObligation =
  selectedApp.verifiedIncome * 0.5 - selectedApp.existingObligations;
  const suggestedLimit = Math.max(0, maxObligation / 0.05);
  // Scorecard Calculations for selected app
  const getScorecard = (app: any) => {
    let incomeScore = 0;
    if (app.employmentType === 'Salaried')
    incomeScore = 20; // Assuming permanent for simplicity
    else if (app.employmentType === 'Self-Employed') incomeScore = 15; // Assuming 5+ yrs
    let empScore = 14; // Default 2-5 yrs
    let ecibScoreBand = 0;
    if (app.ecibScore >= 750) ecibScoreBand = 20;else
    if (app.ecibScore >= 650) ecibScoreBand = 16;else
    if (app.ecibScore >= 550) ecibScoreBand = 10;else
    if (app.ecibScore >= 450) ecibScoreBand = 6;
    const existingDbr = app.existingObligations / app.verifiedIncome * 100;
    let loadScore = 0;
    if (existingDbr < 20) loadScore = 15;else
    if (existingDbr < 30) loadScore = 12;else
    if (existingDbr < 40) loadScore = 8;else
    if (existingDbr < 50) loadScore = 4;
    let resScore = 12; // Default 5+ yrs
    let relScore = 4; // Default New customer
    const total =
    incomeScore + empScore + ecibScoreBand + loadScore + resScore + relScore;
    return {
      incomeScore,
      empScore,
      ecibScoreBand,
      loadScore,
      resScore,
      relScore,
      total
    };
  };
  const scorecard = getScorecard(selectedApp);
  // Handlers
  const handleAppSelect = (ref: string) => {
    const app = applications.find((a) => a.ref === ref);
    if (app) {
      setSelectedRef(ref);
      setSanctionedLimitInput(app.limitRequested);
      setRecommendation('');
      setApprovalNotes('');
      setConditions([]);
      setOtherCondition('');
      setDeclineReason('');
      setDeclineNotes('');
      setReferralReason('');
    }
  };
  const getApprover = (limit: number) => {
    if (limit <= 100000) return 'Branch Manager';
    if (limit <= 500000) return 'Regional Credit Officer (RCO)';
    if (limit <= 1000000) return 'Area Credit Head (ACH)';
    if (limit <= 3000000) return 'Consumer Credit Head (CCH)';
    return 'Group Head Consumer Banking';
  };
  const handleSubmitAssessment = () => {
    const approver = getApprover(sanctionedLimitInput);
    let newStatus = '';
    let recText = '';
    if (recommendation.startsWith('Approve')) {
      newStatus = 'Assessed — Pending Approval';
      recText =
      recommendation === 'Approve' ?
      'Approve — within policy' :
      'Approve with conditions';
    } else if (recommendation === 'Decline') {
      newStatus = 'Declined';
      recText = 'Decline';
    } else if (recommendation === 'Refer') {
      newStatus = 'Referred to ACH';
      recText = 'Refer to Area Credit Head (ACH)';
    }
    setApplications((apps) =>
    apps.map((app) => {
      if (app.ref === selectedApp.ref) {
        return {
          ...app,
          uwStatus: newStatus,
          sanctionedLimit: recommendation.startsWith('Approve') ?
          sanctionedLimitInput :
          null,
          uwRecommendation: recText,
          declineReason: recommendation === 'Decline' ? declineReason : null,
          internalScore: scorecard.total
        };
      }
      return app;
    })
    );
    setShowSubmitModal(false);
    showToast(
      `Assessment submitted — ${selectedApp.ref} — routed to ${approver} — Ref: UW-2026-${Math.floor(Math.random() * 9000) + 1000}`
    );
  };
  const getScoreBand = (score: number | null) => {
    if (!score)
    return {
      color: '#8faaa5',
      bg: '#f0f2f5'
    };
    if (score >= 750)
    return {
      color: '#10b981',
      bg: '#d1fae5'
    };
    if (score >= 650)
    return {
      color: '#00c996',
      bg: '#ccf4ea'
    };
    if (score >= 550)
    return {
      color: '#d97706',
      bg: '#fef3c7'
    };
    if (score >= 450)
    return {
      color: '#ea580c',
      bg: '#ffedd5'
    };
    return {
      color: '#e53e3e',
      bg: '#fee2e2'
    };
  };
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Assessed — Pending Approval':
        return (
          <span className="px-2 py-0.5 rounded text-xs font-medium bg-teal-100 text-teal-800">
            Assessed
          </span>);

      case 'Under Review':
        return (
          <span className="px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800">
            Under Review
          </span>);

      case 'Declined':
        return (
          <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
            Declined
          </span>);

      case 'Referred to ACH':
        return (
          <span className="px-2 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-800">
            Referred
          </span>);

      default:
        return null;
    }
  };
  const isFormValid = () => {
    if (!recommendation) return false;
    if (recommendation === 'Approve' && !approvalNotes) return false;
    if (
    recommendation === 'Approve with conditions' && (
    !approvalNotes || conditions.length === 0))

    return false;
    if (recommendation === 'Decline' && (!declineReason || !declineNotes))
    return false;
    if (recommendation === 'Refer' && !referralReason) return false;
    return true;
  };
  return (
    <div className="flex flex-col h-full">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#1a2e35] mb-2">
          Credit Underwriting
        </h1>
        <p className="text-sm text-[#4a7a72] max-w-4xl leading-relaxed">
          Assess creditworthiness of eCIB-cleared applications. Underwriter
          reviews verified income, calculates final DBR against SBP's 50% cap,
          runs the internal scorecard, checks the bank's blacklist, and makes a
          formal recommendation. The recommendation routes to the Approval Queue
          based on the sanctioned limit band.
        </p>
      </div>

      {/* KPI TILES */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#00c996]">
          <div className="text-3xl font-bold text-[#1a2e35]">
            {kpiUnderReview}
          </div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Applications Under Review
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Assigned to underwriters
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#d97706]">
          <div className="text-3xl font-bold text-[#1a2e35]">{kpiAssessed}</div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Assessed — Pending Approval
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Routed to approval queue
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-blue-500">
          <div className="text-3xl font-bold text-[#1a2e35]">{avgScore}</div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Avg eCIB Score (in queue)
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Portfolio quality indicator
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#e53e3e]">
          <div className="text-3xl font-bold text-[#1a2e35]">
            {kpiDbrBreaches}
          </div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            DBR Breaches
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">Exceeds SBP 50% cap</div>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="flex flex-1 min-h-0 gap-6">
        {/* LEFT PANEL: QUEUE */}
        <div className="w-[38%] flex flex-col bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-[#1a2e35]">
                Underwriting Queue
              </h2>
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
                  onClick={() => handleAppSelect(app.ref)}
                  className={`p-3 rounded-md border cursor-pointer transition-colors ${isActive ? 'bg-[#f0faf7] border-[#00c996] border-l-4' : 'bg-white border-gray-200 hover:border-[#00c996] border-l-4 border-l-transparent'}`}>
                  
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs text-gray-500">{app.ref}</span>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                      {app.channel}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-[#1a2e35]">{app.name}</span>
                    {getStatusBadge(app.uwStatus)}
                  </div>
                  <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                    <span>{app.product}</span>
                    <span className="font-medium">
                      PKR {formatMoney(app.limitRequested)}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mb-3">
                    Assigned: {app.assignedUnderwriter}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: scoreBand.bg,
                        color: scoreBand.color
                      }}>
                      
                      eCIB: {app.ecibScore}
                    </span>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded ${app.ecibStatus === 'Clear' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      
                      {app.ecibStatus}
                    </span>
                  </div>
                </div>);

            })}
          </div>
        </div>

        {/* RIGHT PANEL: WORKSPACE */}
        {selectedApp &&
        <div className="w-[62%] flex flex-col bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="p-5 border-b border-gray-200 bg-gray-50 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-sm font-medium text-gray-500">
                    {selectedApp.ref}
                  </span>
                  <span className="text-xs font-semibold bg-gray-200 text-gray-700 px-2 py-0.5 rounded">
                    {selectedApp.product}
                  </span>
                  <span className="text-xs font-semibold bg-gray-200 text-gray-700 px-2 py-0.5 rounded">
                    {selectedApp.channel}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[#1a2e35] mb-2">
                  {selectedApp.name}
                </h2>
                <div className="text-sm text-gray-600 flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <User size={14} /> Assigned:{' '}
                    {selectedApp.assignedUnderwriter}
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText size={14} /> Submitted:{' '}
                    {selectedApp.submittedToUW}
                  </span>
                </div>
              </div>
              <div>
                {selectedApp.uwStatus === 'Under Review' ?
              <button
                onClick={() =>
                document.
                getElementById('assessment-form')?.
                scrollIntoView({
                  behavior: 'smooth'
                })
                }
                className="bg-[#00c996] hover:bg-[#00b386] text-white px-4 py-2 rounded-md font-medium text-sm transition-colors">
                
                    Submit Assessment
                  </button> :

              <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-md font-medium text-sm hover:bg-gray-50 transition-colors">
                    View Assessment
                  </button>
              }
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
              {/* SECTION A: Applicant & Income Summary */}
              <section>
                <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                  <div className="grid grid-cols-3 gap-6">
                    <div className="border-r border-gray-200 pr-4 space-y-2 text-sm">
                      <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                        Identity
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Name:</span>{' '}
                        <span className="font-medium">{selectedApp.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">CNIC:</span>{' '}
                        <span className="font-medium">{selectedApp.cnic}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Emp Type:</span>{' '}
                        <span className="font-medium">
                          {selectedApp.employmentType}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Employer:</span>{' '}
                        <span
                        className="font-medium truncate max-w-[120px]"
                        title={selectedApp.employer}>
                        
                          {selectedApp.employer}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Channel:</span>{' '}
                        <span className="font-medium">
                          {selectedApp.channel}
                        </span>
                      </div>
                    </div>
                    <div className="border-r border-gray-200 pr-4 space-y-2 text-sm">
                      <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                        Verified Income
                      </div>
                      <div className="text-2xl font-bold text-[#1a2e35] mb-1">
                        PKR {formatMoney(selectedApp.verifiedIncome)}
                      </div>
                      <div className="text-xs text-green-600 font-medium bg-green-50 inline-block px-2 py-1 rounded">
                        ✓ Verified via salary slips
                      </div>
                      <div className="flex justify-between mt-3">
                        <span className="text-gray-500">
                          Employer Confirmed:
                        </span>{' '}
                        <span className="font-medium">Yes</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Income Source:</span>{' '}
                        <span className="font-medium">
                          {selectedApp.employmentType}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                        eCIB Context
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500">eCIB Score:</span>
                        <span
                        className="font-bold px-2 py-0.5 rounded text-xs"
                        style={{
                          backgroundColor: getScoreBand(selectedApp.ecibScore).
                          bg,
                          color: getScoreBand(selectedApp.ecibScore).color
                        }}>
                        
                          {selectedApp.ecibScore}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-500">eCIB Status:</span>
                        <span
                        className={`font-medium px-2 py-0.5 rounded text-xs ${selectedApp.ecibStatus === 'Clear' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        
                          {selectedApp.ecibStatus}
                        </span>
                      </div>
                      <div className="flex justify-between mt-3">
                        <span className="text-gray-500">Obligations:</span>{' '}
                        <span className="font-medium">
                          PKR {formatMoney(selectedApp.existingObligations)}/mo
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">
                          Active Facilities:
                        </span>{' '}
                        <span className="font-medium">
                          {selectedApp.existingFacilities.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* SECTION B: DBR Calculator */}
              <section>
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-gray-200 bg-gray-50">
                    <h3 className="font-bold text-[#1a2e35]">
                      Debt Burden Ratio Assessment
                    </h3>
                    <p className="text-xs text-gray-500">
                      SBP PR-5: DBR must not exceed 50% of net monthly income
                    </p>
                  </div>
                  <div className="p-5 flex gap-8">
                    <div className="flex-1 space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">
                          Net Monthly Income:
                        </span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          PKR {formatMoney(selectedApp.verifiedIncome)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">
                          Existing Monthly Obligations:
                        </span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          PKR {formatMoney(selectedApp.existingObligations)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">
                          Min Payment on New Card (5%):
                        </span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          PKR {formatMoney(minPaymentOnNewCard)}
                        </span>
                      </div>
                      <div className="border-t border-gray-200 pt-3 flex justify-between font-bold">
                        <span className="text-[#1a2e35]">
                          Total Monthly Obligations:
                        </span>
                        <span className="text-[#1a2e35]">
                          PKR {formatMoney(totalObligations)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center pt-2">
                        <span className="font-bold text-[#1a2e35]">DBR:</span>
                        <span
                        className={`text-2xl font-extrabold ${dbr <= 40 ? 'text-green-600' : dbr <= 50 ? 'text-amber-500' : 'text-red-600'}`}>
                        
                          {dbr.toFixed(1)}%
                        </span>
                      </div>
                      <div
                      className={`text-xs font-medium text-right ${dbr <= 40 ? 'text-green-600' : dbr <= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                      
                        {dbr <= 40 ?
                      'Within comfortable range' :
                      dbr <= 50 ?
                      'Marginal — within SBP limit' :
                      'Exceeds SBP 50% cap — limit must be reduced'}
                      </div>
                    </div>

                    <div className="w-px bg-gray-200"></div>

                    <div className="flex-1 flex flex-col justify-center">
                      <label className="block text-sm font-bold text-[#1a2e35] mb-2">
                        Recommended Sanctioned Limit (PKR)
                      </label>
                      <input
                      type="number"
                      value={sanctionedLimitInput}
                      onChange={(e) =>
                      setSanctionedLimitInput(Number(e.target.value))
                      }
                      disabled={selectedApp.uwStatus !== 'Under Review'}
                      className="w-full p-3 text-lg font-bold border border-gray-300 rounded-md focus:outline-none focus:border-[#00c996] focus:ring-1 focus:ring-[#00c996] disabled:bg-gray-50 disabled:text-gray-500" />
                    
                      <div className="text-xs text-gray-500 mt-2">
                        Requested: PKR {formatMoney(selectedApp.limitRequested)}
                      </div>

                      {sanctionedLimitInput < selectedApp.limitRequested &&
                    <div className="mt-2 text-xs font-medium text-amber-700 bg-amber-50 p-2 rounded border border-amber-200">
                          Limit reduced from requested amount — applicant will
                          be notified
                        </div>
                    }
                      {sanctionedLimitInput === selectedApp.limitRequested &&
                    dbr <= 50 &&
                    <div className="mt-2 text-xs font-medium text-green-700 bg-green-50 p-2 rounded border border-green-200">
                            Full requested limit supportable
                          </div>
                    }

                      {dbr > 50 && selectedApp.uwStatus === 'Under Review' &&
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                          <div className="text-xs font-bold text-red-800 mb-1">
                            Max approvable limit at 50% DBR: PKR{' '}
                            {formatMoney(suggestedLimit)}
                          </div>
                          <button
                        onClick={() =>
                        setSanctionedLimitInput(suggestedLimit)
                        }
                        className="text-xs bg-red-100 hover:bg-red-200 text-red-800 font-medium px-3 py-1.5 rounded transition-colors">
                        
                            Apply Suggested Limit
                          </button>
                        </div>
                    }
                    </div>
                  </div>
                </div>
              </section>

              {/* SECTION C: Internal Scorecard */}
              <section>
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-gray-200 bg-gray-50">
                    <h3 className="font-bold text-[#1a2e35]">
                      Internal Scorecard
                    </h3>
                    <p className="text-xs text-gray-500">
                      Bank's proprietary risk scoring — combined with eCIB score
                      for final assessment
                    </p>
                  </div>
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-500 text-xs uppercase border-b border-gray-200">
                      <tr>
                        <th className="px-4 py-2">Parameter</th>
                        <th className="px-4 py-2 text-center">Score</th>
                        <th className="px-4 py-2">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr>
                        <td className="px-4 py-3 font-medium text-[#1a2e35]">
                          Income Stability
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="font-bold">
                            {scorecard.incomeScore}{' '}
                            <span className="text-gray-400 text-xs font-normal">
                              / 20
                            </span>
                          </div>
                          <div className="w-16 h-1 bg-gray-200 mx-auto mt-1 rounded-full overflow-hidden">
                            <div
                            className="h-full bg-[#00c996]"
                            style={{
                              width: `${scorecard.incomeScore / 20 * 100}%`
                            }}>
                          </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">
                          {selectedApp.employmentType}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-[#1a2e35]">
                          Employment Duration
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="font-bold">
                            {scorecard.empScore}{' '}
                            <span className="text-gray-400 text-xs font-normal">
                              / 20
                            </span>
                          </div>
                          <div className="w-16 h-1 bg-gray-200 mx-auto mt-1 rounded-full overflow-hidden">
                            <div
                            className="h-full bg-[#00c996]"
                            style={{
                              width: `${scorecard.empScore / 20 * 100}%`
                            }}>
                          </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">
                          2-5 years (Default)
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-[#1a2e35]">
                          eCIB Score Band
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="font-bold">
                            {scorecard.ecibScoreBand}{' '}
                            <span className="text-gray-400 text-xs font-normal">
                              / 20
                            </span>
                          </div>
                          <div className="w-16 h-1 bg-gray-200 mx-auto mt-1 rounded-full overflow-hidden">
                            <div
                            className="h-full bg-[#00c996]"
                            style={{
                              width: `${scorecard.ecibScoreBand / 20 * 100}%`
                            }}>
                          </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">
                          Score: {selectedApp.ecibScore}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-[#1a2e35]">
                          Existing Obligation Load
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="font-bold">
                            {scorecard.loadScore}{' '}
                            <span className="text-gray-400 text-xs font-normal">
                              / 15
                            </span>
                          </div>
                          <div className="w-16 h-1 bg-gray-200 mx-auto mt-1 rounded-full overflow-hidden">
                            <div
                            className="h-full bg-[#00c996]"
                            style={{
                              width: `${scorecard.loadScore / 15 * 100}%`
                            }}>
                          </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">
                          DBR:{' '}
                          {(
                        selectedApp.existingObligations /
                        selectedApp.verifiedIncome *
                        100).
                        toFixed(1)}
                          %
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-[#1a2e35]">
                          Residential Stability
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="font-bold">
                            {scorecard.resScore}{' '}
                            <span className="text-gray-400 text-xs font-normal">
                              / 15
                            </span>
                          </div>
                          <div className="w-16 h-1 bg-gray-200 mx-auto mt-1 rounded-full overflow-hidden">
                            <div
                            className="h-full bg-[#00c996]"
                            style={{
                              width: `${scorecard.resScore / 15 * 100}%`
                            }}>
                          </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">
                          5+ years (Default)
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-[#1a2e35]">
                          Bank Relationship
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="font-bold">
                            {scorecard.relScore}{' '}
                            <span className="text-gray-400 text-xs font-normal">
                              / 10
                            </span>
                          </div>
                          <div className="w-16 h-1 bg-gray-200 mx-auto mt-1 rounded-full overflow-hidden">
                            <div
                            className="h-full bg-[#00c996]"
                            style={{
                              width: `${scorecard.relScore / 10 * 100}%`
                            }}>
                          </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">
                          New customer (Default)
                        </td>
                      </tr>
                    </tbody>
                    <tfoot className="bg-gray-50 border-t border-gray-200">
                      <tr>
                        <td className="px-4 py-4 font-bold text-lg text-[#1a2e35] text-right">
                          Total Score:
                        </td>
                        <td className="px-4 py-4 text-center">
                          <div className="text-2xl font-extrabold text-[#1a2e35]">
                            {scorecard.total}{' '}
                            <span className="text-gray-400 text-sm font-normal">
                              / 100
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <span
                          className={`px-3 py-1 rounded font-bold text-sm ${scorecard.total >= 75 ? 'bg-green-100 text-green-800' : scorecard.total >= 55 ? 'bg-amber-100 text-amber-800' : scorecard.total >= 35 ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'}`}>
                          
                            {scorecard.total >= 75 ?
                          'Low Risk' :
                          scorecard.total >= 55 ?
                          'Medium Risk' :
                          scorecard.total >= 35 ?
                          'Elevated Risk' :
                          'High Risk'}
                          </span>
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                  <div className="p-3 bg-gray-50 text-xs text-gray-500 border-t border-gray-200 text-center">
                    Minimum scorecard threshold for approval: 50/100.
                    Applications below 50 require Area Credit Head override.
                  </div>
                </div>
              </section>

              {/* SECTION D: Blacklist Check */}
              <section>
                <div
                className={`p-4 rounded-lg border flex items-center gap-3 ${selectedApp.blacklistCheck === 'Clear' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                
                  <div className="font-bold text-[#1a2e35] text-sm">
                    Internal Blacklist:
                  </div>
                  {selectedApp.blacklistCheck === 'Clear' ?
                <>
                      <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-0.5 rounded">
                        ✓ Not on internal blacklist
                      </span>
                      <span className="text-sm text-green-700 ml-2">
                        Applicant has no prior default or fraud history with
                        this bank.
                      </span>
                    </> :

                <>
                      <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-0.5 rounded">
                        ✗ Internal blacklist match
                      </span>
                      <span className="text-sm text-red-700 ml-2">
                        Applicant appears on bank's internal defaulter list.
                        Application cannot proceed.
                      </span>
                      <button className="ml-auto bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-3 py-1.5 rounded transition-colors">
                        Refer to Compliance
                      </button>
                    </>
                }
                </div>
              </section>

              {/* SECTION E: Underwriter Assessment Form */}
              {selectedApp.uwStatus === 'Under Review' &&
            <section id="assessment-form">
                  <div className="bg-white border-2 border-[#00c996] rounded-lg shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-gray-200 bg-[#00c996]/5">
                      <h3 className="font-bold text-[#1a2e35] text-lg">
                        Underwriter Assessment
                      </h3>
                    </div>
                    <div className="p-6 space-y-6">
                      <div>
                        <label className="block text-sm font-bold text-[#1a2e35] mb-3">
                          Recommendation *
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          <label
                        className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${recommendation === 'Approve' ? 'border-[#00c996] bg-[#00c996]/5' : 'border-gray-200 hover:bg-gray-50'}`}>
                        
                            <input
                          type="radio"
                          name="rec"
                          value="Approve"
                          checked={recommendation === 'Approve'}
                          onChange={(e) =>
                          setRecommendation(e.target.value)
                          }
                          className="text-[#00c996] focus:ring-[#00c996]" />
                        
                            <span className="text-sm font-medium text-[#1a2e35]">
                              Approve — within policy
                            </span>
                          </label>
                          <label
                        className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${recommendation === 'Approve with conditions' ? 'border-[#00c996] bg-[#00c996]/5' : 'border-gray-200 hover:bg-gray-50'}`}>
                        
                            <input
                          type="radio"
                          name="rec"
                          value="Approve with conditions"
                          checked={
                          recommendation === 'Approve with conditions'
                          }
                          onChange={(e) =>
                          setRecommendation(e.target.value)
                          }
                          className="text-[#00c996] focus:ring-[#00c996]" />
                        
                            <span className="text-sm font-medium text-[#1a2e35]">
                              Approve with conditions
                            </span>
                          </label>
                          <label
                        className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${recommendation === 'Decline' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                        
                            <input
                          type="radio"
                          name="rec"
                          value="Decline"
                          checked={recommendation === 'Decline'}
                          onChange={(e) =>
                          setRecommendation(e.target.value)
                          }
                          className="text-red-600 focus:ring-red-500" />
                        
                            <span className="text-sm font-medium text-[#1a2e35]">
                              Decline
                            </span>
                          </label>
                          <label
                        className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${recommendation === 'Refer' ? 'border-amber-500 bg-amber-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                        
                            <input
                          type="radio"
                          name="rec"
                          value="Refer"
                          checked={recommendation === 'Refer'}
                          onChange={(e) =>
                          setRecommendation(e.target.value)
                          }
                          className="text-amber-600 focus:ring-amber-500" />
                        
                            <span className="text-sm font-medium text-[#1a2e35]">
                              Refer to Area Credit Head (ACH)
                            </span>
                          </label>
                        </div>
                      </div>

                      {recommendation.startsWith('Approve') &&
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-semibold text-gray-600 mb-1">
                                Sanctioned Limit
                              </label>
                              <input
                          type="text"
                          readOnly
                          value={`PKR ${formatMoney(sanctionedLimitInput)}`}
                          className="w-full p-2 text-sm border border-gray-300 rounded bg-gray-50 font-medium" />
                        
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-gray-600 mb-1">
                                Markup Rate
                              </label>
                              <select className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#00c996]">
                                <option
                            value="36"
                            selected={selectedApp.product.includes(
                              'Classic'
                            )}>
                            
                                  36% p.a.
                                </option>
                                <option
                            value="33"
                            selected={selectedApp.product.includes(
                              'Gold'
                            )}>
                            
                                  33% p.a.
                                </option>
                                <option
                            value="30"
                            selected={
                            selectedApp.product.includes('Platinum') ||
                            selectedApp.product.includes('World')
                            }>
                            
                                  30% p.a.
                                </option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-gray-600 mb-1">
                                Annual Fee
                              </label>
                              <input
                          type="text"
                          readOnly
                          value={
                          selectedApp.product.includes('Platinum') ?
                          'PKR 15,000' :
                          selectedApp.product.includes('Gold') ?
                          'PKR 8,000' :
                          'PKR 4,000'
                          }
                          className="w-full p-2 text-sm border border-gray-300 rounded bg-gray-50 text-gray-500" />
                        
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-gray-600 mb-1">
                                Minimum Payment
                              </label>
                              <input
                          type="text"
                          readOnly
                          value="5%"
                          className="w-full p-2 text-sm border border-gray-300 rounded bg-gray-50 text-gray-500" />
                        
                            </div>
                          </div>

                          {recommendation === 'Approve with conditions' &&
                    <div>
                              <label className="block text-xs font-semibold text-gray-600 mb-2">
                                Conditions *
                              </label>
                              <div className="space-y-2">
                                {[
                        'Limit subject to 6-month review',
                        'Supplementary card not permitted initially',
                        'International transactions blocked initially',
                        'Cash advance not permitted initially'].
                        map((cond) =>
                        <label
                          key={cond}
                          className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                          
                                    <input
                            type="checkbox"
                            className="text-[#00c996] focus:ring-[#00c996] rounded border-gray-300"
                            checked={conditions.includes(cond)}
                            onChange={(e) => {
                              if (e.target.checked)
                              setConditions([...conditions, cond]);else

                              setConditions(
                                conditions.filter(
                                  (c) => c !== cond
                                )
                              );
                            }} />
                          
                                    {cond}
                                  </label>
                        )}
                                <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                                  <input
                            type="checkbox"
                            className="text-[#00c996] focus:ring-[#00c996] rounded border-gray-300"
                            checked={conditions.includes('Other')}
                            onChange={(e) => {
                              if (e.target.checked)
                              setConditions([...conditions, 'Other']);else

                              setConditions(
                                conditions.filter(
                                  (c) => c !== 'Other'
                                )
                              );
                            }} />
                          
                                  Other
                                </label>
                                {conditions.includes('Other') &&
                        <input
                          type="text"
                          placeholder="Specify other condition..."
                          className="w-full p-2 text-sm border border-gray-300 rounded mt-1 focus:outline-none focus:border-[#00c996]"
                          value={otherCondition}
                          onChange={(e) =>
                          setOtherCondition(e.target.value)
                          } />

                        }
                              </div>
                            </div>
                    }

                          <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">
                              Approval Notes *
                            </label>
                            <textarea
                        rows={3}
                        placeholder="State rationale for approval — income stability, eCIB profile, DBR position..."
                        className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#00c996] resize-none"
                        value={approvalNotes}
                        onChange={(e) => setApprovalNotes(e.target.value)}>
                      </textarea>
                          </div>
                        </div>
                  }

                      {recommendation === 'Decline' &&
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                          <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">
                              Decline Reason *
                            </label>
                            <select
                        className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-red-500"
                        value={declineReason}
                        onChange={(e) => setDeclineReason(e.target.value)}>
                        
                              <option value="">Select reason...</option>
                              <option value="DBR exceeds 50% cap">
                                DBR exceeds 50% cap
                              </option>
                              <option value="Scorecard below threshold (< 50)">
                                Scorecard below threshold (&lt; 50)
                              </option>
                              <option value="Income insufficient for requested product">
                                Income insufficient for requested product
                              </option>
                              <option value="Employment stability concerns">
                                Employment stability concerns
                              </option>
                              <option value="eCIB marginal profile">
                                eCIB marginal profile
                              </option>
                              <option value="Other">Other</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">
                              Decline Notes *
                            </label>
                            <textarea
                        rows={3}
                        placeholder="Provide detailed rationale for decline..."
                        className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-red-500 resize-none"
                        value={declineNotes}
                        onChange={(e) => setDeclineNotes(e.target.value)}>
                      </textarea>
                          </div>
                          <div className="text-xs text-red-600 bg-red-50 p-2 rounded border border-red-100">
                            Note: Decline letter will be generated automatically
                            on submission.
                          </div>
                        </div>
                  }

                      {recommendation === 'Refer' &&
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                          <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1">
                              Referral Reason *
                            </label>
                            <textarea
                        rows={3}
                        placeholder="State reason for referring to Area Credit Head..."
                        className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-amber-500 resize-none"
                        value={referralReason}
                        onChange={(e) =>
                        setReferralReason(e.target.value)
                        }>
                      </textarea>
                          </div>
                          <div className="text-xs text-amber-700 bg-amber-50 p-2 rounded border border-amber-200">
                            Note: Application will appear in Approval Queue for
                            ACH review.
                          </div>
                        </div>
                  }

                      <button
                    disabled={!isFormValid()}
                    onClick={() => setShowSubmitModal(true)}
                    className="w-full py-3 bg-[#00c996] text-white font-bold rounded-md hover:bg-[#00b386] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                    
                        Submit Assessment
                      </button>
                    </div>
                  </div>
                </section>
            }

              {/* SECTION F: Assessment Summary */}
              {selectedApp.uwStatus !== 'Under Review' &&
            <section>
                  <div
                className={`border-2 rounded-lg p-6 ${selectedApp.uwStatus === 'Assessed — Pending Approval' ? 'border-teal-400 bg-teal-50/30' : selectedApp.uwStatus === 'Declined' ? 'border-red-400 bg-red-50/30' : 'border-amber-400 bg-amber-50/30'}`}>
                
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3
                      className={`font-bold text-lg mb-1 ${selectedApp.uwStatus === 'Assessed — Pending Approval' ? 'text-teal-800' : selectedApp.uwStatus === 'Declined' ? 'text-red-800' : 'text-amber-800'}`}>
                      
                          Assessment Complete
                        </h3>
                        <div className="text-sm font-medium text-gray-700">
                          Recommendation: {selectedApp.uwRecommendation}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500 mb-1">
                          Assessment Ref
                        </div>
                        <div className="font-mono text-sm font-bold text-gray-700">
                          UW-2026-8492
                        </div>
                      </div>
                    </div>

                    {selectedApp.uwStatus === 'Assessed — Pending Approval' &&
                <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm mb-6">
                        <div className="flex justify-between border-b border-gray-200 pb-2">
                          <span className="text-gray-600">
                            Sanctioned Limit:
                          </span>
                          <span className="font-bold text-[#1a2e35]">
                            PKR {formatMoney(selectedApp.sanctionedLimit || 0)}
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-2">
                          <span className="text-gray-600">
                            Requested Limit:
                          </span>
                          <span className="font-medium text-gray-500">
                            PKR {formatMoney(selectedApp.limitRequested)}
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-2">
                          <span className="text-gray-600">
                            DBR at Sanctioned Limit:
                          </span>
                          <span className="font-bold text-[#1a2e35]">
                            {(
                      (selectedApp.existingObligations +
                      (selectedApp.sanctionedLimit || 0) * 0.05) /
                      selectedApp.verifiedIncome *
                      100).
                      toFixed(1)}
                            %
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-2">
                          <span className="text-gray-600">Internal Score:</span>
                          <span className="font-bold text-[#1a2e35]">
                            {selectedApp.internalScore}/100
                          </span>
                        </div>
                        <div className="col-span-2 flex justify-between border-b border-gray-200 pb-2">
                          <span className="text-gray-600">Routed to:</span>
                          <span className="font-bold text-teal-700">
                            {getApprover(selectedApp.sanctionedLimit || 0)}
                          </span>
                        </div>
                      </div>
                }

                    {selectedApp.uwStatus === 'Declined' &&
                <div className="mb-6 text-sm">
                        <span className="text-gray-600 font-medium">
                          Decline Reason:
                        </span>
                        <span className="ml-2 text-red-700 font-bold">
                          {selectedApp.declineReason}
                        </span>
                      </div>
                }

                    <button
                  onClick={() => setActiveModule('approval')}
                  className="bg-white border border-gray-300 text-[#1a2e35] font-medium px-4 py-2 rounded shadow-sm hover:bg-gray-50 transition-colors text-sm">
                  
                      View in Approval Queue
                    </button>
                  </div>
                </section>
            }
            </div>
          </div>
        }
      </div>

      {/* SUBMIT MODAL */}
      {showSubmitModal &&
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-[#1a2e35]">
                Submit Underwriting Assessment
              </h3>
              <button
              onClick={() => setShowSubmitModal(false)}
              className="text-gray-400 hover:text-gray-600">
              
                <XCircle size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 p-3 rounded border border-gray-200 text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-500">Ref:</span>{' '}
                  <span className="font-medium text-[#1a2e35]">
                    {selectedApp.ref}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Name:</span>{' '}
                  <span className="font-medium text-[#1a2e35]">
                    {selectedApp.name}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-200">
                  <span className="text-gray-500">Recommendation:</span>
                  <span
                  className={`font-bold ${recommendation.startsWith('Approve') ? 'text-teal-600' : recommendation === 'Decline' ? 'text-red-600' : 'text-amber-600'}`}>
                  
                    {recommendation}
                  </span>
                </div>
                {recommendation.startsWith('Approve') &&
              <>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Sanctioned Limit:</span>{' '}
                      <span className="font-medium text-[#1a2e35]">
                        PKR {formatMoney(sanctionedLimitInput)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-gray-200">
                      <span className="text-gray-500">Assigned Approver:</span>
                      <span className="font-bold text-[#1a2e35]">
                        {getApprover(sanctionedLimitInput)}
                      </span>
                    </div>
                  </>
              }
              </div>
              <label className="flex items-start gap-2 text-sm cursor-pointer">
                <input
                type="checkbox"
                className="mt-1"
                required
                id="uw-confirm" />
              
                <span className="text-gray-700">
                  I confirm that this assessment complies with bank credit
                  policy and SBP prudential regulations.
                </span>
              </label>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button
              onClick={() => setShowSubmitModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800">
              
                Cancel
              </button>
              <button
              onClick={() => {
                if (
                !(document.getElementById('uw-confirm') as HTMLInputElement)?.
                checked)

                return alert('Please check the declaration box.');
                handleSubmitAssessment();
              }}
              className="px-6 py-2 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386] transition-colors">
              
                Confirm Submit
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