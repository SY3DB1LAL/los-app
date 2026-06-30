import React, { useMemo, useState } from 'react';
import {
  Search,
  CheckCircle,
  XCircle,
  Printer,
  UserCheck,
  ChevronRight,
  Smartphone,
  Building } from
'lucide-react';
// --- DATA ---
const SANCTION_APPS = [
{
  ref: 'LOS-2026-0277',
  name: 'Huma Baig',
  cnic: '35401-5544332-9',
  product: 'Visa Classic',
  sanctionedLimit: 100000,
  markupRate: '36% p.a.',
  annualFee: 'PKR 1,500',
  minPayment: '5% of outstanding',
  conditions: [],
  approvedBy: 'Kamran Malik (Branch Manager)',
  approvedDate: '22 Jun 2026',
  letterStatus: 'Accepted',
  letterSentDate: '22 Jun 2026',
  letterSentVia: 'Branch',
  acceptedDate: '23 Jun 2026',
  acceptanceRef: 'ACC-2026-0277',
  offerLapseDate: '22 Jul 2026',
  channel: 'DSA',
  branch: 'Model Town Branch Lahore',
  mobile: '+92-354-5544332',
  email: 'huma.baig@email.com'
},
{
  ref: 'LOS-2026-0278',
  name: 'Tariq Jameel',
  cnic: '42301-7766554-1',
  product: 'Visa Gold',
  sanctionedLimit: 600000,
  markupRate: '33% p.a.',
  annualFee: 'PKR 3,500',
  minPayment: '5% of outstanding',
  conditions: [],
  approvedBy: 'Farrukh Ansari (ACH)',
  approvedDate: '23 Jun 2026',
  letterStatus: 'Dispatched',
  letterSentDate: '23 Jun 2026',
  letterSentVia: 'Courier — TCS',
  acceptedDate: null,
  acceptanceRef: null,
  offerLapseDate: '23 Jul 2026',
  channel: 'Branch',
  branch: 'Saddar Branch Karachi',
  mobile: '+92-423-7766554',
  email: 'tariq.jameel@email.com'
},
{
  ref: 'LOS-2026-0281',
  name: 'Mehwish Tariq',
  cnic: '42101-3322110-7',
  product: 'Visa Platinum',
  sanctionedLimit: 1200000,
  markupRate: '30% p.a.',
  annualFee: 'PKR 8,500',
  minPayment: '5% of outstanding',
  conditions: [],
  approvedBy: 'Noman Baig (CCH)',
  approvedDate: '24 Jun 2026',
  letterStatus: 'Pending Dispatch',
  letterSentDate: null,
  letterSentVia: null,
  acceptedDate: null,
  acceptanceRef: null,
  offerLapseDate: null,
  channel: 'Branch',
  branch: 'Main Branch Karachi',
  mobile: '+92-421-3322110',
  email: 'mehwish.tariq@email.com'
}];

