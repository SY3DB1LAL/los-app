import React, { useMemo, useState } from 'react';
import {
  Search,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronRight,
  FileText,
  User,
  AlertTriangle,
  ShieldCheck } from
'lucide-react';
import { useLosData } from '../LosDataContext';
// --- COMPONENTS ---
export function ApprovalQueue({
  setActiveModule


}: {setActiveModule: (m: string) => void;}) {
  const { applications: allApps, updateApplication } = useLosData();
  // Approval queue derives from any application that has entered the
  // approval workflow (approvalStatus set). Field aliases keep the
  // existing UI bindings intact.
  const applications = allApps.
  filter((a) => a.approvalStatus !== null).
  map((a) => ({
    ...a,
    limitRequested: a.limitAmount,
    sanctionedLimit: a.sanctionedLimit ?? 0,
    ecibScore: a.score ?? 0,
    internalScore: a.internalScore ?? 0,
    dbr: a.dbr ?? 0,
    underwriter: a.officer,
    submittedDate: a.appliedDate,
    daysPending: 0,
    uwRecommendation: a.uwRecommendation ?? 'Assessment pending',
    conditions: a.conditions ?? [],
    approvalStatus: a.approvalStatus ?? ''
  }));
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRef, setSelectedRef] = useState('LOS-2026-0281');
  const [isMatrixOpen, setIsMatrixOpen] = useState(false);
  // Decision Form State
  const [decision, setDecision] = useState<string>('');
  const [amendedLimit, setAmendedLimit] = useState<number>(0);
  const [decisionNotes, setDecisionNotes] = useState('');
  const [sendBackReason, setSendBackReason] = useState('');
  const [toast, setToast] = useState<{
    message: string;
    action?: {
      label: string;
      onClick: () => void;
    };
  } | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const showToast = (
  message: string,
  action?: {
    label: string;
    onClick: () => void;
  }) =>
  {
    setToast({
      message,
      action
    });
    setTimeout(() => setToast(null), 5000);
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
  const kpiPending = applications.filter((a) =>
  a.approvalStatus.includes('Pending')
  ).length;
  const kpiApproved = applications.filter(
    (a) => a.approvalStatus === 'Approved'
  ).length;
  const kpiConditions = applications.filter(
    (a) => a.conditions && a.conditions.length > 0
  ).length;
  // Handlers
  const handleAppSelect = (ref: string) => {
    const app = applications.find((a) => a.ref === ref);
    if (app) {
      setSelectedRef(ref);
      setDecision('');
      setAmendedLimit(app.sanctionedLimit);
      setDecisionNotes('');
      setSendBackReason('');
    }
  };
  const getApproverBand = (limit: number) => {
    if (limit <= 100000) return 'Branch Manager (BM)';
    if (limit <= 500000) return 'Regional Credit Officer (RCO)';
    if (limit <= 1000000) return 'Area Credit Head (ACH)';
    if (limit <= 3000000) return 'Consumer Credit Head (CCH)';
    return 'Group Head Consumer Banking';
  };
  const handleSubmitDecision = () => {
    const today = new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
    let toastMessage = '';
    if (decision.startsWith('Approve')) {
      updateApplication(selectedApp.ref, {
        approvalStatus: 'Approved',
        approvedBy: 'Soban.Najam1 (Acting Authority)',
        approvedDate: today,
        status: 'Approved',
        sanctionedLimit:
        decision === 'Approve — amend limit' ?
        amendedLimit :
        selectedApp.sanctionedLimit,
        handoffStatus: null,
        ccmisAccountNo: null
      });
      toastMessage = `${selectedApp.ref} approved — routing to Account Handoff...`;
      setTimeout(() => setActiveModule('handoff'), 1500);
    } else if (decision === 'Send back to underwriter') {
      updateApplication(selectedApp.ref, {
        approvalStatus: 'Under Review'
      });
      toastMessage = `${selectedApp.ref} returned to underwriter`;
    } else if (decision === 'Decline') {
      updateApplication(selectedApp.ref, {
        approvalStatus: 'Declined',
        status: 'Declined'
      });
      toastMessage = `${selectedApp.ref} declined — decline letter queued`;
    }
    setShowSubmitModal(false);
    showToast(toastMessage);
  };
  const isFormValid = () => {
    if (!decision) return false;
    if (!decisionNotes) return false;
    if (decision === 'Send back to underwriter' && !sendBackReason) return false;
    return true;
  };
  const getStatusColor = (status: string) => {
    if (status.includes('Pending'))
    return 'bg-amber-100 text-amber-800 border-amber-200';
    if (status === 'Approved')
    return 'bg-green-100 text-green-800 border-green-200';
    if (status === 'Declined') return 'bg-red-100 text-red-800 border-red-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };
  const getDaysColor = (days: number) => {
    if (days <= 1) return 'text-green-600';
    if (days <= 3) return 'text-amber-600';
    return 'text-red-600';
  };
  return (
    <div className="flex flex-col h-full">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#1a2e35] mb-2">
          Approval Queue
        </h1>
        <p className="text-sm text-[#4a7a72] max-w-4xl leading-relaxed">
          Credit decisions assessed by underwriting are reviewed here by the
          appropriate authority based on sanctioned limit band. Full
          maker-checker enforced — the underwriter cannot approve their own
          assessment.
        </p>
      </div>

      {/* KPI TILES */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#00c996]">
          <div className="text-3xl font-bold text-[#1a2e35]">{kpiPending}</div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Pending Review
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Awaiting authority decision
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#10b981]">
          <div className="text-3xl font-bold text-[#1a2e35]">{kpiApproved}</div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Approved (MTD)
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Cleared for sanction
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-blue-500">
          <div className="text-3xl font-bold text-[#1a2e35]">
            1.8 <span className="text-lg text-gray-500">days</span>
          </div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Avg Decision TAT
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            From submission to approval
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm border-l-4 border-l-[#d97706]">
          <div className="text-3xl font-bold text-[#1a2e35]">
            {kpiConditions}
          </div>
          <div className="text-sm font-medium text-[#1a2e35] mt-1">
            Conditions Applied
          </div>
          <div className="text-xs text-[#8faaa5] mt-1">
            Requires special handling
          </div>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="flex flex-1 min-h-0 gap-6">
        {/* LEFT PANEL: QUEUE */}
        <div className="w-[38%] flex flex-col bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-[#1a2e35]">Queue List</h2>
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
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusColor(app.approvalStatus)}`}>
                      
                      {app.approvalStatus}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm mb-1">
                    <span className="font-medium text-[#1a2e35]">
                      PKR {formatMoney(app.sanctionedLimit)}
                    </span>
                    <span
                      className={`font-medium text-xs ${getDaysColor(app.daysPending)}`}>
                      
                      {app.daysPending} {app.daysPending === 1 ? 'day' : 'days'}
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">
                    {app.approvalBand}
                  </div>
                </div>);

            })}
          </div>
        </div>

        {/* RIGHT PANEL: DETAIL */}
        {selectedApp &&
        <div className="w-[62%] flex flex-col bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="p-5 border-b border-gray-200 bg-gray-50">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-medium text-gray-500">
                      {selectedApp.ref}
                    </span>
                    <span className="text-xs font-semibold bg-gray-200 text-gray-700 px-2 py-0.5 rounded">
                      {selectedApp.product}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#1a2e35]">
                    {selectedApp.name}
                  </h2>
                </div>
                <div className="bg-[#00c996]/10 border border-[#00c996]/20 px-3 py-1.5 rounded-md text-right">
                  <div className="text-[10px] text-[#00c996] font-bold uppercase tracking-wider mb-0.5">
                    Required Approver
                  </div>
                  <div className="text-sm font-bold text-[#1a2e35]">
                    {selectedApp.approvalBand}
                  </div>
                </div>
              </div>
              <div className="flex gap-6 text-sm text-gray-600">
                <span className="flex items-center gap-1.5">
                  <User size={14} /> Underwriter:{' '}
                  <span className="font-medium text-[#1a2e35]">
                    {selectedApp.underwriter}
                  </span>
                </span>
                <span className="flex items-center gap-1.5">
                  <FileText size={14} /> Submitted:{' '}
                  <span className="font-medium text-[#1a2e35]">
                    {selectedApp.submittedDate}
                  </span>
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
              {/* SECTION A: Assessment Summary */}
              <section>
                <h3 className="font-bold text-[#1a2e35] mb-3">
                  Assessment Summary
                </h3>
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                  <div className="grid grid-cols-4 divide-x divide-gray-200 border-b border-gray-200">
                    <div className="p-4">
                      <div className="text-xs text-gray-500 mb-1">
                        Sanctioned Limit
                      </div>
                      <div className="font-bold text-lg text-[#1a2e35]">
                        PKR {formatMoney(selectedApp.sanctionedLimit)}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="text-xs text-gray-500 mb-1">
                        vs Requested
                      </div>
                      <div className="font-medium text-gray-700">
                        PKR {formatMoney(selectedApp.limitRequested)}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="text-xs text-gray-500 mb-1">DBR</div>
                      <div
                      className={`font-bold text-lg ${selectedApp.dbr <= 40 ? 'text-green-600' : selectedApp.dbr <= 50 ? 'text-amber-500' : 'text-red-600'}`}>
                      
                        {selectedApp.dbr}%
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="text-xs text-gray-500 mb-1">
                        Internal Score
                      </div>
                      <div className="font-bold text-lg text-[#1a2e35]">
                        {selectedApp.internalScore}
                        <span className="text-sm text-gray-400 font-normal">
                          /100
                        </span>
                      </div>
                    </div>
                  </div>
                  <div
                  className={`p-4 border-l-4 ${selectedApp.uwRecommendation.includes('conditions') ? 'border-l-amber-400 bg-amber-50/30' : selectedApp.uwRecommendation.includes('Approve') ? 'border-l-[#00c996] bg-[#00c996]/5' : 'border-l-red-500 bg-red-50/30'}`}>
                  
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                      UW Recommendation
                    </div>
                    <div className="font-medium text-[#1a2e35] mb-2">
                      {selectedApp.uwRecommendation}
                    </div>
                    <div className="text-xs text-gray-500">
                      Submitted by: {selectedApp.underwriter}
                    </div>
                  </div>
                </div>

                {selectedApp.conditions &&
              selectedApp.conditions.length > 0 &&
              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 text-amber-800 font-bold mb-2">
                        <AlertTriangle size={16} />
                        Recommended Conditions
                      </div>
                      <ul className="list-disc pl-5 space-y-1 text-sm text-amber-900 mb-3">
                        {selectedApp.conditions.map((c, i) =>
                  <li key={i}>{c}</li>
                  )}
                      </ul>
                      <div className="text-xs font-medium text-amber-700 bg-amber-100/50 inline-block px-2 py-1 rounded">
                        Conditions must be noted on sanction letter.
                      </div>
                    </div>
              }
              </section>

              {/* SECTION B: Approval Decision */}
              {selectedApp.approvalStatus.includes('Pending') &&
            <section>
                  <div className="bg-white border-2 border-[#00c996] rounded-lg shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-gray-200 bg-[#00c996]/5 flex items-center gap-2">
                      <ShieldCheck className="text-[#00c996]" size={20} />
                      <h3 className="font-bold text-[#1a2e35] text-lg">
                        Approval Decision
                      </h3>
                    </div>
                    <div className="p-6 space-y-6">
                      <div>
                        <label className="block text-sm font-bold text-[#1a2e35] mb-3">
                          Decision *
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          <label
                        className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${decision === 'Approve' ? 'border-[#00c996] bg-[#00c996]/5' : 'border-gray-200 hover:bg-gray-50'}`}>
                        
                            <input
                          type="radio"
                          name="dec"
                          value="Approve"
                          checked={decision === 'Approve'}
                          onChange={(e) => setDecision(e.target.value)}
                          className="text-[#00c996] focus:ring-[#00c996]" />
                        
                            <span className="text-sm font-medium text-[#1a2e35]">
                              Approve
                            </span>
                          </label>
                          <label
                        className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${decision === 'Approve — amend limit' ? 'border-[#00c996] bg-[#00c996]/5' : 'border-gray-200 hover:bg-gray-50'}`}>
                        
                            <input
                          type="radio"
                          name="dec"
                          value="Approve — amend limit"
                          checked={decision === 'Approve — amend limit'}
                          onChange={(e) => setDecision(e.target.value)}
                          className="text-[#00c996] focus:ring-[#00c996]" />
                        
                            <span className="text-sm font-medium text-[#1a2e35]">
                              Approve — amend limit
                            </span>
                          </label>
                          <label
                        className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${decision === 'Approve — add/modify conditions' ? 'border-[#00c996] bg-[#00c996]/5' : 'border-gray-200 hover:bg-gray-50'}`}>
                        
                            <input
                          type="radio"
                          name="dec"
                          value="Approve — add/modify conditions"
                          checked={
                          decision === 'Approve — add/modify conditions'
                          }
                          onChange={(e) => setDecision(e.target.value)}
                          className="text-[#00c996] focus:ring-[#00c996]" />
                        
                            <span className="text-sm font-medium text-[#1a2e35]">
                              Approve — add/modify conditions
                            </span>
                          </label>
                          <label
                        className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${decision === 'Send back to underwriter' ? 'border-amber-500 bg-amber-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                        
                            <input
                          type="radio"
                          name="dec"
                          value="Send back to underwriter"
                          checked={decision === 'Send back to underwriter'}
                          onChange={(e) => setDecision(e.target.value)}
                          className="text-amber-600 focus:ring-amber-500" />
                        
                            <span className="text-sm font-medium text-[#1a2e35]">
                              Send back to underwriter
                            </span>
                          </label>
                          <label
                        className={`col-span-2 flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${decision === 'Decline' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                        
                            <input
                          type="radio"
                          name="dec"
                          value="Decline"
                          checked={decision === 'Decline'}
                          onChange={(e) => setDecision(e.target.value)}
                          className="text-red-600 focus:ring-red-500" />
                        
                            <span className="text-sm font-medium text-[#1a2e35]">
                              Decline
                            </span>
                          </label>
                        </div>
                      </div>

                      {decision === 'Approve — amend limit' &&
                  <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                          <label className="block text-sm font-bold text-[#1a2e35] mb-2">
                            New Limit (PKR) *
                          </label>
                          <input
                      type="number"
                      value={amendedLimit}
                      onChange={(e) =>
                      setAmendedLimit(Number(e.target.value))
                      }
                      className="w-full p-3 text-lg font-bold border border-gray-300 rounded-md focus:outline-none focus:border-[#00c996] focus:ring-1 focus:ring-[#00c996]" />
                    
                          {getApproverBand(amendedLimit) !==
                    selectedApp.approvalBand &&
                    <div className="mt-2 text-xs font-medium text-amber-700 bg-amber-50 p-2 rounded border border-amber-200 flex items-start gap-2">
                              <AlertTriangle
                        size={14}
                        className="shrink-0 mt-0.5" />
                      
                              ⚠ Amended limit changes approval authority to{' '}
                              {getApproverBand(amendedLimit)}. Resubmission
                              required.
                            </div>
                    }
                        </div>
                  }

                      {decision === 'Send back to underwriter' &&
                  <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                          <label className="block text-sm font-bold text-[#1a2e35] mb-2">
                            Reason for Return *
                          </label>
                          <textarea
                      rows={3}
                      placeholder="Specify what needs to be reassessed..."
                      className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-amber-500 resize-none"
                      value={sendBackReason}
                      onChange={(e) => setSendBackReason(e.target.value)}>
                    </textarea>
                        </div>
                  }

                      <div>
                        <label className="block text-sm font-bold text-[#1a2e35] mb-2">
                          Decision Notes *
                        </label>
                        <textarea
                      rows={3}
                      placeholder="Provide rationale for your decision..."
                      className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#00c996] resize-none"
                      value={decisionNotes}
                      onChange={(e) => setDecisionNotes(e.target.value)}>
                    </textarea>
                      </div>

                      <button
                    disabled={!isFormValid()}
                    onClick={() => setShowSubmitModal(true)}
                    className="w-full py-3 bg-[#00c996] text-white font-bold rounded-md hover:bg-[#00b386] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                    
                        Submit Decision
                      </button>
                    </div>
                  </div>
                </section>
            }

              {/* SECTION C: Approval Record */}
              {selectedApp.approvalStatus === 'Approved' &&
            <section>
                  <div className="bg-green-50 border-2 border-green-400 rounded-lg p-6 shadow-sm">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                          <CheckCircle size={24} />
                        </div>
                        <div>
                          <h3 className="font-bold text-green-800 text-lg">
                            Application Approved
                          </h3>
                          <div className="text-sm text-green-700">
                            Cleared for sanction and communication
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-green-600 mb-1">
                          Approval Ref
                        </div>
                        <div className="font-mono text-sm font-bold text-green-800">
                          APR-2026-9921
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded border border-green-200 p-4 mb-6 grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Approved By:</span>
                        <span className="font-bold text-[#1a2e35]">
                          {selectedApp.approvedBy}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Approved Date:</span>
                        <span className="font-medium text-[#1a2e35]">
                          {selectedApp.approvedDate}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Sanctioned Limit:</span>
                        <span className="font-bold text-[#1a2e35]">
                          PKR {formatMoney(selectedApp.sanctionedLimit)}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Conditions:</span>
                        <span className="font-medium text-[#1a2e35]">
                          {selectedApp.conditions &&
                      selectedApp.conditions.length > 0 ?
                      `${selectedApp.conditions.length} applied` :
                      'None'}
                        </span>
                      </div>
                    </div>

                    <button
                  onClick={() => setActiveModule('handoff')}
                  className="bg-[#00c996] hover:bg-[#00b386] text-white font-medium px-6 py-2.5 rounded shadow-sm transition-colors text-sm w-full">
                  
                      View in Account Handoff →
                    </button>
                    <div className="mt-4 p-3 rounded border border-teal-200 bg-teal-50 text-xs text-teal-800">
                      Account creation in CCMIS and card production order have
                      been triggered automatically. The sanction letter has been
                      dispatched to the applicant alongside the card.
                    </div>
                  </div>
                </section>
            }
            </div>
          </div>
        }
      </div>

      {/* APPROVAL AUTHORITY MATRIX */}
      <div className="mt-6 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <button
          onClick={() => setIsMatrixOpen(!isMatrixOpen)}
          className="w-full p-4 flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors">
          
          <div className="flex items-center gap-2 font-bold text-[#1a2e35]">
            <ShieldCheck size={18} className="text-[#00c996]" />
            Approval Authority Matrix
          </div>
          {isMatrixOpen ?
          <ChevronDown size={20} className="text-gray-500" /> :

          <ChevronRight size={20} className="text-gray-500" />
          }
        </button>

        {isMatrixOpen &&
        <div className="p-4 border-t border-gray-200">
            <table className="w-full text-sm text-left mb-4">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase border-b border-gray-200">
                <tr>
                  <th className="px-4 py-2">Sanctioned Limit Band</th>
                  <th className="px-4 py-2">Required Authority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="px-4 py-2 font-medium">≤ PKR 100,000</td>
                  <td className="px-4 py-2">Branch Manager (BM)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-medium">
                    PKR 100,001 – 500,000
                  </td>
                  <td className="px-4 py-2">Regional Credit Officer (RCO)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-medium">
                    PKR 500,001 – 1,000,000
                  </td>
                  <td className="px-4 py-2">Area Credit Head (ACH)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-medium">
                    PKR 1,000,001 – 3,000,000
                  </td>
                  <td className="px-4 py-2">Consumer Credit Head (CCH)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-medium">PKR 3,000,001+</td>
                  <td className="px-4 py-2">Group Head Consumer Banking</td>
                </tr>
              </tbody>
            </table>
            <div className="text-xs text-amber-700 bg-amber-50 p-3 rounded border border-amber-200">
              <span className="font-bold">Note:</span> The underwriter who
              assessed this application cannot be its approver. Maker-checker is
              system-enforced.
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
                Confirm Approval Decision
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
                  <span className="text-gray-500">Decision:</span>
                  <span
                  className={`font-bold ${decision.startsWith('Approve') ? 'text-green-600' : decision === 'Decline' ? 'text-red-600' : 'text-amber-600'}`}>
                  
                    {decision}
                  </span>
                </div>
                {decision.startsWith('Approve') &&
              <div className="flex justify-between">
                    <span className="text-gray-500">Sanctioned Limit:</span>{' '}
                    <span className="font-medium text-[#1a2e35]">
                      PKR{' '}
                      {formatMoney(
                    decision === 'Approve — amend limit' ?
                    amendedLimit :
                    selectedApp.sanctionedLimit
                  )}
                    </span>
                  </div>
              }
                <div className="flex justify-between pt-2 border-t border-gray-200">
                  <span className="text-gray-500">Acting Approver:</span>
                  <span className="font-bold text-[#1a2e35]">Soban.Najam1</span>
                </div>
              </div>
              <label className="flex items-start gap-2 text-sm cursor-pointer">
                <input
                type="checkbox"
                className="mt-1"
                required
                id="approval-confirm" />
              
                <span className="text-gray-700">
                  I confirm this decision complies with bank credit policy and
                  my delegated approval authority.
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
                !(
                document.getElementById(
                  'approval-confirm'
                ) as HTMLInputElement)?.
                checked)

                return alert('Please check the declaration box.');
                handleSubmitDecision();
              }}
              className="px-6 py-2 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386] transition-colors">
              
                Confirm Decision
              </button>
            </div>
          </div>
        </div>
      }

      {/* TOAST */}
      {toast &&
      <div className="fixed bottom-6 right-6 bg-[#1a2e35] text-white px-4 py-3 rounded shadow-lg border-l-4 border-l-[#00c996] flex items-center gap-4 z-50 animate-[fadeIn_0.3s_ease-out]">
          <div className="flex items-center gap-3">
            <CheckCircle size={18} className="text-[#00c996]" />
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
          {toast.action &&
        <button
          onClick={toast.action.onClick}
          className="text-xs font-bold text-[#00c996] hover:text-white bg-[#00c996]/10 hover:bg-[#00c996]/20 px-3 py-1.5 rounded transition-colors whitespace-nowrap">
          
              {toast.action.label}
            </button>
        }
        </div>
      }
    </div>);

}