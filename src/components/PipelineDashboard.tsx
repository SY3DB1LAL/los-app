import React, { useState, Component } from 'react';
import { Wifi } from 'lucide-react';
import { useLosData } from '../LosDataContext';
export const APPLICATION_STATUSES = {
  DOCS_PENDING: 'Docs Pending',
  ECIB_PENDING: 'eCIB Pending',
  UNDERWRITING: 'Underwriting',
  APPROVAL_PENDING: 'Approval Pending',
  APPROVED: 'Approved',
  STP_APPROVED: '⚡ STP Approved',
  DECLINED: 'Declined',
  PENDING_ACTIVATION: 'Pending Activation',
  ACCOUNT_CREATED: 'Account Created'
};
const FEED_ITEMS = [
{
  id: 'DIG-001',
  channel: 'Mobile App',
  name: 'Kamran Raza',
  cnic: '42201-****776-3',
  product: 'Visa Gold',
  limitRequested: 'PKR 500,000',
  existingCustomer: true,
  accountNo: 'CC-2024-00847',
  arrivedAt: '4 minutes ago',
  income: 'PKR 120,000/month',
  status: 'Awaiting Assignment'
},
{
  id: 'DIG-002',
  channel: 'Internet Banking',
  name: 'Fareeha Noman',
  cnic: '35202-****554-1',
  product: 'MC Gold',
  limitRequested: 'PKR 300,000',
  existingCustomer: true,
  accountNo: 'CC-2023-04412',
  arrivedAt: '11 minutes ago',
  income: 'PKR 85,000/month',
  status: 'Awaiting Assignment'
},
{
  id: 'DIG-003',
  channel: 'Mobile App',
  name: 'Shahzad Iqbal',
  cnic: '31303-****332-9',
  product: 'Visa Classic',
  limitRequested: 'PKR 100,000',
  existingCustomer: false,
  accountNo: null,
  arrivedAt: '23 minutes ago',
  income: 'PKR 55,000/month',
  status: 'Awaiting Assignment'
}];