// --- COMPONENTS ---
export function CommunicationsSanction({
  setActiveModule


}: {setActiveModule: (m: string) => void;}) {
  const [applications, setApplications] = useState(SANCTION_APPS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRef, setSelectedRef] = useState('LOS-2026-0281');
  // Acceptance Modals State
  const [showDigitalModal, setShowDigitalModal] = useState(false);
  const [showBranchModal, setShowBranchModal] = useState(false);
  const [showDsaModal, setShowDsaModal] = useState(false);
  // Digital Acceptance State
  const [digitalSent, setDigitalSent] = useState(false);
  // Branch Acceptance Form State
  const [branchAcceptanceDate, setBranchAcceptanceDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [branchIdVerified, setBranchIdVerified] = useState(false);
  // DSA Acceptance Form State
  const [dsaCode, setDsaCode] = useState('');
  const [dsaName, setDsaName] = useState('');
  const [dsaSignedRef, setDsaSignedRef] = useState('');
  const [dsaAcceptanceDate, setDsaAcceptanceDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  // Compliance Checkboxes State
  const [coolingOffChecked, setCoolingOffChecked] = useState(false);
  const [kfsAckChecked, setKfsAckChecked] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
  } | null>(null);
  const showToast = (message: string) => {
    setToast({
      message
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
      app.ref.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [applications, searchQuery]);
  const selectedApp =
  applications.find((a) => a.ref === selectedRef) || applications[0];
  // KPI Calculations
  const kpiPending = applications.filter(
    (a) => a.letterStatus === 'Pending Dispatch'
  ).length;
  const kpiDispatched = applications.filter(
    (a) => a.letterStatus === 'Dispatched'
  ).length;
  const kpiAccepted = applications.filter(
    (a) => a.letterStatus === 'Accepted'
  ).length;
  const kpiLapsed = 0; // Static as requested
  // Handlers
  const handleAppSelect = (ref: string) => {
    const app = applications.find((a) => a.ref === ref);
    if (app) {
      setSelectedRef(ref);
      setDigitalSent(false);
    }
  };
  const handleDigitalSend = () => {
    setTimeout(() => {
      setDigitalSent(true);
    }, 1000);
  };
  const openDigitalModal = () => {
    setCoolingOffChecked(false);
    setKfsAckChecked(false);
    setShowDigitalModal(true);
  };
  const openBranchModal = () => {
    setCoolingOffChecked(false);
    setKfsAckChecked(false);
    setShowBranchModal(true);
  };
  const openDsaModal = () => {
    setCoolingOffChecked(false);
    setKfsAckChecked(false);
    setShowDsaModal(true);
  };
  const handleDigitalAcceptance = () => {
    const today = new Date();
    setApplications((apps) =>
    apps.map((app) => {
      if (app.ref === selectedApp.ref) {
        return {
          ...app,
          letterStatus: 'Accepted',
          acceptedDate: today.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          }),
          acceptanceRef: `DIG-${Math.floor(Math.random() * 90000) + 10000}`
        };
      }
      return app;
    })
    );
    setShowDigitalModal(false);
    showToast(
      `Digital acceptance recorded — ${selectedApp.ref} — proceeding to account handoff`
    );
  };
  const handleBranchAcceptance = () => {
    if (!branchIdVerified) return alert('Please confirm ID verification');
    const dateObj = new Date(branchAcceptanceDate);
    setApplications((apps) =>
    apps.map((app) => {
      if (app.ref === selectedApp.ref) {
        return {
          ...app,
          letterStatus: 'Accepted',
          acceptedDate: dateObj.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          }),
          acceptanceRef: `BRN-${Math.floor(Math.random() * 90000) + 10000}`
        };
      }
      return app;
    })
    );
    setShowBranchModal(false);
    showToast(`Branch acceptance recorded — ${selectedApp.ref}`);
  };
  const handleDsaAcceptance = () => {
    if (!dsaCode || !dsaName || !dsaSignedRef)
    return alert('Please fill all mandatory fields');
    const dateObj = new Date(dsaAcceptanceDate);
    setApplications((apps) =>
    apps.map((app) => {
      if (app.ref === selectedApp.ref) {
        return {
          ...app,
          letterStatus: 'Accepted',
          acceptedDate: dateObj.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          }),
          acceptanceRef: dsaSignedRef
        };
      }
      return app;
    })
    );
    setShowDsaModal(false);
    showToast(`DSA acceptance recorded — ${selectedApp.ref}`);
  };
  const getStatusColor = (status: string) => {
    if (status === 'Pending Dispatch')
    return 'bg-amber-100 text-amber-800 border-amber-200';
    if (status === 'Dispatched')
    return 'bg-blue-100 text-blue-800 border-blue-200';
    if (status === 'Accepted')
    return 'bg-green-100 text-green-800 border-green-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };
  const calculateDaysSinceApproval = (approvedDateStr: string) => {
    if (approvedDateStr.includes('24')) return 0;
    if (approvedDateStr.includes('23')) return 1;
    if (approvedDateStr.includes('22')) return 2;
    return 3;
  };
  return (
    <div className="flex flex-col h-full">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#1a2e35] mb-2">
          Communications & Sanction
        </h1>
        <p className="text-sm text-[#4a7a72] max-w-4xl leading-relaxed">
          Generate and dispatch sanction letters for approved applications.
          Track applicant acceptance. Signed acceptance triggers account
          creation in CCMIS. Offers not accepted within 30 days lapse
          automatically.
        </p>
      </div>

      {/* KPI TILES */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#d97706]">
          <div className="text-3xl font-bold text-[#1a2e35]">{kpiPending}</div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Pending Dispatch
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Letter not yet sent to applicant
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-blue-500">
          <div className="text-3xl font-bold text-[#1a2e35]">
            {kpiDispatched}
          </div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Dispatched
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Sent — awaiting acceptance confirmation
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#10b981]">
          <div className="text-3xl font-bold text-[#1a2e35]">{kpiAccepted}</div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Accepted
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">Ready for handoff</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#e53e3e]">
          <div className="text-3xl font-bold text-[#1a2e35]">{kpiLapsed}</div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">Lapsed</div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Acceptance not confirmed — offer withdrawn
          </div>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="flex flex-1 min-h-0 gap-6">
        {/* LEFT PANEL: QUEUE */}
        <div className="w-[38%] flex flex-col bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-[#1a2e35]">Sanction Queue</h2>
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
                placeholder="Search ref, name..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#00c996] focus:ring-1 focus:ring-[#00c996]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)} />
              
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {filteredApps.map((app) => {
              const isActive = app.ref === selectedRef;
              return (
                <div
                  key={app.ref}
                  onClick={() => handleAppSelect(app.ref)}
                  className={`p-3 rounded-md border cursor-pointer transition-colors ${isActive ? 'bg-[#f0faf7] border-[#00c996] border-l-4' : 'bg-white border-gray-200 hover:border-[#00c996] border-l-4 border-l-transparent'}`}>
                  
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs text-gray-500">{app.ref}</span>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                      {app.product}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-[#1a2e35]">{app.name}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusColor(app.letterStatus)}`}>
                      
                      {app.letterStatus}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium text-[#1a2e35]">
                      PKR {formatMoney(app.sanctionedLimit)}
                    </span>
                    <span className="text-xs text-gray-500">
                      {calculateDaysSinceApproval(app.approvedDate)} days since
                      approval
                    </span>
                  </div>
                </div>);

            })}
          </div>
        </div>

        {/* RIGHT PANEL: DETAIL */}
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
                </div>
                <h2 className="text-2xl font-bold text-[#1a2e35] mb-1">
                  {selectedApp.name}
                </h2>
                <div className="text-sm text-gray-600">
                  Approved Limit:{' '}
                  <span className="font-bold text-[#1a2e35]">
                    PKR {formatMoney(selectedApp.sanctionedLimit)}
                  </span>
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  Approved by: {selectedApp.approvedBy} on{' '}
                  {selectedApp.approvedDate}
                </div>
              </div>
              <div>
                {selectedApp.letterStatus === 'Accepted' &&
              <button
                onClick={() => setActiveModule('handoff')}
                className="bg-[#00c996] hover:bg-[#00b386] text-white px-4 py-2 rounded-md font-medium text-sm transition-colors flex items-center gap-2">
                
                    Proceed to Account Handoff <ChevronRight size={16} />
                  </button>
              }
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
              {/* SECTION A: Sanction Letter Preview */}
              <section>
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-[#1a2e35]">
                        Sanction Letter — {selectedApp.ref}
                      </h3>
                      <p className="text-xs text-gray-500">
                        Auto-generated from approved application data
                      </p>
                    </div>
                    <button
                    onClick={() =>
                    showToast(
                      `Letter queued for print — ${selectedApp.ref}`
                    )
                    }
                    className="px-3 py-1.5 text-xs font-medium border border-gray-300 text-gray-600 rounded hover:bg-gray-100 transition-colors flex items-center gap-1.5">
                    
                      <Printer size={14} /> Print Letter
                    </button>
                  </div>
                  <div className="p-8 bg-gray-100 flex justify-center">
                    <div className="bg-white border border-gray-300 shadow-sm p-8 w-full max-w-2xl text-sm text-gray-800 font-serif leading-relaxed">
                      <div className="text-right mb-8 text-gray-500">
                        Date: {selectedApp.approvedDate}
                      </div>
                      <div className="mb-6">Dear {selectedApp.name},</div>
                      <div className="mb-6">
                        We are pleased to inform you that your application for a{' '}
                        {selectedApp.product} credit card has been approved
                        subject to the following terms:
                      </div>
                      <div className="grid grid-cols-2 gap-y-2 mb-6 ml-4">
                        <div className="font-medium">Credit Limit:</div>
                        <div>
                          PKR {formatMoney(selectedApp.sanctionedLimit)}
                        </div>
                        <div className="font-medium">Markup Rate:</div>
                        <div>{selectedApp.markupRate}</div>
                        <div className="font-medium">Annual Fee:</div>
                        <div>{selectedApp.annualFee}</div>
                        <div className="font-medium">Minimum Payment:</div>
                        <div>{selectedApp.minPayment}</div>
                      </div>
                      <div className="mb-6">
                        Schedule of Charges: Available at all branches and on
                        the bank's website. Forms part of this agreement by
                        reference.
                      </div>
                      {selectedApp.conditions &&
                    selectedApp.conditions.length > 0 &&
                    <div className="mb-6">
                            <div className="font-medium mb-2">
                              The following conditions apply:
                            </div>
                            <ul className="list-disc pl-8 space-y-1">
                              {selectedApp.conditions.map((c, i) =>
                        <li key={i}>{c}</li>
                        )}
                            </ul>
                          </div>
                    }
                      <div className="mb-8">
                        Please sign and return the acceptance copy to activate
                        your account.
                      </div>
                      <div className="font-bold text-[#1a2e35]">
                        [Bank Name] — Credit Card Division
                      </div>
                    </div>
                  </div>
                </div>

                {/* KFS Card */}
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden mt-6">
                  <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-[#1a2e35]">
                        Key Facts Statement (KFS)
                      </h3>
                      <p className="text-xs text-gray-500">
                        Mandatory per SBP BPRD Circular No. 06 of 2018 — plain
                        language summary of total cost of credit
                      </p>
                    </div>
                    <button
                    onClick={() =>
                    showToast(`KFS queued for print — ${selectedApp.ref}`)
                    }
                    className="px-3 py-1.5 text-xs font-medium border border-gray-300 text-gray-600 rounded hover:bg-gray-100 transition-colors flex items-center gap-1.5">
                    
                      <Printer size={14} /> Print KFS
                    </button>
                  </div>
                  <div className="p-8 bg-gray-100 flex justify-center">
                    <div className="bg-white border border-gray-300 shadow-sm p-8 w-full max-w-2xl text-sm text-gray-800 font-serif leading-relaxed">
                      <div className="text-center font-bold text-lg mb-6">
                        CREDIT CARD KEY FACTS STATEMENT
                      </div>

                      <div className="mb-6">
                        <div className="grid grid-cols-2 gap-y-2">
                          <div className="font-medium">Product:</div>
                          <div>{selectedApp.product}</div>
                          <div className="font-medium">Credit Limit:</div>
                          <div>
                            PKR {formatMoney(selectedApp.sanctionedLimit)}
                          </div>
                        </div>
                      </div>

                      <div className="font-bold mb-2 border-b border-gray-200 pb-1">
                        COST OF CREDIT
                      </div>
                      <div className="grid grid-cols-2 gap-y-2 mb-6">
                        <div className="font-medium">Markup Rate:</div>
                        <div>{selectedApp.markupRate}</div>
                        <div className="font-medium">
                          Annual Percentage Rate (APR):
                        </div>
                        <div>{parseInt(selectedApp.markupRate) + 2}% p.a.</div>
                        <div className="font-medium">Annual Fee:</div>
                        <div>{selectedApp.annualFee}</div>
                      </div>

                      <div className="font-bold mb-2 border-b border-gray-200 pb-1">
                        FEES & CHARGES
                      </div>
                      <div className="grid grid-cols-2 gap-y-2 mb-6">
                        <div className="font-medium">Late Payment Fee:</div>
                        <div>
                          PKR 1,000 or 3% of overdue amount (whichever is
                          higher)
                        </div>
                        <div className="font-medium">Cash Advance Fee:</div>
                        <div>3% of amount (minimum PKR 500)</div>
                        <div className="font-medium">Over-Limit Fee:</div>
                        <div>PKR 1,000</div>
                        <div className="font-medium">FX Conversion Fee:</div>
                        <div>2.5% of transaction value</div>
                        <div className="font-medium">Card Replacement Fee:</div>
                        <div>PKR 500</div>
                      </div>

                      <div className="font-bold mb-2 border-b border-gray-200 pb-1">
                        MINIMUM PAYMENT
                      </div>
                      <div className="mb-6">
                        5% of outstanding balance or PKR 500 — whichever is
                        higher
                        <br />
                        <span className="text-xs text-gray-500">
                          (per SBP PR-5)
                        </span>
                      </div>

                      <div className="font-bold mb-2 border-b border-gray-200 pb-1">
                        RIGHT TO CANCEL
                      </div>
                      <div className="mb-6">
                        You may cancel this credit card within 14 days of
                        receipt without any charges or penalty. Return the card
                        unactivated to any branch to cancel.
                        <br />
                        <span className="text-xs text-gray-500">
                          (14-day cooling off period per SBP Consumer Protection
                          Framework)
                        </span>
                      </div>

                      <div className="font-bold mb-2 border-b border-gray-200 pb-1">
                        TOTAL COST EXAMPLE
                      </div>
                      <div className="mb-6">
                        If you spend PKR{' '}
                        {formatMoney(selectedApp.sanctionedLimit * 0.5)} and
                        repay only the minimum each month, estimated total
                        repayment period: approximately 36-48 months
                      </div>

                      <div className="text-xs text-gray-500 mt-8 pt-4 border-t border-gray-200">
                        This statement does not constitute a contract. Full
                        terms and conditions apply as per the Schedule of
                        Charges available at all branches and [bank website].
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* RECORD ACCEPTANCE (3 CHANNELS) */}
              {(selectedApp.letterStatus === 'Pending Dispatch' ||
            selectedApp.letterStatus === 'Dispatched') &&
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="font-bold text-[#1a2e35] mb-3">
                    Record Acceptance
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    {/* CARD 1: Digital */}
                    <div
                  className={`bg-white rounded-lg p-4 shadow-sm border-2 flex flex-col ${selectedApp.channel === 'Digital' ? 'border-[#00c996]' : 'border-gray-200'}`}>
                  
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                          <Smartphone size={16} />
                        </div>
                        <h4 className="font-bold text-[#1a2e35] text-sm">
                          Digital
                        </h4>
                      </div>
                      <div className="text-xs text-gray-500 mb-4 flex-1">
                        Sanction letter delivered to applicant's mobile app.
                        Applicant accepts digitally with one tap.
                      </div>
                      {selectedApp.channel === 'Digital' &&
                  <div className="text-[10px] font-bold text-[#00c996] uppercase tracking-wider mb-3">
                          Primary channel for this application
                        </div>
                  }

                      {!digitalSent ?
                  <button
                    onClick={handleDigitalSend}
                    className="w-full bg-[#00c996] hover:bg-[#00b386] text-white py-2 rounded font-medium text-xs transition-colors">
                    
                          Send to Mobile App
                        </button> :

                  <div className="space-y-2 animate-in fade-in duration-300">
                          <div className="text-xs font-medium text-green-600 flex items-center gap-1">
                            <CheckCircle size={14} /> Letter delivered to app
                          </div>
                          <button
                      onClick={openDigitalModal}
                      className="w-full bg-[#00c996] hover:bg-[#00b386] text-white py-2 rounded font-medium text-xs transition-colors">
                      
                            Record Digital Acceptance
                          </button>
                        </div>
                  }
                    </div>

                    {/* CARD 2: Branch */}
                    <div
                  className={`bg-white rounded-lg p-4 shadow-sm border-2 flex flex-col ${selectedApp.channel === 'Branch' ? 'border-[#00c996]' : 'border-gray-200'}`}>
                  
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                          <Building size={16} />
                        </div>
                        <h4 className="font-bold text-[#1a2e35] text-sm">
                          Branch
                        </h4>
                      </div>
                      <div className="text-xs text-gray-500 mb-4 flex-1">
                        Applicant visits branch, reviews and signs acceptance at
                        the counter. Officer records immediately.
                      </div>
                      {selectedApp.channel === 'Branch' &&
                  <div className="text-[10px] font-bold text-[#00c996] uppercase tracking-wider mb-3">
                          Primary channel for this application
                        </div>
                  }
                      <button
                    onClick={openBranchModal}
                    className="w-full bg-[#00c996] hover:bg-[#00b386] text-white py-2 rounded font-medium text-xs transition-colors mt-auto">
                    
                        Record Branch Acceptance
                      </button>
                    </div>

                    {/* CARD 3: DSA */}
                    <div
                  className={`bg-white rounded-lg p-4 shadow-sm border-2 flex flex-col ${selectedApp.channel === 'DSA' ? 'border-[#00c996]' : 'border-gray-200'}`}>
                  
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
                          <UserCheck size={16} />
                        </div>
                        <h4 className="font-bold text-[#1a2e35] text-sm">
                          DSA
                        </h4>
                      </div>
                      <div className="text-xs text-gray-500 mb-4 flex-1">
                        DSA presented letter to applicant. Signed copy uploaded
                        by DSA.
                      </div>
                      {selectedApp.channel === 'DSA' &&
                  <div className="text-[10px] font-bold text-[#00c996] uppercase tracking-wider mb-3">
                          Primary channel for this application
                        </div>
                  }
                      <button
                    onClick={openDsaModal}
                    className="w-full bg-[#00c996] hover:bg-[#00b386] text-white py-2 rounded font-medium text-xs transition-colors mt-auto">
                    
                        Record DSA Acceptance
                      </button>
                    </div>
                  </div>
                </section>
            }

              {/* ACCEPTED STATE */}
              {selectedApp.letterStatus === 'Accepted' &&
            <section>
                  <div className="bg-green-50 border-2 border-green-400 rounded-lg p-6 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                        <CheckCircle size={20} />
                      </div>
                      <h3 className="font-bold text-green-800 text-lg">
                        Applicant has accepted the sanction terms
                      </h3>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
                      <div>
                        <div className="text-green-700/70 mb-1">Accepted</div>
                        <div className="font-bold text-green-900">
                          {selectedApp.acceptedDate}
                        </div>
                      </div>
                      <div>
                        <div className="text-green-700/70 mb-1">Via</div>
                        <div className="font-bold text-green-900">
                          {selectedApp.acceptanceRef?.startsWith('DIG') ?
                      'Digital App' :
                      selectedApp.acceptanceRef?.startsWith('BRN') ?
                      'Branch' :
                      'DSA'}
                        </div>
                      </div>
                      <div>
                        <div className="text-green-700/70 mb-1">
                          Acceptance Ref
                        </div>
                        <div className="font-bold text-green-900">
                          {selectedApp.acceptanceRef}
                        </div>
                      </div>
                    </div>
                    <button
                  onClick={() => setActiveModule('handoff')}
                  className="w-full bg-[#00c996] hover:bg-[#00b386] text-white py-3 rounded-md font-bold text-sm transition-colors shadow-sm">
                  
                      Proceed to Account Handoff
                    </button>
                  </div>
                </section>
            }

              {/* SECTION D: Communication Log */}
              <section>
                <h3 className="font-bold text-[#1a2e35] mb-3">
                  Communication Log
                </h3>
                <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                  <div className="space-y-4 relative before:absolute before:inset-0 before:ml-[11px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-white bg-gray-200 text-gray-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-3 rounded border border-gray-100 bg-gray-50 shadow-sm">
                        <div className="flex items-center justify-between mb-1">
                          <div className="font-bold text-[#1a2e35] text-xs">
                            Application Approved
                          </div>
                          <div className="text-[10px] text-gray-500">
                            {selectedApp.approvedDate}
                          </div>
                        </div>
                        <div className="text-xs text-gray-600">
                          By {selectedApp.approvedBy}
                        </div>
                      </div>
                    </div>

                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-white bg-gray-200 text-gray-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-3 rounded border border-gray-100 bg-gray-50 shadow-sm">
                        <div className="flex items-center justify-between mb-1">
                          <div className="font-bold text-[#1a2e35] text-xs">
                            Sanction Letter Generated
                          </div>
                          <div className="text-[10px] text-gray-500">
                            {selectedApp.approvedDate}
                          </div>
                        </div>
                        <div className="text-xs text-gray-600">
                          By Soban.Najam1
                        </div>
                      </div>
                    </div>

                    {selectedApp.letterStatus === 'Accepted' &&
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-white bg-green-100 text-green-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-3 rounded border border-green-100 bg-green-50 shadow-sm">
                          <div className="flex items-center justify-between mb-1">
                            <div className="font-bold text-green-800 text-xs">
                              Acceptance Received
                            </div>
                            <div className="text-[10px] text-green-600/70">
                              {selectedApp.acceptedDate}
                            </div>
                          </div>
                          <div className="text-xs text-green-700">
                            Ref: {selectedApp.acceptanceRef}
                          </div>
                        </div>
                      </div>
                  }
                  </div>
                </div>
              </section>
            </div>
          </div>
        }
      </div>

      {/* DIGITAL ACCEPTANCE MODAL */}
      {showDigitalModal &&
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-[#1a2e35]">
                Record Digital Acceptance
              </h3>
              <button
              onClick={() => setShowDigitalModal(false)}
              className="text-gray-400 hover:text-gray-600">
              
                <XCircle size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded p-4 text-sm text-blue-800">
                <div className="font-bold mb-2">
                  Applicant accepted via mobile app
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-blue-600/70">Timestamp:</div>
                  <div className="font-medium">
                    {new Date().toLocaleString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                  </div>
                  <div className="text-blue-600/70">Method:</div>
                  <div className="font-medium">Digital — mobile app</div>
                  <div className="text-blue-600/70">OTP verified:</div>
                  <div className="font-medium">Yes</div>
                </div>
              </div>
              <label className="flex items-start gap-2 text-sm cursor-pointer mt-4">
                <input
                type="checkbox"
                className="mt-1 text-[#00c996] focus:ring-[#00c996] rounded border-gray-300"
                checked={coolingOffChecked}
                onChange={(e) => setCoolingOffChecked(e.target.checked)} />
              
                <span className="text-gray-700">
                  I confirm the applicant has been informed of their right to
                  cancel within 14 days of card receipt at no charge, as
                  required by SBP's Consumer Protection Framework.
                </span>
              </label>
              <label className="flex items-start gap-2 text-sm cursor-pointer mt-2">
                <input
                type="checkbox"
                className="mt-1 text-[#00c996] focus:ring-[#00c996] rounded border-gray-300"
                checked={kfsAckChecked}
                onChange={(e) => setKfsAckChecked(e.target.checked)} />
              
                <span className="text-gray-700">
                  I confirm the Key Facts Statement has been provided to and
                  reviewed by the applicant prior to acceptance.
                </span>
              </label>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button
              onClick={() => setShowDigitalModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800">
              
                Cancel
              </button>
              <button
              onClick={handleDigitalAcceptance}
              disabled={!coolingOffChecked || !kfsAckChecked}
              className="px-6 py-2 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              
                Confirm
              </button>
            </div>
          </div>
        </div>
      }

      {/* BRANCH ACCEPTANCE MODAL */}
      {showBranchModal &&
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-[#1a2e35]">
                Record Branch Acceptance
              </h3>
              <button
              onClick={() => setShowBranchModal(false)}
              className="text-gray-400 hover:text-gray-600">
              
                <XCircle size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-[#1a2e35] mb-1">
                  Accepted By
                </label>
                <input
                type="text"
                readOnly
                value={selectedApp.name}
                className="w-full p-2 text-sm border border-gray-300 rounded-md bg-gray-50 text-gray-500" />
              
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1a2e35] mb-1">
                  Branch
                </label>
                <input
                type="text"
                readOnly
                value={selectedApp.branch}
                className="w-full p-2 text-sm border border-gray-300 rounded-md bg-gray-50 text-gray-500" />
              
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1a2e35] mb-1">
                  Accepted Date *
                </label>
                <input
                type="date"
                value={branchAcceptanceDate}
                onChange={(e) => setBranchAcceptanceDate(e.target.value)}
                className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#00c996]" />
              
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1a2e35] mb-1">
                  Officer at Counter
                </label>
                <input
                type="text"
                readOnly
                value="Soban.Najam1"
                className="w-full p-2 text-sm border border-gray-300 rounded-md bg-gray-50 text-gray-500" />
              
              </div>
              <label className="flex items-start gap-2 text-sm cursor-pointer mt-4">
                <input
                type="checkbox"
                className="mt-1 text-[#00c996] focus:ring-[#00c996] rounded border-gray-300"
                checked={branchIdVerified}
                onChange={(e) => setBranchIdVerified(e.target.checked)} />
              
                <span className="text-gray-700">
                  ID Verified at Counter (Mandatory)
                </span>
              </label>
              <label className="flex items-start gap-2 text-sm cursor-pointer mt-2">
                <input
                type="checkbox"
                className="mt-1 text-[#00c996] focus:ring-[#00c996] rounded border-gray-300"
                checked={coolingOffChecked}
                onChange={(e) => setCoolingOffChecked(e.target.checked)} />
              
                <span className="text-gray-700">
                  I confirm the applicant has been informed of their right to
                  cancel within 14 days of card receipt at no charge, as
                  required by SBP's Consumer Protection Framework.
                </span>
              </label>
              <label className="flex items-start gap-2 text-sm cursor-pointer mt-2">
                <input
                type="checkbox"
                className="mt-1 text-[#00c996] focus:ring-[#00c996] rounded border-gray-300"
                checked={kfsAckChecked}
                onChange={(e) => setKfsAckChecked(e.target.checked)} />
              
                <span className="text-gray-700">
                  I confirm the Key Facts Statement has been provided to and
                  reviewed by the applicant prior to acceptance.
                </span>
              </label>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button
              onClick={() => setShowBranchModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800">
              
                Cancel
              </button>
              <button
              onClick={handleBranchAcceptance}
              disabled={!coolingOffChecked || !kfsAckChecked}
              className="px-6 py-2 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              
                Confirm
              </button>
            </div>
          </div>
        </div>
      }

      {/* DSA ACCEPTANCE MODAL */}
      {showDsaModal &&
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-[#1a2e35]">
                Record DSA Acceptance
              </h3>
              <button
              onClick={() => setShowDsaModal(false)}
              className="text-gray-400 hover:text-gray-600">
              
                <XCircle size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#1a2e35] mb-1">
                    DSA Code *
                  </label>
                  <input
                  type="text"
                  value={dsaCode}
                  onChange={(e) => setDsaCode(e.target.value)}
                  className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#00c996]" />
                
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#1a2e35] mb-1">
                    DSA Name *
                  </label>
                  <input
                  type="text"
                  value={dsaName}
                  onChange={(e) => setDsaName(e.target.value)}
                  className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#00c996]" />
                
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1a2e35] mb-1">
                  Signed Copy Reference *
                </label>
                <input
                type="text"
                value={dsaSignedRef}
                onChange={(e) => setDsaSignedRef(e.target.value)}
                className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#00c996]" />
              
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1a2e35] mb-1">
                  Acceptance Date *
                </label>
                <input
                type="date"
                value={dsaAcceptanceDate}
                onChange={(e) => setDsaAcceptanceDate(e.target.value)}
                className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#00c996]" />
              
              </div>
              <label className="flex items-start gap-2 text-sm cursor-pointer mt-4">
                <input
                type="checkbox"
                className="mt-1 text-[#00c996] focus:ring-[#00c996] rounded border-gray-300"
                checked={coolingOffChecked}
                onChange={(e) => setCoolingOffChecked(e.target.checked)} />
              
                <span className="text-gray-700">
                  I confirm the applicant has been informed of their right to
                  cancel within 14 days of card receipt at no charge, as
                  required by SBP's Consumer Protection Framework.
                </span>
              </label>
              <label className="flex items-start gap-2 text-sm cursor-pointer mt-2">
                <input
                type="checkbox"
                className="mt-1 text-[#00c996] focus:ring-[#00c996] rounded border-gray-300"
                checked={kfsAckChecked}
                onChange={(e) => setKfsAckChecked(e.target.checked)} />
              
                <span className="text-gray-700">
                  I confirm the Key Facts Statement has been provided to and
                  reviewed by the applicant prior to acceptance.
                </span>
              </label>
            </div>
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button
              onClick={() => setShowDsaModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800">
              
                Cancel
              </button>
              <button
              onClick={handleDsaAcceptance}
              disabled={!coolingOffChecked || !kfsAckChecked}
              className="px-6 py-2 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              
                Confirm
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