import React, { useEffect, useState, Component } from 'react';
import {
  Search,
  Filter,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  Clock,
  Folder,
  FileText,
  X } from
'lucide-react';
const INITIAL_APPLICATIONS = [
{
  ref: 'LOS-2026-0284',
  name: 'Kamran Raza',
  cnic: '42201-9988776-3',
  employmentType: 'Salaried',
  employer: 'TechCorp Pvt Ltd',
  product: 'Visa Gold',
  limitRequested: 500000,
  channel: 'DSA',
  branch: 'Clifton Branch Karachi',
  officer: 'Bilal Rehman',
  submittedDate: '24 Jun 2026',
  daysPending: 0,
  nadraStatus: 'Verified',
  nadraName: 'Kamran Raza',
  nadraCheckedOn: '24 Jun 2026 09:14 AM',
  nadraCheckedBy: 'System Auto',
  docs: [
  {
    id: 'D1',
    name: 'CNIC Copy',
    mandatory: true,
    status: 'Verified',
    receivedDate: '24 Jun 2026',
    verifiedDate: '24 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  },
  {
    id: 'D2',
    name: 'Salary Slip — June 2026',
    mandatory: true,
    status: 'Verified',
    receivedDate: '24 Jun 2026',
    verifiedDate: '24 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  },
  {
    id: 'D3',
    name: 'Salary Slip — May 2026',
    mandatory: true,
    status: 'Verified',
    receivedDate: '24 Jun 2026',
    verifiedDate: '24 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  },
  {
    id: 'D4',
    name: 'Salary Slip — Apr 2026',
    mandatory: true,
    status: 'Verified',
    receivedDate: '24 Jun 2026',
    verifiedDate: '24 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  },
  {
    id: 'D5',
    name: 'Bank Statement — 3 months',
    mandatory: true,
    status: 'Pending',
    receivedDate: null,
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D6',
    name: 'Employment Confirmation Letter',
    mandatory: true,
    status: 'Pending',
    receivedDate: null,
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D7',
    name: 'eCIB Consent Form (signed)',
    mandatory: true,
    status: 'Verified',
    receivedDate: '24 Jun 2026',
    verifiedDate: '24 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  },
  {
    id: 'D8',
    name: 'Credit Application Form (signed)',
    mandatory: true,
    status: 'Verified',
    receivedDate: '24 Jun 2026',
    verifiedDate: '24 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  }]

},
{
  ref: 'LOS-2026-0283',
  name: 'Fareeha Noman',
  cnic: '35202-7766554-1',
  employmentType: 'Salaried',
  employer: 'Noman & Co',
  product: 'MC Gold',
  limitRequested: 300000,
  channel: 'Digital',
  branch: 'Gulberg Branch Lahore',
  officer: 'Aisha Siddiqui',
  submittedDate: '24 Jun 2026',
  daysPending: 0,
  nadraStatus: 'Verified',
  nadraName: 'Fareeha Noman',
  nadraCheckedOn: '24 Jun 2026 10:02 AM',
  nadraCheckedBy: 'System Auto',
  docs: [
  {
    id: 'D1',
    name: 'CNIC Copy',
    mandatory: true,
    status: 'Verified',
    receivedDate: '24 Jun 2026',
    verifiedDate: '24 Jun 2026',
    verifiedBy: 'System Auto',
    note: 'Auto-verified via digital channel KYC'
  },
  {
    id: 'D2',
    name: 'Salary Slip — June 2026',
    mandatory: true,
    status: 'Received',
    receivedDate: '24 Jun 2026',
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D3',
    name: 'Salary Slip — May 2026',
    mandatory: true,
    status: 'Received',
    receivedDate: '24 Jun 2026',
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D4',
    name: 'Salary Slip — Apr 2026',
    mandatory: true,
    status: 'Pending',
    receivedDate: null,
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D5',
    name: 'Bank Statement — 3 months',
    mandatory: true,
    status: 'Received',
    receivedDate: '24 Jun 2026',
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D6',
    name: 'Employment Confirmation Letter',
    mandatory: true,
    status: 'Pending',
    receivedDate: null,
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D7',
    name: 'eCIB Consent Form (signed)',
    mandatory: true,
    status: 'Verified',
    receivedDate: '24 Jun 2026',
    verifiedDate: '24 Jun 2026',
    verifiedBy: 'System Auto',
    note: 'Consent captured digitally via mobile app'
  },
  {
    id: 'D8',
    name: 'Credit Application Form (signed)',
    mandatory: true,
    status: 'Verified',
    receivedDate: '24 Jun 2026',
    verifiedDate: '24 Jun 2026',
    verifiedBy: 'System Auto',
    note: 'Application submitted digitally'
  }]

},
{
  ref: 'LOS-2026-0282',
  name: 'Shahzad Iqbal',
  cnic: '31303-5544332-9',
  employmentType: 'Salaried',
  employer: 'Govt of Pakistan',
  product: 'Visa Classic',
  limitRequested: 100000,
  channel: 'Branch',
  branch: 'Blue Area Branch Islamabad',
  officer: 'Bilal Rehman',
  submittedDate: '23 Jun 2026',
  daysPending: 1,
  nadraStatus: 'Verified',
  nadraName: 'Shahzad Iqbal',
  nadraCheckedOn: '23 Jun 2026 02:15 PM',
  nadraCheckedBy: 'Bilal Rehman',
  docs: [
  {
    id: 'D1',
    name: 'CNIC Copy',
    mandatory: true,
    status: 'Verified',
    receivedDate: '23 Jun 2026',
    verifiedDate: '23 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  },
  {
    id: 'D2',
    name: 'Salary Slip — June 2026',
    mandatory: true,
    status: 'Verified',
    receivedDate: '23 Jun 2026',
    verifiedDate: '23 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  },
  {
    id: 'D3',
    name: 'Salary Slip — May 2026',
    mandatory: true,
    status: 'Verified',
    receivedDate: '23 Jun 2026',
    verifiedDate: '23 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  },
  {
    id: 'D4',
    name: 'Salary Slip — Apr 2026',
    mandatory: true,
    status: 'Verified',
    receivedDate: '23 Jun 2026',
    verifiedDate: '23 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  },
  {
    id: 'D5',
    name: 'Bank Statement — 3 months',
    mandatory: true,
    status: 'Verified',
    receivedDate: '23 Jun 2026',
    verifiedDate: '23 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  },
  {
    id: 'D6',
    name: 'Employment Confirmation Letter',
    mandatory: true,
    status: 'Verified',
    receivedDate: '23 Jun 2026',
    verifiedDate: '23 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  },
  {
    id: 'D7',
    name: 'eCIB Consent Form (signed)',
    mandatory: true,
    status: 'Verified',
    receivedDate: '23 Jun 2026',
    verifiedDate: '23 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  },
  {
    id: 'D8',
    name: 'Credit Application Form (signed)',
    mandatory: true,
    status: 'Verified',
    receivedDate: '23 Jun 2026',
    verifiedDate: '23 Jun 2026',
    verifiedBy: 'Bilal Rehman',
    note: ''
  }]

},
{
  ref: 'LOS-2026-0281',
  name: 'Mehwish Tariq',
  cnic: '42101-3322110-7',
  employmentType: 'Salaried',
  employer: 'Engro Corporation',
  product: 'Visa Platinum',
  limitRequested: 1500000,
  channel: 'Branch',
  branch: 'Main Branch Karachi',
  officer: 'Aisha Siddiqui',
  submittedDate: '23 Jun 2026',
  daysPending: 1,
  nadraStatus: 'Pending',
  nadraName: null,
  nadraCheckedOn: null,
  nadraCheckedBy: null,
  docs: [
  {
    id: 'D1',
    name: 'CNIC Copy',
    mandatory: true,
    status: 'Received',
    receivedDate: '23 Jun 2026',
    verifiedDate: null,
    verifiedBy: null,
    note: 'NADRA Verisys pending'
  },
  {
    id: 'D2',
    name: 'Salary Slip — June 2026',
    mandatory: true,
    status: 'Received',
    receivedDate: '23 Jun 2026',
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D3',
    name: 'Salary Slip — May 2026',
    mandatory: true,
    status: 'Pending',
    receivedDate: null,
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D4',
    name: 'Salary Slip — Apr 2026',
    mandatory: true,
    status: 'Pending',
    receivedDate: null,
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D5',
    name: 'Bank Statement — 3 months',
    mandatory: true,
    status: 'Pending',
    receivedDate: null,
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D6',
    name: 'Employment Confirmation Letter',
    mandatory: true,
    status: 'Pending',
    receivedDate: null,
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D7',
    name: 'eCIB Consent Form (signed)',
    mandatory: true,
    status: 'Verified',
    receivedDate: '23 Jun 2026',
    verifiedDate: '23 Jun 2026',
    verifiedBy: 'Aisha Siddiqui',
    note: ''
  },
  {
    id: 'D8',
    name: 'Credit Application Form (signed)',
    mandatory: true,
    status: 'Verified',
    receivedDate: '23 Jun 2026',
    verifiedDate: '23 Jun 2026',
    verifiedBy: 'Aisha Siddiqui',
    note: ''
  }]

},
{
  ref: 'LOS-2026-0279',
  name: 'Sobia Malik',
  cnic: '31201-9988776-3',
  employmentType: 'Salaried',
  employer: 'Allied School',
  product: 'MC Classic',
  limitRequested: 150000,
  channel: 'Digital',
  branch: 'F-10 Branch Islamabad',
  officer: 'Aisha Siddiqui',
  submittedDate: '22 Jun 2026',
  daysPending: 2,
  nadraStatus: 'Mismatch',
  nadraName: 'Sobia Nasir',
  nadraCheckedOn: '22 Jun 2026 11:30 AM',
  nadraCheckedBy: 'System Auto',
  docs: [
  {
    id: 'D1',
    name: 'CNIC Copy',
    mandatory: true,
    status: 'Rejected',
    receivedDate: '22 Jun 2026',
    verifiedDate: null,
    verifiedBy: 'System Auto',
    note: 'NADRA Verisys mismatch — name on CNIC differs from application. Applicant may have submitted wrong CNIC.'
  },
  {
    id: 'D2',
    name: 'Salary Slip — June 2026',
    mandatory: true,
    status: 'Received',
    receivedDate: '22 Jun 2026',
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D3',
    name: 'Salary Slip — May 2026',
    mandatory: true,
    status: 'Pending',
    receivedDate: null,
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D4',
    name: 'Salary Slip — Apr 2026',
    mandatory: true,
    status: 'Pending',
    receivedDate: null,
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D5',
    name: 'Bank Statement — 3 months',
    mandatory: true,
    status: 'Pending',
    receivedDate: null,
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D6',
    name: 'Employment Confirmation Letter',
    mandatory: true,
    status: 'Pending',
    receivedDate: null,
    verifiedDate: null,
    verifiedBy: null,
    note: ''
  },
  {
    id: 'D7',
    name: 'eCIB Consent Form (signed)',
    mandatory: true,
    status: 'Verified',
    receivedDate: '22 Jun 2026',
    verifiedDate: '22 Jun 2026',
    verifiedBy: 'System Auto',
    note: ''
  },
  {
    id: 'D8',
    name: 'Credit Application Form (signed)',
    mandatory: true,
    status: 'Verified',
    receivedDate: '22 Jun 2026',
    verifiedDate: '22 Jun 2026',
    verifiedBy: 'System Auto',
    note: ''
  }]

}];

export function DocumentManagement({
  setActiveModule


}: {setActiveModule: (m: string) => void;}) {
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [selectedAppRef, setSelectedAppRef] = useState<string | null>(
    'LOS-2026-0284'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [officerFilter, setOfficerFilter] = useState('All');
  // Modals state
  const [activeModal, setActiveModal] = useState<{
    type: string;
    docId?: string;
  } | null>(null);
  const [toast, setToast] = useState<{
    message: string;
  } | null>(null);
  const [isNadraLoading, setIsNadraLoading] = useState(false);
  // Derived data
  const appsWithDerivedData = applications.map((app) => {
    const verified = app.docs.filter((d) => d.status === 'Verified').length;
    const total = app.docs.filter((d) => d.mandatory).length;
    const completionPct = Math.round(verified / total * 100);
    let overallStatus = 'In Progress';
    if (
    app.docs.some((d) => d.status === 'Rejected') ||
    app.nadraStatus === 'Mismatch')
    {
      overallStatus = 'Action Required';
    } else if (completionPct === 100 && app.nadraStatus === 'Verified') {
      overallStatus = 'Complete — Ready for Underwriting';
    } else if (app.daysPending >= 7) {
      overallStatus = 'Overdue — SBP Notification Required';
    } else if (app.daysPending >= 3) {
      overallStatus = 'Follow-up Required';
    }
    return {
      ...app,
      completionPct,
      overallStatus,
      verified,
      total
    };
  });
  const filteredApps = appsWithDerivedData.filter((app) => {
    const matchesSearch =
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.ref.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.cnic.includes(searchQuery);
    const matchesStatus =
    statusFilter === 'All' ||
    statusFilter === 'Complete' &&
    app.overallStatus.startsWith('Complete') ||
    statusFilter === 'Overdue' && app.overallStatus.startsWith('Overdue') ||
    app.overallStatus.includes(statusFilter);
    const matchesOfficer =
    officerFilter === 'All' || app.officer === officerFilter;
    return matchesSearch && matchesStatus && matchesOfficer;
  });
  const selectedApp = appsWithDerivedData.find((a) => a.ref === selectedAppRef);
  // KPI calculations
  const kpiTotal = appsWithDerivedData.length;
  const kpiComplete = appsWithDerivedData.filter((a) =>
  a.overallStatus.startsWith('Complete')
  ).length;
  const kpiAction = appsWithDerivedData.filter(
    (a) => a.overallStatus === 'Action Required'
  ).length;
  const kpiOverdue = appsWithDerivedData.filter(
    (a) => a.daysPending >= 7
  ).length;
  const kpiNadra = appsWithDerivedData.filter(
    (a) => a.nadraStatus === 'Pending'
  ).length;
  const showToast = (message: string) => {
    setToast({
      message
    });
    setTimeout(() => setToast(null), 4000);
  };
  const updateDocStatus = (appRef: string, docId: string, updates: any) => {
    setApplications((apps) =>
    apps.map((app) => {
      if (app.ref !== appRef) return app;
      return {
        ...app,
        docs: app.docs.map((doc) =>
        doc.id === docId ?
        {
          ...doc,
          ...updates
        } :
        doc
        )
      };
    })
    );
  };
  const handleRunNadra = () => {
    if (!selectedApp) return;
    setIsNadraLoading(true);
    setTimeout(() => {
      setApplications((apps) =>
      apps.map((app) => {
        if (app.ref !== selectedApp.ref) return app;
        return {
          ...app,
          nadraStatus: 'Verified',
          nadraName: app.name,
          nadraCheckedOn: new Date().toLocaleString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          }),
          nadraCheckedBy: 'Soban.Najam1',
          docs: app.docs.map((d) =>
          d.id === 'D1' ?
          {
            ...d,
            status: 'Verified',
            verifiedDate: new Date().toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            }),
            verifiedBy: 'Soban.Najam1'
          } :
          d
          )
        };
      })
      );
      setIsNadraLoading(false);
      showToast(
        `NADRA Verisys complete — Identity confirmed for ${selectedApp.name}`
      );
    }, 1500);
  };
  const handleRelease = () => {
    if (!selectedApp) return;
    const underwriter =
    selectedApp.product.includes('Platinum') ||
    selectedApp.product.includes('World') ?
    'Noman Baig' :
    'Farrukh Ansari';
    showToast(
      `${selectedApp.ref} — ${selectedApp.name} released to Credit Underwriting — assigned to ${underwriter}`
    );
    setApplications((apps) => apps.filter((a) => a.ref !== selectedApp.ref));
    setSelectedAppRef(null);
    setActiveModal(null);
  };
  return (
    <div className="max-w-[1400px] mx-auto pb-10 h-full flex flex-col">
      {/* Header */}
      <div className="mb-6 flex-shrink-0">
        <h1 className="text-2xl font-bold text-[#1a2e35]">
          Document Management
        </h1>
        <p className="text-[#8faaa5] mt-1 text-sm max-w-4xl">
          SBP-compliant document collection and verification register. Tracks
          mandatory document receipt, NADRA Verisys identity verification, and
          document completion status per application. Applications are released
          to Credit Underwriting only after all mandatory documents are received
          and verified.
        </p>
      </div>

      {/* KPI Tiles */}
      <div className="grid grid-cols-5 gap-4 mb-6 flex-shrink-0">
        <KpiTile
          title="Applications in Document Stage"
          value={kpiTotal}
          sub="Awaiting document completion"
          color="teal" />
        
        <KpiTile
          title="Complete — Ready for Underwriting"
          value={kpiComplete}
          sub="All mandatory docs verified"
          color="green" />
        
        <KpiTile
          title="Action Required"
          value={kpiAction}
          sub="NADRA mismatch or rejected document"
          color="red" />
        
        <KpiTile
          title="Overdue (7+ days)"
          value={kpiOverdue}
          sub="SBP notification mandatory"
          color="darkred" />
        
        <KpiTile
          title="NADRA Pending"
          value={kpiNadra}
          sub="Verisys check not yet run"
          color="amber" />
        
      </div>

      {/* Main Layout */}
      <div className="flex gap-6 flex-1 min-h-0">
        {/* LEFT PANEL — Document Queue */}
        <div className="w-[42%] flex flex-col bg-white rounded-xl border border-[rgba(0,201,150,0.13)] shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-bold text-[#1a2e35] flex items-center gap-2">
                Document Queue{' '}
                <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                  {filteredApps.length}
                </span>
              </h2>
            </div>
            <div className="space-y-3">
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-3 top-2.5 text-gray-400" />
                
                <input
                  type="text"
                  placeholder="Search by name, ref, CNIC..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#00c996] focus:ring-1 focus:ring-[#00c996]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)} />
                
              </div>
              <div className="flex gap-2">
                <select
                  className="flex-1 text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-[#00c996] bg-white"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}>
                  
                  <option value="All">All Statuses</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Action Required">Action Required</option>
                  <option value="Complete">Complete</option>
                  <option value="Overdue">Overdue</option>
                </select>
                <select
                  className="flex-1 text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-[#00c996] bg-white"
                  value={officerFilter}
                  onChange={(e) => setOfficerFilter(e.target.value)}>
                  
                  <option value="All">All Officers</option>
                  <option value="Bilal Rehman">Bilal Rehman</option>
                  <option value="Aisha Siddiqui">Aisha Siddiqui</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-[#f9fafb]">
            {filteredApps.map((app) =>
            <div
              key={app.ref}
              onClick={() => setSelectedAppRef(app.ref)}
              className={`p-3 rounded-lg border cursor-pointer transition-all ${selectedAppRef === app.ref ? 'border-l-[3px] border-l-[#00c996] border-y-[#00c996]/20 border-r-[#00c996]/20 bg-[rgba(0,201,150,0.04)] shadow-sm' : 'border-gray-200 bg-white hover:bg-[rgba(0,201,150,0.02)]'}`}>
              
                {/* ROW 1 */}
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] text-[#8faaa5] font-medium">
                    {app.ref}
                  </span>
                  <span
                  className={`text-[9px] px-2 py-0.5 rounded-full flex items-center gap-1 ${app.channel === 'Branch' ? 'bg-gray-100 text-gray-600' : app.channel === 'DSA' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                  
                    {app.channel === 'Digital' && '📱'} {app.channel}
                  </span>
                </div>

                {/* ROW 2 */}
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[13px] font-bold text-[#1a2e35]">
                    {app.name}
                  </span>
                  <span
                  className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${app.nadraStatus === 'Verified' ? 'bg-green-50 text-green-700 border border-green-200' : app.nadraStatus === 'Pending' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                  
                    {app.nadraStatus === 'Verified' ?
                  '✓ Verified' :
                  app.nadraStatus === 'Pending' ?
                  'NADRA Pending' :
                  '⚠ NADRA Mismatch'}
                  </span>
                </div>

                {/* ROW 3 */}
                <div className="flex justify-between items-center text-[10px] mb-2">
                  <span className="text-[#4a7a72]">
                    {app.product} | PKR {(app.limitRequested / 1000).toFixed(0)}
                    k
                  </span>
                  <span
                  className={`font-medium ${app.daysPending >= 7 ? 'text-red-600' : app.daysPending >= 3 ? 'text-amber-600' : 'text-green-600'}`}>
                  
                    Day {app.daysPending}
                  </span>
                </div>

                {/* ROW 4 */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex-1 h-1 bg-[rgba(0,201,150,0.1)] rounded-full overflow-hidden">
                    <div
                    className={`h-full rounded-full ${app.completionPct === 100 ? 'bg-green-500' : app.completionPct >= 80 ? 'bg-blue-500' : app.completionPct >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                    style={{
                      width: `${app.completionPct}%`
                    }} />
                  
                  </div>
                  <span className="text-[9px] text-[#4a7a72] font-medium whitespace-nowrap">
                    {app.completionPct}% — {app.verified}/{app.total} docs
                  </span>
                </div>

                {/* ROW 5 */}
                <div>
                  <span
                  className={`text-[10px] px-2 py-0.5 rounded font-medium ${app.overallStatus.startsWith('Complete') ? 'bg-green-100 text-green-800' : app.overallStatus === 'Action Required' ? 'bg-red-100 text-red-800' : app.overallStatus.startsWith('Overdue') ? 'bg-red-900 text-white' : app.overallStatus === 'Follow-up Required' ? 'bg-orange-100 text-orange-800' : 'bg-[#00c996]/10 text-[#00a57a]'}`}>
                  
                    {app.overallStatus.startsWith('Complete') ?
                  'Ready ✓' :
                  app.overallStatus === 'Action Required' ?
                  '⚠ Action Required' :
                  app.overallStatus.startsWith('Overdue') ?
                  'Overdue' :
                  app.overallStatus === 'Follow-up Required' ?
                  'Follow-up' :
                  'In Progress'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL — Application Detail */}
        <div className="w-[58%] flex flex-col bg-white rounded-xl border border-[rgba(0,201,150,0.13)] shadow-sm overflow-hidden">
          {selectedApp ?
          <>
              {/* HEADER ROW */}
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50 flex-shrink-0">
                <div>
                  <div className="text-xs text-[#8faaa5] mb-1">
                    {selectedApp.ref}
                  </div>
                  <div className="text-[15px] font-bold text-[#1a2e35] flex items-center gap-2">
                    {selectedApp.name}
                    <span className="text-[10px] font-normal bg-white border border-gray-200 px-2 py-0.5 rounded text-[#4a7a72]">
                      {selectedApp.product}
                    </span>
                    <span className="text-[10px] font-normal bg-white border border-gray-200 px-2 py-0.5 rounded text-[#4a7a72]">
                      {selectedApp.channel}
                    </span>
                  </div>
                </div>
                <div>
                  <button
                  disabled={
                  selectedApp.overallStatus !==
                  'Complete — Ready for Underwriting'
                  }
                  onClick={() =>
                  setActiveModal({
                    type: 'release'
                  })
                  }
                  className="px-4 py-2 text-sm font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background:
                    selectedApp.overallStatus ===
                    'Complete — Ready for Underwriting' ?
                    '#00c996' :
                    '#e5e7eb',
                    color:
                    selectedApp.overallStatus ===
                    'Complete — Ready for Underwriting' ?
                    '#ffffff' :
                    '#9ca3af'
                  }}
                  title={
                  selectedApp.overallStatus !==
                  'Complete — Ready for Underwriting' ?
                  'All mandatory documents must be verified before release to underwriting' :
                  ''
                  }>
                  
                    Release to Underwriting
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* SECTION 1 — NADRA Verisys Result */}
                <section>
                  <h3 className="text-sm font-bold text-[#1a2e35] mb-3">
                    NADRA Verisys — Identity Verification
                  </h3>
                  <div
                  className={`border rounded-lg p-4 flex gap-6 ${selectedApp.nadraStatus === 'Verified' ? 'border-l-4 border-l-[#00c996] border-gray-200 bg-white' : selectedApp.nadraStatus === 'Pending' ? 'border-l-4 border-l-amber-500 border-amber-100 bg-amber-50' : 'border-l-4 border-l-red-500 border-red-100 bg-red-50'}`}>
                  
                    <div className="flex-1 space-y-2 text-xs">
                      <div>
                        <span className="text-[#8faaa5]">CNIC Submitted:</span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          {selectedApp.cnic}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#8faaa5]">
                          Name on Application:
                        </span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          {selectedApp.name}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 border-l border-gray-200 pl-6 space-y-2 text-xs">
                      <div className="text-[#8faaa5] mb-1">
                        NADRA Verification:
                      </div>
                      {selectedApp.nadraStatus === 'Verified' &&
                    <>
                          <div className="inline-block bg-green-100 text-green-800 px-2 py-0.5 rounded font-medium mb-1">
                            ✓ Verified
                          </div>
                          <div>
                            <span className="text-[#8faaa5]">
                              Name as per NADRA:
                            </span>{' '}
                            <span className="font-medium text-[#1a2e35]">
                              {selectedApp.nadraName}
                            </span>
                          </div>
                          <div>
                            <span className="text-[#8faaa5]">Checked:</span>{' '}
                            <span className="font-medium text-[#1a2e35]">
                              {selectedApp.nadraCheckedOn}
                            </span>
                          </div>
                          <div>
                            <span className="text-[#8faaa5]">By:</span>{' '}
                            <span className="font-medium text-[#1a2e35]">
                              {selectedApp.nadraCheckedBy}
                            </span>
                          </div>
                        </>
                    }
                      {selectedApp.nadraStatus === 'Pending' &&
                    <>
                          <div className="inline-block bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-medium mb-2">
                            ⏳ Pending
                          </div>
                          <div>
                            <button
                          onClick={handleRunNadra}
                          disabled={isNadraLoading}
                          className="px-3 py-1.5 bg-[#00c996] text-white rounded text-xs font-medium hover:bg-[#00b386] transition-colors disabled:opacity-70">
                          
                              {isNadraLoading ?
                          'Connecting...' :
                          'Run NADRA Verisys'}
                            </button>
                          </div>
                        </>
                    }
                      {selectedApp.nadraStatus === 'Mismatch' &&
                    <>
                          <div className="inline-block bg-red-100 text-red-800 px-2 py-0.5 rounded font-medium mb-1">
                            ⚠ Name Mismatch
                          </div>
                          <div>
                            <span className="text-[#8faaa5]">
                              Name on application:
                            </span>{' '}
                            <span className="font-medium text-[#1a2e35]">
                              {selectedApp.name}
                            </span>
                          </div>
                          <div>
                            <span className="text-[#8faaa5]">
                              Name per NADRA:
                            </span>{' '}
                            <span className="font-medium text-red-600">
                              {selectedApp.nadraName}
                            </span>
                          </div>
                          <div className="mt-2 p-2 bg-red-100/50 border border-red-200 rounded text-red-800 text-[10px] leading-relaxed">
                            CNIC name mismatch detected. Application cannot
                            proceed until resolved. Contact applicant to
                            resubmit correct CNIC or provide a name change
                            certificate.
                          </div>
                          <button className="mt-2 px-3 py-1 border border-red-300 text-red-600 rounded text-xs font-medium hover:bg-red-50 transition-colors">
                            Request Resubmission
                          </button>
                        </>
                    }
                    </div>
                    <div className="flex-1 border-l border-gray-200 pl-6 text-xs">
                      <div className="text-[#8faaa5] mb-1">
                        Biometric Match:
                      </div>
                      <div className="font-medium text-[#1a2e35]">
                        {selectedApp.nadraStatus === 'Verified' ?
                      selectedApp.channel === 'Digital' ?
                      '✓ Matched (digital channel)' :
                      'Branch officer confirmed ✓' :
                      'Pending'}
                      </div>
                    </div>
                  </div>
                </section>

                {/* SECTION 2 — Document Checklist */}
                <section>
                  <div className="mb-3">
                    <h3 className="text-sm font-bold text-[#1a2e35]">
                      Mandatory Document Register
                    </h3>
                    <p className="text-xs text-[#8faaa5]">
                      SBP PR-5 compliant — {selectedApp.employmentType} track
                    </p>
                  </div>
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-gray-50 text-[#8faaa5] border-b border-gray-200">
                        <tr>
                          <th className="px-3 py-2 font-medium">Document</th>
                          <th className="px-3 py-2 font-medium">Mandatory</th>
                          <th className="px-3 py-2 font-medium">Status</th>
                          <th className="px-3 py-2 font-medium">Received</th>
                          <th className="px-3 py-2 font-medium">Verified</th>
                          <th className="px-3 py-2 font-medium">Verified By</th>
                          <th className="px-3 py-2 font-medium">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {selectedApp.docs.map((doc) =>
                      <tr key={doc.id} className="hover:bg-gray-50">
                            <td className="px-3 py-2 font-medium text-[#1a2e35]">
                              {doc.name}
                              {doc.note &&
                          <div
                            className="text-[9px] text-[#8faaa5] mt-0.5 truncate max-w-[150px]"
                            title={doc.note}>
                            
                                  {doc.note}
                                </div>
                          }
                            </td>
                            <td className="px-3 py-2">
                              {doc.mandatory ?
                          <span className="flex items-center gap-1 text-[#1a2e35]">
                                  <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>{' '}
                                  Required
                                </span> :

                          <span className="flex items-center gap-1 text-[#8faaa5]">
                                  <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>{' '}
                                  Optional
                                </span>
                          }
                            </td>
                            <td className="px-3 py-2">
                              <span
                            className={`px-2 py-0.5 rounded-full font-medium text-[9px] ${doc.status === 'Verified' ? 'bg-green-100 text-green-800' : doc.status === 'Received' ? 'bg-blue-100 text-blue-800' : doc.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'}`}>
                            
                                {doc.status === 'Verified' ?
                            '✓ Verified' :
                            doc.status === 'Received' ?
                            'Received — Pending Verification' :
                            doc.status === 'Pending' ?
                            'Pending Receipt' :
                            '⚠ Rejected'}
                              </span>
                            </td>
                            <td className="px-3 py-2 text-[#4a7a72]">
                              {doc.receivedDate || '—'}
                            </td>
                            <td className="px-3 py-2 text-[#4a7a72]">
                              {doc.verifiedDate || '—'}
                            </td>
                            <td className="px-3 py-2 text-[#4a7a72]">
                              {doc.verifiedBy || '—'}
                            </td>
                            <td className="px-3 py-2">
                              {doc.status === 'Pending' &&
                          <button
                            onClick={() =>
                            setActiveModal({
                              type: 'receive',
                              docId: doc.id
                            })
                            }
                            className="px-2 py-1 text-[10px] font-medium border border-[#00c996] text-[#00c996] rounded hover:bg-[#00c996]/5 transition-colors whitespace-nowrap">
                            
                                  Mark Received
                                </button>
                          }
                              {doc.status === 'Received' &&
                          <button
                            onClick={() =>
                            setActiveModal({
                              type: 'verify',
                              docId: doc.id
                            })
                            }
                            className="px-2 py-1 text-[10px] font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386] transition-colors whitespace-nowrap">
                            
                                  Verify
                                </button>
                          }
                              {doc.status === 'Verified' &&
                          <button
                            onClick={() =>
                            setActiveModal({
                              type: 'view',
                              docId: doc.id
                            })
                            }
                            className="px-2 py-1 text-[10px] font-medium border border-gray-300 text-gray-600 rounded hover:bg-gray-50 transition-colors whitespace-nowrap">
                            
                                  View Record
                                </button>
                          }
                              {doc.status === 'Rejected' &&
                          <button
                            onClick={() =>
                            setActiveModal({
                              type: 'resubmit',
                              docId: doc.id
                            })
                            }
                            className="px-2 py-1 text-[10px] font-medium border border-red-300 text-red-600 rounded hover:bg-red-50 transition-colors whitespace-nowrap">
                            
                                  Request Resubmission
                                </button>
                          }
                            </td>
                          </tr>
                      )}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* SECTION 3 — Document Completion Summary */}
                <section>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center gap-8">
                    <div className="flex items-center gap-4 border-r border-gray-200 pr-8">
                      <div className="relative w-16 h-16 flex items-center justify-center">
                        <svg
                        className="w-full h-full transform -rotate-90"
                        viewBox="0 0 36 36">
                        
                          <path
                          className="text-[rgba(0,201,150,0.1)]"
                          strokeWidth="3"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        
                          <path
                          className="text-[#00c996]"
                          strokeDasharray={`${selectedApp.completionPct}, 100`}
                          strokeWidth="3"
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        
                        </svg>
                        <div className="absolute text-sm font-bold text-[#1a2e35]">
                          {selectedApp.completionPct}%
                        </div>
                      </div>
                      <div className="text-xs text-[#4a7a72] font-medium">
                        {selectedApp.verified} of {selectedApp.total} documents
                        verified
                      </div>
                    </div>

                    <div className="flex-1 grid grid-cols-2 gap-y-2 text-xs border-r border-gray-200 pr-8">
                      <div className="flex justify-between">
                        <span className="text-[#8faaa5]">Verified:</span>{' '}
                        <span className="font-medium text-green-600">
                          {selectedApp.verified}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8faaa5]">Received:</span>{' '}
                        <span className="font-medium text-blue-600">
                          {
                        selectedApp.docs.filter(
                          (d) => d.status === 'Received'
                        ).length
                        }
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8faaa5]">Pending:</span>{' '}
                        <span className="font-medium text-amber-600">
                          {
                        selectedApp.docs.filter(
                          (d) => d.status === 'Pending'
                        ).length
                        }
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8faaa5]">Rejected:</span>{' '}
                        <span className="font-medium text-red-600">
                          {
                        selectedApp.docs.filter(
                          (d) => d.status === 'Rejected'
                        ).length
                        }
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#8faaa5]">Submitted:</span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          {selectedApp.submittedDate}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8faaa5]">Days pending:</span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          {selectedApp.daysPending}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8faaa5]">SBP notice due:</span>
                        <span
                        className={`font-medium ${selectedApp.daysPending >= 10 ? 'text-red-600' : 'text-green-600'}`}>
                        
                          {selectedApp.daysPending >= 10 ?
                        'OVERDUE — notify now' :
                        `${10 - selectedApp.daysPending} days remaining`}
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* SECTION 4 — Release to Underwriting */}
                {selectedApp.overallStatus ===
              'Complete — Ready for Underwriting' &&
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="border-2 border-[#00c996] rounded-xl p-6 bg-white shadow-sm text-center">
                      <h3 className="text-lg font-bold text-[#1a2e35] mb-1">
                        Document Completion Certificate
                      </h3>
                      <p className="text-xs text-[#4a7a72] mb-6">
                        All mandatory documents received and verified —
                        application is cleared for credit underwriting
                      </p>

                      <div className="flex justify-center gap-8 text-sm font-medium text-[#1a2e35] mb-8">
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 size={16} className="text-[#00c996]" />{' '}
                          {selectedApp.total} mandatory documents verified
                        </span>
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 size={16} className="text-[#00c996]" />{' '}
                          Identity confirmed
                        </span>
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 size={16} className="text-[#00c996]" />{' '}
                          SBP PR-5 satisfied
                        </span>
                      </div>

                      <button
                    onClick={() =>
                    setActiveModal({
                      type: 'release'
                    })
                    }
                    className="w-full py-3 bg-[#00c996] text-white text-[13px] font-bold rounded-lg hover:bg-[#00b386] transition-colors shadow-sm">
                    
                        Release to Underwriting
                      </button>
                    </div>
                  </section>
              }
              </div>
            </> /* EMPTY STATE */ :

          <div className="flex-1 flex flex-col items-center justify-center text-center p-10">
              <Folder
              size={64}
              className="text-[#00c996]/20 mb-4"
              strokeWidth={1} />
            
              <h3 className="text-lg font-semibold text-[#1a2e35] mb-2">
                Select an application from the queue
              </h3>
              <p className="text-sm text-[#8faaa5] mb-6">or</p>
              <button
              onClick={() => setActiveModule('new-app')}
              className="px-6 py-2.5 border-2 border-[#00c996] text-[#00c996] font-medium rounded-lg hover:bg-[#00c996]/5 transition-colors">
              
                Go to New Application
              </button>
            </div>
          }
        </div>
      </div>

      {/* MODALS */}
      {activeModal && selectedApp &&
      <div
        className="fixed inset-0 flex items-center justify-center z-[9999]"
        style={{
          background: 'rgba(0,0,0,0.45)'
        }}>
        
          <div
          className={`bg-white rounded-xl ${activeModal.type === 'view' ? 'w-[720px]' : 'w-[480px]'} overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.18)] animate-in zoom-in-95 duration-200`}>
          
            {activeModal.type === 'receive' &&
          <>
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                  <h3 className="text-base font-bold text-[#1a2e35]">
                    Mark Document Received
                  </h3>
                  <button
                onClick={() => setActiveModal(null)}
                className="text-gray-400 hover:text-gray-600">
                
                    <X size={18} />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#8faaa5] mb-1">
                      Document
                    </label>
                    <div className="text-sm font-medium text-[#1a2e35]">
                      {
                  selectedApp.docs.find((d) => d.id === activeModal.docId)?.
                  name
                  }
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1a2e35] mb-1">
                      Received Date
                    </label>
                    <input
                  type="date"
                  className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#00c996]"
                  defaultValue={new Date().toISOString().split('T')[0]} />
                
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1a2e35] mb-1">
                      Received From
                    </label>
                    <select className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#00c996] bg-white">
                      <option>Applicant in person</option>
                      <option>Courier</option>
                      <option>Email</option>
                      <option>Digital upload</option>
                      <option>Collected by officer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1a2e35] mb-1">
                      Document Reference No{' '}
                      <span className="text-gray-400 font-normal">
                        (Optional)
                      </span>
                    </label>
                    <input
                  type="text"
                  className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#00c996]" />
                
                  </div>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                  <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 text-sm font-medium border border-gray-300 rounded hover:bg-gray-100 text-[#1a2e35]">
                
                    Cancel
                  </button>
                  <button
                onClick={() => {
                  updateDocStatus(selectedApp.ref, activeModal.docId!, {
                    status: 'Received',
                    receivedDate: new Date().toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })
                  });
                  showToast(
                    `${selectedApp.docs.find((d) => d.id === activeModal.docId)?.name} marked as received`
                  );
                  setActiveModal(null);
                }}
                className="px-6 py-2 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386]">
                
                    Confirm
                  </button>
                </div>
              </>
          }

            {activeModal.type === 'verify' &&
          <>
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                  <h3 className="text-base font-bold text-[#1a2e35]">
                    Verify Document
                  </h3>
                  <button
                onClick={() => setActiveModal(null)}
                className="text-gray-400 hover:text-gray-600">
                
                    <X size={18} />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#8faaa5] mb-1">
                      Document
                    </label>
                    <div className="text-sm font-medium text-[#1a2e35]">
                      {
                  selectedApp.docs.find((d) => d.id === activeModal.docId)?.
                  name
                  }
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1a2e35] mb-1">
                      Verification Method
                    </label>
                    <select className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#00c996] bg-white">
                      <option>Physical inspection</option>
                      <option>Employer confirmation call</option>
                      <option>Bank stamp verified</option>
                      <option>System auto-verified</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1a2e35] mb-1">
                      Verified By
                    </label>
                    <input
                  type="text"
                  className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#00c996]"
                  defaultValue="Soban.Najam1" />
                
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1a2e35] mb-1">
                      Verification Notes{' '}
                      <span className="text-gray-400 font-normal">
                        (Optional)
                      </span>
                    </label>
                    <textarea
                  rows={2}
                  className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-[#00c996] resize-none">
                </textarea>
                  </div>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                  <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 text-sm font-medium border border-gray-300 rounded hover:bg-gray-100 text-[#1a2e35]">
                
                    Cancel
                  </button>
                  <button
                onClick={() => {
                  updateDocStatus(selectedApp.ref, activeModal.docId!, {
                    status: 'Verified',
                    verifiedDate: new Date().toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    }),
                    verifiedBy: 'Soban.Najam1'
                  });
                  showToast(
                    `${selectedApp.docs.find((d) => d.id === activeModal.docId)?.name} verified ✓`
                  );
                  setActiveModal(null);
                }}
                className="px-6 py-2 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386]">
                
                    Confirm Verification
                  </button>
                </div>
              </>
          }

            {activeModal.type === 'view' &&
          <>
                {(() => {
              const doc = selectedApp.docs.find(
                (d) => d.id === activeModal.docId
              );
              const branchCode =
              selectedApp.branch.includes('Karachi') ||
              selectedApp.branch.includes('Clifton') ?
              'KHI' :
              selectedApp.branch.includes('Lahore') ?
              'LHE' :
              'ISB';
              const dmsRef = `DMS-2026-${branchCode}-${Math.floor(Math.random() * 90000) + 10000}`;
              const receivedFrom =
              selectedApp.channel === 'Digital' ?
              'Digital upload' :
              'Applicant in person';
              const verificationMethod =
              selectedApp.channel === 'Digital' ?
              'System auto-verified' :
              'Physical inspection';
              return (
                <>
                      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                        <h3 className="text-base font-bold text-[#1a2e35]">
                          Verification Record — {doc?.name}
                        </h3>
                        <button
                      onClick={() => setActiveModal(null)}
                      className="text-gray-400 hover:text-gray-600">
                      
                          <X size={18} />
                        </button>
                      </div>
                      <div className="p-6 text-sm flex gap-6">
                        {/* LEFT COLUMN */}
                        <div className="flex-1 space-y-6">
                          <div className="space-y-3">
                            <div>
                              <span className="text-[#8faaa5] block text-xs mb-1">
                                Document
                              </span>
                              <span className="font-medium text-[#1a2e35]">
                                {doc?.name}
                              </span>
                            </div>
                            <div className="flex gap-6">
                              <div>
                                <span className="text-[#8faaa5] block text-xs mb-1">
                                  Status
                                </span>
                                <span className="inline-block bg-green-100 text-green-800 px-2 py-0.5 rounded text-xs font-medium">
                                  Verified ✓
                                </span>
                              </div>
                              <div>
                                <span className="text-[#8faaa5] block text-xs mb-1">
                                  Mandatory
                                </span>
                                <span className="flex items-center gap-1 text-[#1a2e35] font-medium text-xs">
                                  {doc?.mandatory ?
                              <>
                                      <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>{' '}
                                      Required
                                    </> :

                              <>
                                      <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>{' '}
                                      Optional
                                    </>
                              }
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-100 space-y-3">
                            <h4 className="font-bold text-[#1a2e35] text-xs uppercase tracking-wider">
                              Receipt Details
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <span className="text-[#8faaa5] block text-xs mb-1">
                                  Received
                                </span>
                                <span className="font-medium text-[#1a2e35]">
                                  {doc?.receivedDate}
                                </span>
                              </div>
                              <div>
                                <span className="text-[#8faaa5] block text-xs mb-1">
                                  Received From
                                </span>
                                <span className="font-medium text-[#1a2e35]">
                                  {receivedFrom}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-100 space-y-3">
                            <h4 className="font-bold text-[#1a2e35] text-xs uppercase tracking-wider">
                              Verification Details
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <span className="text-[#8faaa5] block text-xs mb-1">
                                  Verified On
                                </span>
                                <span className="font-medium text-[#1a2e35]">
                                  {doc?.verifiedDate}
                                </span>
                              </div>
                              <div>
                                <span className="text-[#8faaa5] block text-xs mb-1">
                                  Verified By
                                </span>
                                <span className="font-medium text-[#1a2e35]">
                                  {doc?.verifiedBy}
                                </span>
                              </div>
                              <div className="col-span-2">
                                <span className="text-[#8faaa5] block text-xs mb-1">
                                  Method
                                </span>
                                <span className="font-medium text-[#1a2e35]">
                                  {verificationMethod}
                                </span>
                              </div>
                              <div className="col-span-2">
                                <span className="text-[#8faaa5] block text-xs mb-1">
                                  Notes
                                </span>
                                <span className="font-medium text-[#1a2e35]">
                                  {doc?.note || '—'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* RIGHT COLUMN */}
                        <div className="flex-1 bg-gray-50 rounded-lg p-5 border border-gray-200 flex flex-col">
                          <div className="mb-4">
                            <span className="text-[#8faaa5] block text-xs font-bold uppercase tracking-wider mb-1">
                              Document stored in DMS
                            </span>
                            <div className="text-[#00c996] font-mono text-lg font-bold bg-[#00c996]/10 px-3 py-1.5 rounded inline-block border border-[#00c996]/20">
                              {dmsRef}
                            </div>
                          </div>

                          <p className="text-xs text-gray-500 leading-relaxed mb-4">
                            The physical document is stored in the bank's
                            Document Management System. This record confirms the
                            document was received and verified by an authorised
                            officer. To view the actual document, open the DMS
                            using the reference above.
                          </p>

                          <div className="mb-6">
                            <button
                          onClick={() => {
                            const el = document.getElementById('dms-note');
                            if (el) el.style.display = 'block';
                          }}
                          className="px-3 py-1.5 text-xs font-medium border border-[#00c996] text-[#00c996] rounded hover:bg-[#00c996]/5 transition-colors">
                          
                              Open in DMS
                            </button>
                            <div
                          id="dms-note"
                          className="hidden mt-2 text-[10px] text-amber-700 bg-amber-50 p-2 rounded border border-amber-200">
                          
                              DMS integration not available in this environment.
                              In production, this opens [Bank] Document
                              Management System directly.
                            </div>
                          </div>

                          <div className="mt-auto pt-4 border-t border-gray-200">
                            <h4 className="font-bold text-[#1a2e35] text-xs uppercase tracking-wider mb-3">
                              Audit Trail
                            </h4>
                            <div className="space-y-3 text-[10px] text-gray-600">
                              <div className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1 shrink-0"></div>
                                <div>
                                  <span className="text-gray-400 block">
                                    {doc?.receivedDate} 09:00 AM
                                  </span>
                                  Document uploaded to DMS — ref {dmsRef}
                                </div>
                              </div>
                              <div className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1 shrink-0"></div>
                                <div>
                                  <span className="text-gray-400 block">
                                    {doc?.receivedDate} 09:15 AM
                                  </span>
                                  Marked as Received —{' '}
                                  {doc?.verifiedBy || 'System'}
                                </div>
                              </div>
                              <div className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1 shrink-0"></div>
                                <div>
                                  <span className="text-gray-400 block">
                                    {doc?.verifiedDate} 10:30 AM
                                  </span>
                                  Verification completed —{' '}
                                  {doc?.verifiedBy || 'System'}
                                </div>
                              </div>
                              <div className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#00c996] mt-1 shrink-0"></div>
                                <div>
                                  <span className="text-gray-400 block">
                                    {doc?.verifiedDate} 10:30 AM
                                  </span>
                                  <span className="text-[#00c996] font-medium">
                                    Status updated to Verified
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                        <button
                      onClick={() => setActiveModal(null)}
                      className="px-6 py-2 text-sm font-medium bg-[#1a2e35] text-white rounded hover:bg-gray-800">
                      
                          Close
                        </button>
                      </div>
                    </>);

            })()}
              </>
          }

            {activeModal.type === 'resubmit' &&
          <>
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-red-50">
                  <h3 className="text-base font-bold text-red-800">
                    Request Resubmission
                  </h3>
                  <button
                onClick={() => setActiveModal(null)}
                className="text-red-400 hover:text-red-600">
                
                    <X size={18} />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#8faaa5] mb-1">
                      Document
                    </label>
                    <div className="text-sm font-medium text-[#1a2e35]">
                      {
                  selectedApp.docs.find((d) => d.id === activeModal.docId)?.
                  name
                  }
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1a2e35] mb-1">
                      Rejection Reason
                    </label>
                    <select className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-red-500 bg-white">
                      <option>NADRA name mismatch</option>
                      <option>Document illegible</option>
                      <option>Document expired</option>
                      <option>Incorrect document submitted</option>
                      <option>Suspected altered document</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1a2e35] mb-1">
                      Additional Notes
                    </label>
                    <textarea
                  rows={3}
                  className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-red-500 resize-none">
                </textarea>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1a2e35] mb-2">
                      Notification Method
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-sm">
                        <input
                      type="radio"
                      name="notify"
                      defaultChecked
                      className="text-red-600 focus:ring-red-500" />
                    {' '}
                        SMS
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input
                      type="radio"
                      name="notify"
                      className="text-red-600 focus:ring-red-500" />
                    {' '}
                        Email
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input
                      type="radio"
                      name="notify"
                      className="text-red-600 focus:ring-red-500" />
                    {' '}
                        Branch Officer
                      </label>
                    </div>
                  </div>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                  <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 text-sm font-medium border border-gray-300 rounded hover:bg-gray-100 text-[#1a2e35]">
                
                    Cancel
                  </button>
                  <button
                onClick={() => {
                  showToast(
                    `Resubmission request sent to ${selectedApp.name}`
                  );
                  setActiveModal(null);
                }}
                className="px-6 py-2 text-sm font-medium bg-red-600 text-white rounded hover:bg-red-700">
                
                    Send Request
                  </button>
                </div>
              </>
          }

            {activeModal.type === 'release' &&
          <>
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-[#00c996]/5">
                  <h3 className="text-base font-bold text-[#1a2e35]">
                    Release to Credit Underwriting
                  </h3>
                  <button
                onClick={() => setActiveModal(null)}
                className="text-gray-400 hover:text-gray-600">
                
                    <X size={18} />
                  </button>
                </div>
                <div className="p-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 space-y-2 text-sm shadow-sm">
                    <div className="flex justify-between">
                      <span className="text-[#8faaa5]">Application:</span>{' '}
                      <span className="font-medium text-[#1a2e35]">
                        {selectedApp.ref} — {selectedApp.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8faaa5]">Product:</span>{' '}
                      <span className="font-medium text-[#1a2e35]">
                        {selectedApp.product} | Limit: PKR{' '}
                        {selectedApp.limitRequested.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8faaa5]">Documents:</span>{' '}
                      <span className="font-medium text-[#00c996]">
                        {selectedApp.verified}/{selectedApp.total} verified
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8faaa5]">NADRA:</span>{' '}
                      <span className="font-medium text-[#00c996]">
                        Verified ✓
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 mt-2 border-t border-gray-100">
                      <span className="text-[#8faaa5]">Releasing to:</span>{' '}
                      <span className="font-medium text-[#1a2e35]">
                        Credit Underwriting Queue
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8faaa5]">
                        Assigned Underwriter:
                      </span>{' '}
                      <span className="font-medium text-[#1a2e35]">
                        {selectedApp.product.includes('Platinum') ||
                    selectedApp.product.includes('World') ?
                    'Noman Baig (Senior Underwriter)' :
                    'Farrukh Ansari (Underwriter)'}
                      </span>
                    </div>
                  </div>

                  <label className="flex items-start gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer">
                    <input
                  type="checkbox"
                  className="mt-1 w-4 h-4 text-[#00c996] focus:ring-[#00c996] rounded border-gray-300"
                  required
                  id="release-confirm" />
                
                    <div className="text-xs text-[#1a2e35] font-medium leading-relaxed">
                      "I confirm all mandatory documents have been physically
                      verified and this application meets SBP PR-5 document
                      requirements."
                    </div>
                  </label>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                  <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 text-sm font-medium border border-gray-300 rounded hover:bg-gray-100 text-[#1a2e35]">
                
                    Cancel
                  </button>
                  <button
                onClick={() => {
                  const checkbox = document.getElementById(
                    'release-confirm'
                  ) as HTMLInputElement;
                  if (checkbox && checkbox.checked) {
                    handleRelease();
                  } else {
                    alert('Please confirm the declaration.');
                  }
                }}
                className="px-6 py-2 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386]">
                
                    Confirm Release
                  </button>
                </div>
              </>
          }
          </div>
        </div>
      }

      {/* TOAST */}
      {toast &&
      <div className="fixed bottom-6 right-6 bg-[#1a2e35] text-white px-4 py-3 rounded-lg shadow-lg border-l-4 border-l-[#00c996] flex items-center gap-3 animate-in slide-in-from-bottom-5 duration-300 z-[10000]">
          <CheckCircle2 size={18} className="text-[#00c996]" />
          <span className="text-sm font-medium">{toast.message}</span>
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





}: {title: string;value: number;sub: string;color: string;}) {
  const colorMap: Record<string, string> = {
    teal: 'text-[#00c996]',
    green: 'text-[#10b981]',
    red: 'text-[#e53e3e]',
    darkred: 'text-[#991b1b]',
    amber: 'text-[#dd6b20]'
  };
  const borderMap: Record<string, string> = {
    teal: '#00c996',
    green: '#10b981',
    red: '#e53e3e',
    darkred: '#991b1b',
    amber: '#dd6b20'
  };
  return (
    <div
      className="bg-white rounded-lg border border-[rgba(0,201,150,0.13)] p-4 shadow-sm flex flex-col justify-between"
      style={{
        borderLeft: `3px solid ${borderMap[color]}`
      }}>
      
      <div className="text-[11px] font-bold text-[#4a7a72] mb-2 uppercase tracking-wide">
        {title}
      </div>
      <div className={`text-2xl font-bold ${colorMap[color]}`}>{value}</div>
      <div className="text-[10px] text-[#8faaa5] mt-1">{sub}</div>
    </div>);

}