export function PipelineDashboard({
  setActiveModule


}: {setActiveModule: (m: string) => void;}) {
  const { applications, addApplication } = useLosData();
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [feedItems, setFeedItems] = useState(FEED_ITEMS);
  const [acceptedCount, setAcceptedCount] = useState(0);
  const [newlyAdded, setNewlyAdded] = useState<Set<string>>(new Set());
  // KPI derivations from shared context
  const kpiTotal = applications.length;
  const kpiInProgress = applications.filter(
    (a) =>
    ![
    'Approved',
    '⚡ STP Approved',
    'Declined',
    'Pending Activation',
    'Account Created'].
    includes(a.status)
  ).length;
  const kpiApproved = applications.filter(
    (a) => a.approvalStatus === 'Approved'
  ).length;
  const kpiDeclined = applications.filter((a) => a.status === 'Declined').length;
  const kpiPendingEcib = applications.filter(
    (a) => a.status === 'eCIB Pending'
  ).length;
  const acceptApplication = (item: any) => {
    const newRef = 'LOS-2026-0' + (285 + acceptedCount);
    const newApp = {
      ref: newRef,
      date: 'Just now',
      name: item.name,
      cnic: item.cnic.replace(/\*/g, '0'),
      product: item.product,
      channel: item.channel,
      limit: item.limitRequested,
      limitAmount:
      Number(String(item.limitRequested).replace(/[^0-9]/g, '')) || 0,
      status: 'Docs Pending',
      branch: '—',
      officer: 'Soban.Najam1',
      appliedDate: '29 Jun 2026',
      income: item.income,
      incomeAmount: Number(String(item.income).replace(/[^0-9]/g, '')) || 0,
      employer: '—',
      employment: 'Digital submission',
      docsReceived: 0,
      docsPending: 8,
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
    };
    addApplication(newApp);
    setFeedItems((prev) => prev.filter((f) => f.id !== item.id));
    setAcceptedCount((prev) => prev + 1);
    setNewlyAdded((prev) => {
      const next = new Set(prev);
      next.add(newRef);
      return next;
    });
    setTimeout(() => {
      setNewlyAdded((prev) => {
        const next = new Set(prev);
        next.delete(newRef);
        return next;
      });
    }, 2000);
  };
  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-10">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1a2e35]">
          Pipeline Dashboard
        </h1>
        <p className="text-[#8faaa5] mt-1">
          Credit card application pipeline — origination to account creation
        </p>
      </div>

      {/* KPI Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <KpiTile
          title="Total Applications (MTD)"
          value={kpiTotal.toString()}
          sub="Across all channels"
          color="teal" />
        
        <KpiTile
          title="In Progress"
          value={kpiInProgress.toString()}
          sub="Awaiting documents / underwriting / approval"
          color="amber" />
        
        <KpiTile
          title="Approved (MTD)"
          value={kpiApproved.toString()}
          sub="Cleared for sanction"
          color="green" />
        
        <KpiTile
          title="Declined (MTD)"
          value={kpiDeclined.toString()}
          sub="Did not meet credit policy"
          color="red" />
        
        <KpiTile
          title="Pending eCIB"
          value={kpiPendingEcib.toString()}
          sub="Bureau pull not yet completed"
          color="orange" />
        
        <KpiTile
          title="Avg Processing TAT"
          value="4.2 days"
          sub="Application to decision"
          color="blue" />
        
      </div>

      {/* Pipeline Funnel */}
      <div
        className="p-5 shadow-sm"
        style={{
          background: '#ffffff',
          border: '1px solid rgba(0,201,150,0.13)',
          borderRadius: '8px'
        }}>
        
        <h2 className="text-lg font-semibold text-[#1a2e35] mb-4">
          Application Funnel — June 2026
        </h2>
        <div className="space-y-4">
          <FunnelStage
            stage="Stage 1 — Applications Received"
            count={284}
            percent={100}
            width={100}
            dropoff="-15.1% (documents incomplete/pending)" />
          
          <FunnelStage
            stage="Stage 2 — Documents Complete"
            count={241}
            percent={84.9}
            width={84.9}
            dropoff="-14.8% (eCIB adverse / consent pending)" />
          
          <FunnelStage
            stage="Stage 3 — eCIB Cleared"
            count={198}
            percent={69.7}
            width={69.7}
            dropoff="-14.5% (additional info requested)" />
          
          <FunnelStage
            stage="Stage 4 — Underwriting Complete"
            count={168}
            percent={59.2}
            width={59.2}
            dropoff="-7.0% (pending decision)" />
          

          {/* Split Stage 5 */}
          <div className="flex items-center">
            <div className="w-48 flex-shrink-0 text-sm font-medium text-[#1a2e35]">
              Stage 5 — Decision Made
            </div>
            <div className="flex-1 flex items-center h-8 bg-gray-100 rounded overflow-hidden relative">
              <div
                className="h-full bg-green-500 flex items-center px-3 text-xs text-white font-medium"
                style={{
                  width: '52.1%'
                }}>
                
                148 approved
              </div>
              <div
                className="h-full bg-red-500 flex items-center px-3 text-xs text-white font-medium"
                style={{
                  width: '19%'
                }}>
                
                54 declined
              </div>
              <span className="absolute right-3 text-xs font-medium text-gray-500">
                71.1% of 284
              </span>
            </div>
            <div className="w-64 flex-shrink-0 text-right text-xs text-[#8faaa5]"></div>
          </div>
        </div>
      </div>

      {/* Two-Panel Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Panel - Channels */}
        <div
          className="flex-1 p-5 shadow-sm"
          style={{
            background: '#ffffff',
            border: '1px solid rgba(0,201,150,0.13)',
            borderRadius: '8px'
          }}>
          
          <h2 className="text-lg font-semibold text-[#1a2e35] mb-6">
            Applications by Channel — MTD
          </h2>
          <div className="space-y-5">
            <BarChartRow
              label="Branch Walk-in"
              value={98}
              max={112}
              color="bg-[#00c996]" />
            
            <BarChartRow
              label="Direct Sales Agent"
              value={112}
              max={112}
              color="bg-[#dd6b20]" />
            
            <BarChartRow
              label="Digital / Online"
              value={62}
              max={112}
              color="bg-blue-500" />
            
            <BarChartRow
              label="Balance Transfer / Upgrade"
              value={12}
              max={112}
              color="bg-purple-500" />
            
          </div>
        </div>

        {/* Right Panel - Products */}
        <div
          className="flex-1 p-5 shadow-sm"
          style={{
            background: '#ffffff',
            border: '1px solid rgba(0,201,150,0.13)',
            borderRadius: '8px'
          }}>
          
          <h2 className="text-lg font-semibold text-[#1a2e35] mb-6">
            Applications by Product — MTD
          </h2>
          <div className="space-y-4">
            <ProductRow
              label="Visa Classic"
              count={88}
              percent={31}
              color="bg-[#00c996]" />
            
            <ProductRow
              label="Visa Gold"
              count={76}
              percent={27}
              color="bg-[#20d1a4]" />
            
            <ProductRow
              label="MC Gold"
              count={54}
              percent={19}
              color="bg-[#40d9b1]" />
            
            <ProductRow
              label="Visa Platinum"
              count={38}
              percent={13}
              color="bg-[#dd6b20]" />
            
            <ProductRow
              label="MC Platinum / World"
              count={28}
              percent={10}
              color="bg-[#e38545]" />
            
          </div>
        </div>
      </div>

      {/* Digital Incoming Feed Panel */}
      <div
        className="p-5 shadow-sm"
        style={{
          background: '#ffffff',
          border: '1px solid rgba(0,201,150,0.13)',
          borderRadius: '8px',
          borderLeft: '3px solid #0891b2'
        }}>
        
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center">
            <h2 className="text-[13px] font-semibold text-[#1a2e35]">
              Digital Incoming Feed
            </h2>
            <span className="text-[10px] text-[#8faaa5] ml-3">
              Live — applications submitted via Mobile App & Internet Banking
            </span>
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#00c996',
                animation: 'pulse 1.5s infinite',
                marginLeft: '8px'
              }} />
            
          </div>
          <div
            className="flex items-center"
            style={{
              fontSize: '9px',
              padding: '3px 10px',
              borderRadius: '12px',
              background: 'rgba(8,145,178,0.1)',
              border: '1px solid rgba(8,145,178,0.25)',
              color: '#0891b2'
            }}>
            
            <Wifi size={10} className="mr-1.5" />
            API Gateway: Connected
          </div>
        </div>

        <div className="mb-4 p-3 rounded border border-teal-200 bg-teal-50 text-xs text-teal-800">
          <strong>ℹ Straight-Through Processing (STP):</strong> Digital
          applications with eCIB score ≥ 650, DBR ≤ 40%, and no adverse flags
          are processed automatically in under 5 minutes — no officer action
          required. Only applications requiring human review appear here.
        </div>

        <div className="space-y-2">
          {feedItems.length === 0 ?
          <div className="text-sm text-[#8faaa5] py-4 text-center">
              No new applications in the feed.
            </div> :

          feedItems.map((item) =>
          <div
            key={item.id}
            className="flex items-center justify-between"
            style={{
              background: '#fafcff',
              borderLeft: '2px solid rgba(8,145,178,0.3)',
              borderRadius: '6px',
              padding: '12px 14px',
              marginBottom: '8px'
            }}>
            
                {/* LEFT SECTION (60%) */}
                <div className="flex-1 pr-4">
                  {/* Row 1 */}
                  <div className="flex items-center mb-1.5">
                    <span
                  style={{
                    fontSize: '9px',
                    padding: '2px 8px',
                    borderRadius: '10px',
                    background:
                    item.channel === 'Mobile App' ?
                    'rgba(8,145,178,0.1)' :
                    'rgba(124,58,237,0.08)',
                    color:
                    item.channel === 'Mobile App' ? '#0891b2' : '#7c3aed',
                    border:
                    item.channel === 'Mobile App' ?
                    '1px solid rgba(8,145,178,0.2)' :
                    '1px solid rgba(124,58,237,0.2)'
                  }}>
                  
                      {item.channel === 'Mobile App' ? '📱 ' : '💻 '}
                      {item.channel}
                    </span>
                    {item.status === 'Awaiting Assignment' &&
                <div
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#dd6b20',
                    animation: 'pulse 1.5s infinite',
                    marginLeft: '6px'
                  }} />

                }
                    <span
                  style={{
                    fontSize: '9px',
                    color: '#8faaa5',
                    marginLeft: 'auto'
                  }}>
                  
                      {item.arrivedAt}
                    </span>
                  </div>

                  {/* Row 2 */}
                  <div className="flex items-center mb-1">
                    <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#1a2e35'
                  }}>
                  
                      {item.name}
                    </span>
                    {item.existingCustomer ?
                <span
                  style={{
                    fontSize: '8px',
                    background: 'rgba(0,201,150,0.1)',
                    color: '#00a57a',
                    border: '1px solid rgba(0,201,150,0.2)',
                    padding: '1px 6px',
                    borderRadius: '8px',
                    marginLeft: '6px'
                  }}>
                  
                        Existing Customer
                      </span> :

                <span
                  style={{
                    fontSize: '8px',
                    background: 'rgba(221,107,32,0.1)',
                    color: '#dd6b20',
                    border: '1px solid rgba(221,107,32,0.2)',
                    padding: '1px 6px',
                    borderRadius: '8px',
                    marginLeft: '6px'
                  }}>
                  
                        New to Bank
                      </span>
                }
                  </div>

                  {/* Row 3 */}
                  <div className="flex items-center text-[10px] mb-1">
                    <span
                  style={{
                    color: '#8faaa5'
                  }}>
                  
                      {item.cnic}
                    </span>
                    <span className="mx-1.5 text-gray-300">•</span>
                    <span
                  style={{
                    color: '#1a2e35',
                    fontWeight: 500
                  }}>
                  
                      {item.product}
                    </span>
                    <span className="mx-1.5 text-gray-300">•</span>
                    <span
                  style={{
                    color: '#1a2e35'
                  }}>
                  
                      {item.limitRequested}
                    </span>
                    <span className="mx-1.5 text-gray-300">•</span>
                    <span
                  style={{
                    color: '#8faaa5'
                  }}>
                  
                      {item.income}
                    </span>
                  </div>

                  {/* Row 4 */}
                  <div
                style={{
                  fontSize: '9px'
                }}>
                
                    {item.existingCustomer ?
                <span
                  style={{
                    color: '#00a57a'
                  }}>
                  
                        Account on file: {item.accountNo} | Profile pre-verified
                        ✓
                      </span> :

                <span
                  style={{
                    color: '#dd6b20'
                  }}>
                  
                        ⚠ New customer — full document set required
                      </span>
                }
                  </div>
                </div>

                {/* RIGHT SECTION (40%) */}
                <div className="flex items-center gap-3 ml-4">
                  <button
                style={{
                  fontSize: '11px',
                  color: '#0891b2',
                  border: '1px solid rgba(8,145,178,0.3)',
                  borderRadius: '6px',
                  padding: '6px 14px'
                }}
                className="hover:bg-cyan-50 transition-colors">
                
                    View Details
                  </button>
                  <button
                onClick={() => acceptApplication(item)}
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  background: '#00c996',
                  color: '#ffffff',
                  padding: '6px 14px',
                  borderRadius: '6px'
                }}
                className="hover:bg-[#00b386] transition-colors">
                
                    Accept into Pipeline
                  </button>
                  <button
                onClick={() =>
                setFeedItems((prev) =>
                prev.filter((f) => f.id !== item.id)
                )
                }
                style={{
                  fontSize: '10px',
                  color: '#e53e3e',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}
                className="hover:underline">
                
                    Reject
                  </button>
                </div>
              </div>
          )
          }
        </div>
      </div>

      {/* Main Content & Sidebar Layout */}
      <div className="flex flex-col xl:flex-row gap-6">
        {/* Recent Applications Table */}
        <div
          className="flex-1 shadow-sm overflow-hidden"
          style={{
            background: '#ffffff',
            border: '1px solid rgba(0,201,150,0.13)',
            borderRadius: '8px'
          }}>
          
          <div className="p-5 border-b border-[rgba(0,201,150,0.13)] flex justify-between items-center">
            <h2 className="text-lg font-semibold text-[#1a2e35]">
              Recent Applications — Last 10
            </h2>
            <button
              onClick={() => setActiveModule('new-app')}
              className="px-3 py-1.5 bg-[#00c996] text-white text-sm font-medium rounded hover:bg-[#00b386] transition-colors">
              
              + New Application
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-[#8faaa5] uppercase bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 font-medium">App Ref</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Applicant</th>
                  <th className="px-4 py-3 font-medium">CNIC</th>
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Channel</th>
                  <th className="px-4 py-3 font-medium">Limit Req</th>
                  <th
                    className="px-4 py-3 font-medium"
                    style={{
                      whiteSpace: 'nowrap'
                    }}>
                    
                    Status
                  </th>
                  <th className="px-4 py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {applications.map((app) =>
                <TableRow
                  key={app.ref}
                  refId={app.ref}
                  date={app.date}
                  name={app.name}
                  cnic={app.cnic}
                  product={app.product}
                  channel={app.channel}
                  limit={app.limit}
                  status={app.status}
                  isNew={newlyAdded.has(app.ref)}
                  onView={() => setSelectedApp(app)} />

                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stage Alerts Panel */}
        <div
          className="w-full xl:w-80 flex-shrink-0 shadow-sm p-5 self-start"
          style={{
            background: '#ffffff',
            border: '1px solid rgba(0,201,150,0.13)',
            borderRadius: '8px'
          }}>
          
          <h2 className="text-lg font-semibold text-[#1a2e35] mb-4">
            Attention Required
          </h2>
          <div className="space-y-3">
            <AlertItem
              icon="🔴"
              count={3}
              text="applications — eCIB reports older than 90 days — fresh bureau pull required before decision" />
            
            <AlertItem
              icon="🟠"
              count={5}
              text="applications — documents overdue (>10 days pending)" />
            
            <AlertItem
              icon="🟡"
              count={8}
              text="applications — underwriting TAT breached (>3 days)" />
            
            <AlertItem
              icon="🔵"
              count={2}
              text="applications — approval decision overdue (SLA breach)" />
            
            <AlertItem
              icon="🔵"
              count={2}
              text="accounts — card production order pending bureau acknowledgement" />
            
          </div>
        </div>
      </div>

      {/* Application Detail Modal */}
      {selectedApp &&
      <div
        className="fixed inset-0 flex items-center justify-center"
        style={{
          background: 'rgba(0,0,0,0.45)',
          zIndex: 9999
        }}
        onClick={() => setSelectedApp(null)}>
        
          <div
          className="overflow-y-auto"
          style={{
            background: '#ffffff',
            borderRadius: '10px',
            width: '560px',
            maxHeight: '80vh',
            padding: '28px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.18)'
          }}
          onClick={(e) => e.stopPropagation()}>
          
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <div
                style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  color: '#1a2e35'
                }}>
                
                  {selectedApp.ref}
                </div>
                <span
                className={`inline-block mt-2 px-2 py-1 rounded text-xs font-medium border ${getBadgeColor(selectedApp.status)}`}>
                
                  {selectedApp.status}
                </span>
              </div>
              <button
              onClick={() => setSelectedApp(null)}
              className="text-gray-400 hover:text-gray-600 text-xl font-bold">
              
                ×
              </button>
            </div>

            {selectedApp.stpProcessed &&
          <div className="mb-6 p-4 rounded border border-teal-200 bg-teal-50 text-sm text-teal-800">
                <div className="font-bold mb-1">
                  ⚡ Straight-Through Processed
                </div>
                <div>
                  This application was automatically approved by the STP engine
                  in {selectedApp.stpTimestamp}. No manual underwriting was
                  required. All checks (NADRA, eCIB, DBR, sanctions) passed
                  automated thresholds.
                </div>
              </div>
          }

            {/* Section 1 - Applicant Details */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-[#8faaa5] uppercase mb-3">
                Applicant Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <DetailField label="Name" value={selectedApp.name} />
                <DetailField label="CNIC" value={selectedApp.cnic} />
                <DetailField label="Product" value={selectedApp.product} />
                <DetailField label="Channel" value={selectedApp.channel} />
                <DetailField label="Branch" value={selectedApp.branch} />
                <DetailField
                label="Applied Date"
                value={selectedApp.appliedDate} />
              
                <DetailField
                label="Assigned Officer"
                value={selectedApp.officer}
                span2 />
              
              </div>
            </div>

            {/* Section 2 - Financial Profile */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-[#8faaa5] uppercase mb-3">
                Financial Profile
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <DetailField
                label="Requested Limit"
                value={selectedApp.limit} />
              
                <DetailField
                label="Monthly Income"
                value={selectedApp.income} />
              
                <DetailField label="Employer" value={selectedApp.employer} />
                <DetailField
                label="Employment Type"
                value={selectedApp.employment} />
              
              </div>
            </div>

            {/* Section 3 - Processing Status */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-[#8faaa5] uppercase mb-3">
                Processing Status
              </h3>
              <div className="space-y-3">
                <div>
                  <div
                  style={{
                    fontSize: '10px',
                    color: '#8faaa5'
                  }}>
                  
                    Documents
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div
                    style={{
                      fontSize: '12px',
                      color: '#1a2e35',
                      fontWeight: 500
                    }}>
                    
                      {selectedApp.docsReceived} of{' '}
                      {selectedApp.docsReceived + selectedApp.docsPending}{' '}
                      received
                    </div>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                      className={`h-full ${selectedApp.docsPending === 0 ? 'bg-green-500' : 'bg-amber-500'}`}
                      style={{
                        width: `${selectedApp.docsReceived / (selectedApp.docsReceived + selectedApp.docsPending) * 100}%`
                      }}>
                    </div>
                    </div>
                  </div>
                </div>
                <DetailField
                label="eCIB Status"
                value={selectedApp.ecib}
                valueColor={
                selectedApp.ecib === 'Clear' ?
                '#16a34a' :
                selectedApp.ecib.includes('Adverse') ?
                '#dc2626' :
                '#f97316'
                } />
              
                <DetailField
                label="Credit Score"
                value={
                selectedApp.score ?
                selectedApp.score.toString() :
                'Not yet scored'
                }
                valueColor={selectedApp.score ? '#1a2e35' : '#8faaa5'} />
              
                {selectedApp.declineReason &&
              <div
                className="p-3 rounded"
                style={{
                  background: 'rgba(220,38,38,0.1)',
                  border: '1px solid rgba(220,38,38,0.2)'
                }}>
                
                    <div
                  style={{
                    fontSize: '10px',
                    color: '#dc2626',
                    fontWeight: 600
                  }}>
                  
                      Decline Reason
                    </div>
                    <div
                  style={{
                    fontSize: '12px',
                    color: '#dc2626',
                    marginTop: '4px'
                  }}>
                  
                      {selectedApp.declineReason}
                    </div>
                  </div>
              }
              </div>
            </div>

            {/* Section 4 - Timeline */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-[#8faaa5] uppercase mb-3">
                Timeline
              </h3>
              <div className="space-y-2">
                {getTimeline(selectedApp.status, selectedApp.appliedDate).map(
                (item, idx) =>
                <TimelineItem
                  key={idx}
                  icon={item.icon}
                  text={item.text}
                  color={item.color} />


              )}
              </div>
            </div>

            {/* Context Banner */}
            {(() => {
            const STATUS_CONTEXT: Record<string, string> = {
              [APPLICATION_STATUSES.DOCS_PENDING]:
              'Documents are being collected. Open Document Management to track receipt and verification of mandatory documents.',
              [APPLICATION_STATUSES.ECIB_PENDING]:
              'All documents verified. The next step is pulling the SBP eCIB bureau report. This application is now visible in the eCIB & Bureau queue.',
              [APPLICATION_STATUSES.UNDERWRITING]:
              'eCIB cleared. Application is assigned to an underwriter for DBR calculation and scorecard assessment.',
              [APPLICATION_STATUSES.APPROVAL_PENDING]:
              'Underwriting assessment complete. Awaiting approval from the appropriate credit authority based on sanctioned limit.',
              [APPLICATION_STATUSES.APPROVED]:
              'Application approved. Account creation in CCMIS has been triggered automatically. Card production order raised. Sanction letter dispatched with card.',
              [APPLICATION_STATUSES.STP_APPROVED]:
              'Auto-approved via straight-through processing. Account created in CCMIS automatically. Card in production.',
              [APPLICATION_STATUSES.PENDING_ACTIVATION]:
              'Account created in CCMIS. Card in production. Account becomes Active after cardholder activates the card.'
            };
            const contextText = STATUS_CONTEXT[selectedApp.status];
            if (!contextText) return null;
            return (
              <div
                style={{
                  padding: '12px 14px',
                  background: 'rgba(0,201,150,0.06)',
                  border: '1px solid rgba(0,201,150,0.2)',
                  borderRadius: '6px',
                  fontSize: '11px',
                  color: '#4a7a72',
                  marginBottom: '16px',
                  lineHeight: 1.6
                }}>
                
                  {contextText}
                </div>);

          })()}

            {/* Footer */}
            <div className="flex gap-3 justify-end">
              <button
              onClick={() => setSelectedApp(null)}
              className="px-4 py-2 text-sm font-medium border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              style={{
                color: '#1a2e35'
              }}>
              
                Close
              </button>
              {(() => {
              const MODULE_ROUTE: Record<string, string> = {
                [APPLICATION_STATUSES.DOCS_PENDING]: 'docs',
                [APPLICATION_STATUSES.ECIB_PENDING]: 'ecib',
                [APPLICATION_STATUSES.UNDERWRITING]: 'underwriting',
                [APPLICATION_STATUSES.APPROVAL_PENDING]: 'approval',
                [APPLICATION_STATUSES.APPROVED]: 'handoff',
                [APPLICATION_STATUSES.STP_APPROVED]: 'handoff',
                [APPLICATION_STATUSES.PENDING_ACTIVATION]: 'handoff'
              };
              const MODULE_LABEL: Record<string, string> = {
                docs: 'Document Management',
                ecib: 'eCIB & Bureau',
                underwriting: 'Credit Underwriting',
                approval: 'Approval Queue',
                comms: 'Communications & Sanction',
                handoff: 'Account Handoff'
              };
              const targetModule = MODULE_ROUTE[selectedApp.status];
              const targetLabel = targetModule ?
              MODULE_LABEL[targetModule] :
              null;
              if (
              !targetModule ||
              ['Declined', 'Account Created'].includes(selectedApp.status))

              return null;
              return (
                <button
                  onClick={() => {
                    setSelectedApp(null);
                    setActiveModule(targetModule);
                  }}
                  className="px-4 py-2 text-sm font-medium rounded transition-colors"
                  style={{
                    background: '#00c996',
                    color: '#ffffff'
                  }}>
                  
                    Go to {targetLabel} →
                  </button>);

            })()}
            </div>
          </div>
        </div>
      }
    </div>);

}
// Helper Components
function KpiTile({
  title,
  value,
  sub,
  color





}: {title: string;value: string;sub: string;color: string;}) {
  const colorMap: Record<string, string> = {
    teal: 'text-[#00c996]',
    amber: 'text-[#dd6b20]',
    green: 'text-[#16a34a]',
    red: 'text-[#dc2626]',
    orange: 'text-[#f97316]',
    blue: 'text-[#0891b2]'
  };
  const borderMap: Record<string, string> = {
    teal: '#00c996',
    amber: '#dd6b20',
    green: '#16a34a',
    red: '#dc2626',
    orange: '#f97316',
    blue: '#0891b2'
  };
  return (
    <div
      className="shadow-sm flex flex-col justify-between"
      style={{
        background: '#ffffff',
        border: '1px solid rgba(0,201,150,0.13)',
        borderRadius: '8px',
        borderLeft: `3px solid ${borderMap[color] || '#00c996'}`,
        padding: '16px'
      }}>
      
      <div className="text-sm font-medium text-[#4a7a72] mb-2">{title}</div>
      <div
        className={`text-2xl font-bold ${colorMap[color] || 'text-gray-900'}`}>
        
        {value}
      </div>
      <div className="text-xs text-[#8faaa5] mt-2 leading-tight">{sub}</div>
    </div>);

}
function FunnelStage({
  stage,
  count,
  percent,
  width,
  dropoff






}: {stage: string;count: number;percent: number;width: number;dropoff: string;}) {
  return (
    <div className="flex items-center">
      <div className="w-48 flex-shrink-0 text-sm font-medium text-[#1a2e35]">
        {stage}
      </div>
      <div className="flex-1 flex items-center h-8 bg-gray-100 rounded overflow-hidden relative">
        <div
          className="h-full bg-[#00c996] flex items-center px-3 text-xs text-white font-medium"
          style={{
            width: `${width}%`
          }}>
          
          {count} ({percent}%)
        </div>
      </div>
      <div className="w-64 flex-shrink-0 text-right text-xs text-[#8faaa5]">
        {dropoff}
      </div>
    </div>);

}
function BarChartRow({
  label,
  value,
  max,
  color





}: {label: string;value: number;max: number;color: string;}) {
  const width = value / max * 100;
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-[#4a7a72]">{label}</span>
        <span className="font-medium text-[#1a2e35]">{value}</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full`}
          style={{
            width: `${width}%`
          }}>
        </div>
      </div>
    </div>);

}
function ProductRow({
  label,
  count,
  percent,
  color





}: {label: string;count: number;percent: number;color: string;}) {
  return (
    <div className="flex items-center">
      <div className="w-32 text-sm text-[#4a7a72]">{label}</div>
      <div className="flex-1 flex items-center">
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden flex-1 mr-3">
          <div
            className={`h-full ${color} rounded-full`}
            style={{
              width: `${percent}%`
            }}>
          </div>
        </div>
        <div className="w-16 text-right text-sm font-medium text-[#1a2e35]">
          {count}
        </div>
        <div className="w-12 text-right text-xs text-[#8faaa5]">{percent}%</div>
      </div>
    </div>);

}
function TableRow({
  refId,
  date,
  name,
  cnic,
  product,
  channel,
  limit,
  status,
  isNew,
  onView











}: {refId: string;date: string;name: string;cnic: string;product: string;channel: string;limit: string;status: string;isNew?: boolean;onView: () => void;}) {
  return (
    <tr
      className="hover:bg-gray-50 group"
      style={{
        backgroundColor: isNew ? 'rgba(0,201,150,0.08)' : 'transparent',
        transition: 'background-color 2s ease-out'
      }}>
      
      <td className="px-4 py-3 font-medium text-[#1a2e35]">{refId}</td>
      <td className="px-4 py-3 text-[#4a7a72]">{date}</td>
      <td className="px-4 py-3 text-[#1a2e35]">{name}</td>
      <td className="px-4 py-3 text-[#4a7a72]">{cnic}</td>
      <td className="px-4 py-3 text-[#4a7a72]">{product}</td>
      <td className="px-4 py-3 text-[#4a7a72]">{channel}</td>
      <td className="px-4 py-3 text-[#1a2e35] font-medium">{limit}</td>
      <td
        style={{
          padding: '12px 16px',
          whiteSpace: 'nowrap',
          minWidth: '140px'
        }}>
        
        <span
          style={{
            display: 'inline-block',
            padding: '3px 10px',
            borderRadius: '12px',
            fontSize: '11px',
            fontWeight: 500,
            whiteSpace: 'nowrap',
            lineHeight: '1.4'
          }}
          className={getBadgeColor(status)}>
          
          {status}
        </span>
      </td>
      <td className="px-4 py-3">
        <button
          onClick={onView}
          className="text-[#00c996] hover:text-[#00a37a] font-medium text-sm transition-colors">
          
          View
        </button>
      </td>
    </tr>);

}
function AlertItem({
  icon,
  count,
  text




}: {icon: string;count: number;text: string;}) {
  return (
    <div className="flex items-start p-3 rounded-md hover:bg-gray-50 cursor-pointer border border-transparent hover:border-gray-200 transition-all">
      <div className="mr-3 mt-0.5">{icon}</div>
      <div className="text-sm">
        <span className="font-bold text-[#1a2e35]">{count}</span>
        <span className="text-[#4a7a72]"> {text}</span>
      </div>
    </div>);

}
function DetailField({
  label,
  value,
  valueColor,
  span2





}: {label: string;value: string;valueColor?: string;span2?: boolean;}) {
  return (
    <div className={span2 ? 'col-span-2' : ''}>
      <div
        style={{
          fontSize: '10px',
          color: '#8faaa5'
        }}>
        
        {label}
      </div>
      <div
        style={{
          fontSize: '12px',
          color: valueColor || '#1a2e35',
          fontWeight: 500,
          marginTop: '2px'
        }}>
        
        {value}
      </div>
    </div>);

}
function TimelineItem({
  icon,
  text,
  color




}: {icon: string;text: string;color: string;}) {
  return (
    <div className="flex items-center gap-2">
      <span
        style={{
          color,
          fontSize: '14px'
        }}>
        
        {icon}
      </span>
      <span
        style={{
          fontSize: '12px',
          color: '#1a2e35'
        }}>
        
        {text}
      </span>
    </div>);

}
function getBadgeColor(s: string) {
  switch (s) {
    case APPLICATION_STATUSES.DOCS_PENDING:
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case APPLICATION_STATUSES.ECIB_PENDING:
      return 'bg-orange-100 text-orange-800 border-orange-200';
    case APPLICATION_STATUSES.UNDERWRITING:
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case APPLICATION_STATUSES.APPROVAL_PENDING:
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case APPLICATION_STATUSES.APPROVED:
      return 'bg-green-100 text-green-800 border-green-200';
    case APPLICATION_STATUSES.DECLINED:
      return 'bg-red-100 text-red-800 border-red-200';
    case APPLICATION_STATUSES.ACCOUNT_CREATED:
      return 'bg-[#00c996]/20 text-[#00a37a] border-[#00c996]/30';
    case APPLICATION_STATUSES.STP_APPROVED:
      return 'bg-[#00c996]/20 text-[#00a37a] border-[#00c996]/30';
    case APPLICATION_STATUSES.PENDING_ACTIVATION:
      return 'bg-[#0891b2]/10 text-[#0891b2] border-[#0891b2]/30';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}
function getTimeline(status: string, appliedDate: string) {
  const baseDate = new Date(appliedDate);
  const nextDay = new Date(baseDate);
  nextDay.setDate(nextDay.getDate() + 1);
  const dayAfter = new Date(baseDate);
  dayAfter.setDate(dayAfter.getDate() + 2);
  if (status === APPLICATION_STATUSES.UNDERWRITING) {
    return [
    {
      icon: '✓',
      text: `Application received — ${appliedDate}`,
      color: '#00c996'
    },
    {
      icon: '✓',
      text: `Documents complete — ${nextDay.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short'
      })}`,
      color: '#00c996'
    },
    {
      icon: '✓',
      text: `eCIB pulled — ${dayAfter.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short'
      })}`,
      color: '#00c996'
    },
    {
      icon: '◉',
      text: 'Under underwriting (current)',
      color: '#dd6b20'
    }];

  } else if (status === APPLICATION_STATUSES.APPROVED) {
    return [
    {
      icon: '✓',
      text: `Application received — ${appliedDate}`,
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Documents complete',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'eCIB cleared',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Underwriting complete',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: `Approved — ${appliedDate}`,
      color: '#00c996'
    }];

  } else if (status === APPLICATION_STATUSES.DECLINED) {
    return [
    {
      icon: '✓',
      text: `Application received — ${appliedDate}`,
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Documents complete',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'eCIB pulled',
      color: '#00c996'
    },
    {
      icon: '✗',
      text: 'Declined',
      color: '#e53e3e'
    }];

  } else if (status === APPLICATION_STATUSES.ACCOUNT_CREATED) {
    return [
    {
      icon: '✓',
      text: `Application received — ${appliedDate}`,
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Documents complete',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'eCIB cleared',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Underwriting complete',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Approved',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Account created in CCMIS',
      color: '#00c996'
    }];

  } else if (status === APPLICATION_STATUSES.STP_APPROVED) {
    return [
    {
      icon: '✓',
      text: `Application received — ${appliedDate}`,
      color: '#00c996'
    },
    {
      icon: '⚡',
      text: 'Straight-Through Processing (STP) triggered',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Automated checks passed (eCIB, DBR, NADRA)',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: `Auto-Approved — ${appliedDate}`,
      color: '#00c996'
    }];

  } else if (status === APPLICATION_STATUSES.PENDING_ACTIVATION) {
    return [
    {
      icon: '✓',
      text: `Application received — ${appliedDate}`,
      color: '#00c996'
    },
    {
      icon: '⚡',
      text: 'Straight-Through Processing (STP) triggered',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Automated checks passed (eCIB, DBR, NADRA)',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: `Auto-Approved — ${appliedDate}`,
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Account created in CCMIS — Pending Activation',
      color: '#00c996'
    },
    {
      icon: '◉',
      text: 'Awaiting card delivery and cardholder activation',
      color: '#0891b2'
    },
    {
      icon: 'ℹ',
      text: 'Note: The card is in production. Account becomes fully Active in CCMIS only after the cardholder activates the card via IVR, branch, or mobile app.',
      color: '#8faaa5'
    }];

  } else if (status === APPLICATION_STATUSES.DOCS_PENDING) {
    return [
    {
      icon: '✓',
      text: `Application received — ${appliedDate}`,
      color: '#00c996'
    },
    {
      icon: '◉',
      text: 'Awaiting documents (current)',
      color: '#dd6b20'
    }];

  } else if (status === APPLICATION_STATUSES.ECIB_PENDING) {
    return [
    {
      icon: '✓',
      text: `Application received — ${appliedDate}`,
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Documents complete',
      color: '#00c996'
    },
    {
      icon: '◉',
      text: 'eCIB pull pending (current)',
      color: '#dd6b20'
    }];

  } else if (status === APPLICATION_STATUSES.APPROVAL_PENDING) {
    return [
    {
      icon: '✓',
      text: `Application received — ${appliedDate}`,
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Documents complete',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'eCIB cleared',
      color: '#00c996'
    },
    {
      icon: '✓',
      text: 'Underwriting complete',
      color: '#00c996'
    },
    {
      icon: '◉',
      text: 'Pending approval decision (current)',
      color: '#dd6b20'
    }];

  }
  return [];
}