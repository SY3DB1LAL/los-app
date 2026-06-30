import React, { useEffect, useState } from 'react';
import {
  ChevronRight,
  CheckCircle2,
  Clock,
  CreditCard,
  Truck,
  Package,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Phone,
  Smartphone,
  Building2,
  Globe,
  Loader2 } from
'lucide-react';
import { useLosData } from '../LosDataContext';
interface AccountHandoffProps {
  setActiveModule: (m: string) => void;
}
export function AccountHandoff({ setActiveModule }: AccountHandoffProps) {
  const { applications, updateApplication } = useLosData();
  // Handoff queue: every approved application
  const handoffApps = applications.filter(
    (a) => a.approvalStatus === 'Approved'
  );
  const [selectedRef, setSelectedRef] = useState<string>(
    handoffApps[0]?.ref || ''
  );
  const [isDataExpanded, setIsDataExpanded] = useState(false);
  const [showActivationModal, setShowActivationModal] = useState(false);
  const [activationChannel, setActivationChannel] = useState('IVR');
  const [activationRef, setActivationRef] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  // Keep a valid selection as the queue changes
  useEffect(() => {
    if (!handoffApps.find((a) => a.ref === selectedRef) && handoffApps[0]) {
      setSelectedRef(handoffApps[0].ref);
    }
  }, [handoffApps, selectedRef]);
  const selectedApp = applications.find((app) => app.ref === selectedRef);
  const today = () =>
  new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };
  const handleConfirmAccountCreation = () => {
    if (!selectedApp) return;
    setCreating(true);
    setTimeout(() => {
      const accNo = 'CC-2026-' + Math.floor(10000 + Math.random() * 90000);
      const cpo = 'CPO-2026-0' + Math.floor(100 + Math.random() * 900);
      updateApplication(selectedApp.ref, {
        handoffStatus: 'Handoff Complete',
        handoffDate: today(),
        handoffBy: 'Soban.Najam1',
        ccmisAccountNo: accNo,
        cardProductionRef: cpo,
        cardStatus: 'Ordered',
        activationStatus: 'Pending Activation',
        status: 'Pending Activation'
      });
      setCreating(false);
      showToast(
        `Account ${accNo} created in CCMIS — card production order ${cpo} raised`
      );
    }, 1600);
  };
  const handleUpdateCardStatus = (status: string, toastMsg: string) => {
    if (selectedApp) {
      updateApplication(selectedApp.ref, {
        cardStatus: status
      });
      showToast(toastMsg);
    }
  };
  const handleConfirmActivation = () => {
    if (selectedApp) {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 30);
      const billingDate = futureDate.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
      updateApplication(selectedApp.ref, {
        activationStatus: 'Active',
        cardStatus: 'Activated',
        status: 'Account Created',
        activationDate: today(),
        activationChannel: activationChannel,
        firstBillingDate: billingDate
      } as any);
      setShowActivationModal(false);
      showToast(
        `Account ${selectedApp.ccmisAccountNo} activated — Card LMS record created — First billing cycle: ${billingDate}`
      );
    }
  };
  // KPIs (derived from the full application pool)
  const transferredCount = applications.filter(
    (a) => a.handoffStatus === 'Handoff Complete'
  ).length;
  const pendingActivationCount = applications.filter(
    (a) => a.activationStatus === 'Pending Activation'
  ).length;
  const cardsInProductionCount = applications.filter((a) =>
  ['Ordered', 'In Production'].includes(a.cardStatus || '')
  ).length;
  const cardsInTransitCount = applications.filter(
    (a) => a.cardStatus === 'In Transit'
  ).length;
  const cardBadgeClass = (status: string | null) =>
  status === 'Ordered' ?
  'bg-gray-100 text-gray-700' :
  status === 'In Production' ?
  'bg-blue-100 text-blue-700' :
  status === 'In Transit' ?
  'bg-orange-100 text-orange-700' :
  status === 'Delivered' ?
  'bg-teal-100 text-teal-700' :
  'bg-green-100 text-green-700';
  const handedOff = selectedApp?.handoffStatus === 'Handoff Complete';
  return (
    <div className="flex flex-col h-full bg-[#f8f9fa]">
      {/* Header */}
      <div className="px-6 py-4 bg-white border-b border-gray-200">
        <div className="flex items-center text-sm text-gray-500 mb-1">
          <span
            className="cursor-pointer hover:text-[#0d9488]"
            onClick={() => setActiveModule('pipeline')}>
            
            LOS
          </span>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-gray-900 font-medium">Account Handoff</span>
        </div>
        <h1 className="text-2xl font-semibold text-[#1a2e35]">
          Account Handoff
        </h1>
        <p className="text-sm text-gray-500 mt-1 max-w-4xl">
          Approved applications are automatically transferred to CCMIS on
          approval. This module shows the status of each transferred account —
          CCMIS account number, card production order, and activation status.
          Accounts become Active in CCMIS only after the cardholder activates
          their card.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4 p-6 pb-0">
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="text-3xl font-semibold text-[#0d9488]">
            {transferredCount}
          </div>
          <div className="text-sm font-medium text-gray-900 mt-1">
            Transferred to CCMIS
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Accounts created in CCMIS
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="text-3xl font-semibold text-[#d97706]">
            {pendingActivationCount}
          </div>
          <div className="text-sm font-medium text-gray-900 mt-1">
            Pending Activation
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Card delivered — awaiting cardholder
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="text-3xl font-semibold text-[#2563eb]">
            {cardsInProductionCount}
          </div>
          <div className="text-sm font-medium text-gray-900 mt-1">
            Cards in Production
          </div>
          <div className="text-xs text-gray-500 mt-1">At NIFT bureau</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="text-3xl font-semibold text-[#ea580c]">
            {cardsInTransitCount}
          </div>
          <div className="text-sm font-medium text-gray-900 mt-1">
            Cards in Transit
          </div>
          <div className="text-xs text-gray-500 mt-1">
            With courier — not yet delivered
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden p-6 gap-6">
        {/* Left Panel - List */}
        <div className="w-1/3 flex flex-col bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-50 font-medium text-[#1a2e35]">
            Approved Accounts
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {handoffApps.length === 0 &&
            <div className="text-center text-sm text-gray-500 py-8">
                No approved applications yet.
              </div>
            }
            {handoffApps.map((app) =>
            <div
              key={app.ref}
              onClick={() => setSelectedRef(app.ref)}
              className={`p-3 rounded-md cursor-pointer border transition-colors ${selectedRef === app.ref ? 'border-[#0d9488] bg-[#f0fdfa]' : 'border-gray-200 hover:border-[#0d9488] hover:bg-gray-50'}`}>
              
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs text-gray-500">{app.ref}</span>
                  <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                    {app.channel}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-[#1a2e35]">
                    {app.name}
                  </span>
                  <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${app.activationStatus === 'Active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                  
                    {app.activationStatus || 'Awaiting Creation'}
                  </span>
                </div>
                <div className="text-sm font-mono text-[#0d9488] mb-2">
                  {app.ccmisAccountNo || 'Pending creation'}
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span
                  className={`px-2 py-0.5 rounded ${cardBadgeClass(app.cardStatus)}`}>
                  
                    {app.cardStatus || 'Not ordered'}
                  </span>
                  <span className="text-gray-500">
                    PKR {(app.sanctionedLimit || 0).toLocaleString()} |{' '}
                    {app.approvedDate}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Detail */}
        <div className="w-2/3 flex flex-col bg-white rounded-lg border border-gray-200 shadow-sm overflow-y-auto">
          {selectedApp ?
          <div className="p-6 space-y-6">
              {/* Header */}
              <div className="border-b border-gray-200 pb-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm text-gray-500">
                    {selectedApp.ref}
                  </span>
                  <h2 className="text-xl font-semibold text-[#1a2e35]">
                    {selectedApp.name}
                  </h2>
                  <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-md font-medium">
                    {selectedApp.product}
                  </span>
                  <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-md font-medium">
                    {selectedApp.channel}
                  </span>
                </div>
                <div className="text-sm text-gray-600 flex gap-4">
                  <span>
                    Approved by:{' '}
                    <span className="font-medium">
                      {selectedApp.approvedBy}
                    </span>{' '}
                    on {selectedApp.approvedDate}
                  </span>
                  <span>
                    Officer:{' '}
                    <span className="font-medium">{selectedApp.officer}</span>
                  </span>
                </div>
              </div>

              {!handedOff /* Pre-handoff: Confirm Account Creation */ ?
            <div className="border border-[#0d9488] rounded-lg p-6 bg-[#f0fdfa]">
                  <div className="flex items-center gap-2 text-[#0d9488] font-semibold mb-2">
                    <CreditCard className="w-5 h-5" />
                    Create Account in CCMIS
                  </div>
                  <p className="text-sm text-[#0f766e] mb-5">
                    This application was approved on {selectedApp.approvedDate}.
                    Confirm to automatically create the account in CCMIS, raise
                    the card production order, and begin the activation journey.
                  </p>
                  <button
                onClick={handleConfirmAccountCreation}
                disabled={creating}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#0d9488] text-white rounded-md hover:bg-[#0f766e] transition-colors font-medium text-sm shadow-sm disabled:opacity-70">
                
                    {creating ?
                <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Creating account in CCMIS...
                      </> :

                <>
                        <CheckCircle2 className="w-4 h-4" />
                        Confirm Account Creation
                      </>
                }
                  </button>
                </div> :

            <>
                  {/* Section A - Automatic Handoff Record */}
                  <div className="border border-[#0d9488] rounded-lg overflow-hidden">
                    <div className="bg-[#f0fdfa] p-4 border-b border-[#0d9488]">
                      <div className="flex items-center gap-2 text-[#0d9488] font-semibold">
                        <CheckCircle2 className="w-5 h-5" />
                        Automatically Transferred to CCMIS
                      </div>
                      <div className="text-sm text-[#0f766e] mt-1">
                        Triggered by approval event on{' '}
                        {selectedApp.approvedDate}
                      </div>
                    </div>
                    <div className="p-4 grid grid-cols-3 gap-6 text-sm">
                      <div>
                        <div className="text-gray-500 mb-2 font-medium">
                          Transfer Details
                        </div>
                        <div className="space-y-1">
                          <div>
                            <span className="text-gray-500">Handoff Date:</span>{' '}
                            {selectedApp.handoffDate}
                          </div>
                          <div>
                            <span className="text-gray-500">Handoff By:</span>{' '}
                            {selectedApp.handoffBy}
                          </div>
                          <div>
                            <span className="text-gray-500">Method:</span>{' '}
                            System Auto — API event
                          </div>
                          <div>
                            <span className="text-gray-500">Trigger:</span>{' '}
                            Approval by {selectedApp.approvedBy}
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-500 mb-2 font-medium">
                          CCMIS Account
                        </div>
                        <div className="space-y-1">
                          <div className="text-lg font-mono text-[#0d9488] mb-1">
                            {selectedApp.ccmisAccountNo}
                          </div>
                          <div>
                            <span
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${selectedApp.activationStatus === 'Active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                          
                              {selectedApp.activationStatus}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500">Credit Limit:</span>{' '}
                            PKR{' '}
                            {(
                        selectedApp.sanctionedLimit || 0).
                        toLocaleString()}
                          </div>
                          <div>
                            <span className="text-gray-500">Markup Rate:</span>{' '}
                            {selectedApp.markupRate}
                          </div>
                          <div>
                            <span className="text-gray-500">Home Branch:</span>{' '}
                            {selectedApp.branch}
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-500 mb-2 font-medium">
                          Card Production
                        </div>
                        <div className="space-y-1">
                          <div className="font-mono text-[#0d9488]">
                            {selectedApp.cardProductionRef}
                          </div>
                          <div>
                            <span className="text-gray-500">Bureau:</span>{' '}
                            {selectedApp.branch.includes('Karachi') ||
                        selectedApp.branch.includes('Islamabad') ?
                        'NIFT Karachi' :
                        'NIFT Lahore'}
                          </div>
                          <div>
                            <span className="text-gray-500">Card Type:</span>{' '}
                            EMV Chip + Contactless
                          </div>
                          <div>
                            <span
                          className={`text-xs px-2 py-0.5 rounded ${cardBadgeClass(selectedApp.cardStatus)}`}>
                          
                              {selectedApp.cardStatus}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500">
                              Est. Delivery:
                            </span>{' '}
                            5-7 business days
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section B - Handoff Data Payload */}
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <button
                  onClick={() => setIsDataExpanded(!isDataExpanded)}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors">
                  
                      <span className="font-medium text-[#1a2e35]">
                        Data Transmitted to CCMIS
                      </span>
                      {isDataExpanded ?
                  <ChevronUp className="w-5 h-5 text-gray-500" /> :

                  <ChevronDown className="w-5 h-5 text-gray-500" />
                  }
                    </button>
                    {isDataExpanded &&
                <div className="p-4 border-t border-gray-200 grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
                        {[
                  {
                    label: 'Full Name',
                    value: selectedApp.name,
                    dest: 'Account & Lifecycle'
                  },
                  {
                    label: 'CNIC',
                    value: selectedApp.cnic,
                    dest: 'Account & Lifecycle'
                  },
                  {
                    label: 'Mobile',
                    value: (selectedApp as any).mobile || '—',
                    dest: 'Account & Lifecycle'
                  },
                  {
                    label: 'Product',
                    value: selectedApp.product,
                    dest: 'Account & Lifecycle'
                  },
                  {
                    label: 'Sanctioned Limit',
                    value: `PKR ${(selectedApp.sanctionedLimit || 0).toLocaleString()}`,
                    dest: 'Billing Engine'
                  },
                  {
                    label: 'Markup Rate',
                    value: selectedApp.markupRate,
                    dest: 'Billing Engine'
                  },
                  {
                    label: 'Annual Fee',
                    value: selectedApp.annualFee,
                    dest: 'Billing Engine'
                  },
                  {
                    label: 'Min Payment',
                    value: selectedApp.minPayment,
                    dest: 'Billing Engine'
                  },
                  {
                    label: 'Conditions',
                    value:
                    selectedApp.conditions.length > 0 ?
                    `${selectedApp.conditions.length} applied` :
                    'None',
                    dest: 'Account & Lifecycle'
                  },
                  {
                    label: 'Employment',
                    value: selectedApp.employment,
                    dest: 'Account & Lifecycle'
                  },
                  {
                    label: 'Employer',
                    value: selectedApp.employer,
                    dest: 'Account & Lifecycle'
                  },
                  {
                    label: 'Verified Income',
                    value: `PKR ${selectedApp.incomeAmount.toLocaleString()}`,
                    dest: 'Account & Lifecycle'
                  },
                  {
                    label: 'Home Branch',
                    value: selectedApp.branch,
                    dest: 'Card Production & PIN'
                  },
                  {
                    label: 'Acquisition Officer',
                    value: selectedApp.officer,
                    dest: 'Account & Lifecycle'
                  },
                  {
                    label: 'Approval Authority',
                    value: selectedApp.approvedBy,
                    dest: 'Account & Lifecycle'
                  },
                  {
                    label: 'Approval Date',
                    value: selectedApp.approvedDate,
                    dest: 'Account & Lifecycle'
                  },
                  {
                    label: 'LOS Reference',
                    value: selectedApp.ref,
                    dest: 'Account & Lifecycle'
                  },
                  {
                    label: 'Handoff Timestamp',
                    value: selectedApp.handoffDate,
                    dest: 'Account & Lifecycle'
                  }].
                  map((field, idx) =>
                  <div
                    key={idx}
                    className="flex items-center justify-between border-b border-gray-100 pb-1">
                    
                            <span className="text-gray-500 w-1/3">
                              {field.label}
                            </span>
                            <span className="text-gray-900 font-medium w-1/3">
                              {field.value}
                            </span>
                            <span className="text-gray-400 text-xs w-1/3 text-right">
                              → {field.dest}
                            </span>
                          </div>
                  )}
                      </div>
                }
                  </div>

                  {/* Section C - Activation Status */}
                  {selectedApp.activationStatus === 'Pending Activation' ?
              <div className="border border-amber-200 bg-amber-50 rounded-lg p-5">
                      <h3 className="text-lg font-medium text-amber-900 mb-2">
                        Awaiting Cardholder Activation
                      </h3>
                      <p className="text-sm text-amber-800 mb-6">
                        The account exists in CCMIS but is not yet Active. The
                        card is{' '}
                        <span className="font-semibold">
                          {selectedApp.cardStatus}
                        </span>
                        . The account enters the Card LMS and the first billing
                        cycle begins only after the cardholder activates their
                        card via IVR, mobile app, or branch.
                      </p>

                      {/* Stepper */}
                      <div className="flex items-center justify-between mb-8 relative">
                        <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-amber-200 -z-10 transform -translate-y-1/2"></div>

                        <div className="flex flex-col items-center bg-amber-50 px-2">
                          <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center mb-2">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-medium text-amber-900 text-center w-24">
                            Account Created in CCMIS
                          </span>
                        </div>

                        <div className="flex flex-col items-center bg-amber-50 px-2">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center mb-2 bg-amber-500 text-white">
                            {['Ordered', 'In Production'].includes(
                        selectedApp.cardStatus || ''
                      ) ?
                      <Clock className="w-5 h-5" /> :

                      <CheckCircle2 className="w-5 h-5" />
                      }
                          </div>
                          <span className="text-xs font-medium text-amber-900 text-center w-24">
                            Card in Production / In Transit
                          </span>
                        </div>

                        <div className="flex flex-col items-center bg-amber-50 px-2">
                          <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${['Delivered', 'Activated', 'In Transit'].includes(selectedApp.cardStatus || '') ? 'bg-amber-500 text-white' : 'bg-amber-200 text-amber-600'}`}>
                      
                            {['Delivered', 'Activated'].includes(
                        selectedApp.cardStatus || ''
                      ) ?
                      <CheckCircle2 className="w-5 h-5" /> :
                      selectedApp.cardStatus === 'In Transit' ?
                      <Clock className="w-5 h-5" /> :

                      <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                      }
                          </div>
                          <span
                      className={`text-xs font-medium text-center w-24 ${['In Transit', 'Delivered', 'Activated'].includes(selectedApp.cardStatus || '') ? 'text-amber-900' : 'text-amber-600'}`}>
                      
                            Card Delivered to Cardholder
                          </span>
                        </div>

                        <div className="flex flex-col items-center bg-amber-50 px-2">
                          <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${['Delivered', 'Activated'].includes(selectedApp.cardStatus || '') ? 'bg-amber-500 text-white' : 'bg-amber-200 text-amber-600'}`}>
                      
                            {selectedApp.cardStatus === 'Activated' ?
                      <CheckCircle2 className="w-5 h-5" /> :
                      selectedApp.cardStatus === 'Delivered' ?
                      <Clock className="w-5 h-5" /> :

                      <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                      }
                          </div>
                          <span
                      className={`text-xs font-medium text-center w-24 ${['Delivered', 'Activated'].includes(selectedApp.cardStatus || '') ? 'text-amber-900' : 'text-amber-600'}`}>
                      
                            Cardholder Activates Card
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex justify-center">
                        {['Ordered', 'In Production'].includes(
                    selectedApp.cardStatus || ''
                  ) &&
                  <button
                    onClick={() =>
                    handleUpdateCardStatus(
                      'In Transit',
                      'Card status updated — In Transit'
                    )
                    }
                    className="flex items-center gap-2 px-4 py-2 border border-amber-500 text-amber-700 rounded-md hover:bg-amber-100 transition-colors font-medium text-sm">
                    
                            <Truck className="w-4 h-4" />
                            Mark as Dispatched
                          </button>
                  }
                        {selectedApp.cardStatus === 'In Transit' &&
                  <button
                    onClick={() =>
                    handleUpdateCardStatus(
                      'Delivered',
                      'Delivery confirmed — awaiting cardholder activation'
                    )
                    }
                    className="flex items-center gap-2 px-4 py-2 border border-[#0d9488] text-[#0d9488] rounded-md hover:bg-teal-50 transition-colors font-medium text-sm">
                    
                            <Package className="w-4 h-4" />
                            Confirm Delivery
                          </button>
                  }
                        {selectedApp.cardStatus === 'Delivered' &&
                  <button
                    onClick={() => setShowActivationModal(true)}
                    className="flex items-center gap-2 px-6 py-2 bg-[#0d9488] text-white rounded-md hover:bg-[#0f766e] transition-colors font-medium text-sm shadow-sm">
                    
                            <CreditCard className="w-4 h-4" />
                            Record Card Activation
                          </button>
                  }
                      </div>
                    </div> :

              <div className="border border-green-200 bg-green-50 rounded-lg p-5">
                      <div className="flex items-center gap-2 text-green-800 font-semibold mb-3">
                        <CheckCircle2 className="w-5 h-5" />
                        Card Activated — Account Now Active
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm text-green-900">
                        <div>
                          <span className="text-green-700">CCMIS Account:</span>{' '}
                          <span className="font-mono">
                            {selectedApp.ccmisAccountNo}
                          </span>
                        </div>
                        <div>
                          <span className="text-green-700">Activated:</span>{' '}
                          {(selectedApp as any).activationDate} via{' '}
                          {(selectedApp as any).activationChannel}
                        </div>
                        <div>
                          <span className="text-green-700">
                            First Billing Cycle:
                          </span>{' '}
                          {(selectedApp as any).firstBillingDate}
                        </div>
                        <div>
                          <span className="text-green-700">Card LMS:</span>{' '}
                          Initialised ✓
                        </div>
                      </div>
                    </div>
              }

                  {/* Section D - LOS Record */}
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">
                        LOS Application Closed
                      </h4>
                      <div className="text-sm text-gray-500 flex items-center gap-3 mb-2">
                        <span>LOS Ref: {selectedApp.ref}</span>
                        <span>|</span>
                        <span>Closed: {selectedApp.handoffDate}</span>
                      </div>
                      <div className="text-sm text-gray-700 mb-2">
                        Status: Account Created → {selectedApp.activationStatus}
                      </div>
                      <p className="text-xs text-gray-500 italic">
                        All further account management occurs in CCMIS and Card
                        LMS. This LOS record is read-only.
                      </p>
                    </div>
                    <button
                  onClick={() =>
                  showToast(
                    `Navigate to CCMIS › Account & Lifecycle › Account ${selectedApp.ccmisAccountNo} to view the live account.`
                  )
                  }
                  className="flex items-center gap-2 px-4 py-2 border border-[#0d9488] text-[#0d9488] rounded-md hover:bg-teal-50 transition-colors font-medium text-sm whitespace-nowrap">
                  
                      <ExternalLink className="w-4 h-4" />
                      View in CCMIS
                    </button>
                  </div>
                </>
            }
            </div> :

          <div className="flex-1 flex items-center justify-center text-gray-500">
              Select an application to view handoff details
            </div>
          }
        </div>
      </div>

      {/* Activation Modal */}
      {showActivationModal && selectedApp &&
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[500px] overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-[#1a2e35]">
                Record Card Activation — {selectedApp.name}
              </h3>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CCMIS Account
                </label>
                <input
                type="text"
                readOnly
                value={selectedApp.ccmisAccountNo || ''}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500 font-mono text-sm" />
              
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Activation Channel
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                {
                  id: 'IVR',
                  label: 'IVR',
                  desc: 'cardholder called activation line',
                  icon: Phone
                },
                {
                  id: 'Mobile App',
                  label: 'Mobile App',
                  desc: 'activated digitally',
                  icon: Smartphone
                },
                {
                  id: 'Branch',
                  label: 'Branch',
                  desc: 'cardholder present',
                  icon: Building2
                },
                {
                  id: 'Internet Banking',
                  label: 'Internet Banking',
                  desc: 'activated via web',
                  icon: Globe
                }].
                map((channel) =>
                <label
                  key={channel.id}
                  className={`flex flex-col p-3 border rounded-lg cursor-pointer transition-colors ${activationChannel === channel.id ? 'border-[#0d9488] bg-teal-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  
                      <div className="flex items-center gap-2 mb-1">
                        <input
                      type="radio"
                      name="activationChannel"
                      value={channel.id}
                      checked={activationChannel === channel.id}
                      onChange={(e) => setActivationChannel(e.target.value)}
                      className="text-[#0d9488] focus:ring-[#0d9488]" />
                    
                        <channel.icon
                      className={`w-4 h-4 ${activationChannel === channel.id ? 'text-[#0d9488]' : 'text-gray-500'}`} />
                    
                        <span className="font-medium text-sm text-gray-900">
                          {channel.label}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 ml-6">
                        {channel.desc}
                      </span>
                    </label>
                )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Activation Reference
                </label>
                <input
                type="text"
                value={activationRef}
                onChange={(e) => setActivationRef(e.target.value)}
                placeholder="IVR call ref / session ID"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#0d9488] focus:border-[#0d9488] text-sm" />
              
              </div>

              <div className="bg-teal-50 border border-teal-200 rounded-md p-3 text-sm text-teal-800">
                <span className="font-medium">On confirmation:</span> account
                status in CCMIS will update to Active. Card LMS record will be
                initialised. First billing cycle begins in 30 days.
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-3">
              <button
              onClick={() => setShowActivationModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
              
                Cancel
              </button>
              <button
              onClick={handleConfirmActivation}
              className="px-4 py-2 text-sm font-medium text-white bg-[#0d9488] hover:bg-[#0f766e] rounded-md transition-colors">
              
                Confirm Activation
              </button>
            </div>
          </div>
        </div>
      }

      {/* Toast */}
      {toastMessage &&
      <div className="fixed bottom-6 right-6 bg-gray-900 text-white px-4 py-3 rounded-md shadow-lg flex items-center gap-3 z-50 max-w-md">
          <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
          <span className="text-sm">{toastMessage}</span>
        </div>
      }
    </div>);

}