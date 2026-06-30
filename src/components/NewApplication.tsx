import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, Check } from 'lucide-react';
interface NewApplicationProps {
  setActiveModule: (module: string) => void;
  setIsFormDirty: (dirty: boolean) => void;
}
const INITIAL_FORM_DATA = {
  // Step 1
  fullName: '',
  cnic: '',
  cnicExpiry: '',
  dob: '',
  gender: '',
  mobile: '',
  altMobile: '',
  email: '',
  address: '',
  city: '',
  residenceStatus: '',
  yearsAtAddress: '',
  suppCardReq: 'No',
  suppName: '',
  suppCnic: '',
  suppRelation: '',
  // Step 2
  empType: '',
  employerName: '',
  designation: '',
  empDuration: '',
  empStatus: '',
  officeAddress: '',
  businessName: '',
  businessType: '',
  businessDuration: '',
  ntn: '',
  grossIncome: '',
  netIncome: '',
  obligations: '',
  housingExpense: '',
  dependants: 'None',
  // Step 3
  product: '',
  channel: '',
  branchName: '',
  dsaCode: '',
  dsaName: '',
  refCode: '',
  btBank: '',
  btCardLast4: '',
  btAmount: '',
  upgCardLast4: '',
  upgCurrentLimit: '',
  upgReqLimit: '',
  reqLimit: '',
  delivery: '',
  // Step 4
  consentEcib: false,
  consentIncome: false,
  consentObligations: false,
  consentTerms: false,
  consentData: false,
  consentFatf: false
};
const PRODUCTS = [
{
  id: 'visa-classic',
  name: 'Visa Classic',
  network: 'VISA',
  fee: '1,500',
  limitRange: '25,000 – 150,000',
  earn: '1 pt per PKR 100',
  minPay: '5%',
  for: 'Entry-level cardholders, first-time applicants',
  minIncome: 25000
},
{
  id: 'visa-gold',
  name: 'Visa Gold',
  network: 'VISA',
  fee: '3,500',
  limitRange: '150,000 – 600,000',
  earn: '2 pts per PKR 100',
  minPay: '5%',
  for: 'Mid-tier salaried professionals',
  minIncome: 50000
},
{
  id: 'mc-gold',
  name: 'Mastercard Gold',
  network: 'MC',
  fee: '3,500',
  limitRange: '150,000 – 600,000',
  earn: '2 pts per PKR 100',
  minPay: '5%',
  for: 'Mid-tier professionals preferring MC network',
  minIncome: 50000
},
{
  id: 'visa-plat',
  name: 'Visa Platinum',
  network: 'VISA',
  fee: '8,500',
  limitRange: '600,000 – 3,000,000',
  earn: '3 pts per PKR 100',
  minPay: '5%',
  for: 'Affluent segment, high-income professionals',
  minIncome: 150000
},
{
  id: 'mc-world',
  name: 'Mastercard World',
  network: 'MC',
  fee: '15,000',
  limitRange: '1,000,000 – 5,000,000',
  earn: '3 pts per PKR 100 + travel benefits',
  minPay: '5%',
  for: 'Private banking, HNI segment',
  minIncome: 300000
}];

export function NewApplication({
  setActiveModule,
  setIsFormDirty
}: NewApplicationProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [generatedRef, setGeneratedRef] = useState('');
  // Track form dirty state
  useEffect(() => {
    const isDirty = Object.keys(INITIAL_FORM_DATA).some(
      (key) => (formData as any)[key] !== (INITIAL_FORM_DATA as any)[key]
    );
    setIsFormDirty(isDirty && !isSubmitted);
  }, [formData, isSubmitted, setIsFormDirty]);
  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };
  // Validation
  const isCnicValid = /^\d{5}-\d{7}-\d{1}$/.test(formData.cnic);
  const today = new Date('2026-06-29');
  const expiryDate = formData.cnicExpiry ? new Date(formData.cnicExpiry) : null;
  const isCnicExpired = expiryDate ? expiryDate < today : false;
  const isStep1Valid =
  formData.fullName &&
  isCnicValid &&
  formData.cnicExpiry &&
  !isCnicExpired &&
  formData.dob &&
  formData.mobile &&
  formData.address &&
  formData.city;
  const isStep2Valid =
  formData.empType && (
  formData.empType.includes('Salaried') ?
  formData.employerName :
  formData.businessName) &&
  Number(formData.netIncome) > 0 &&
  formData.obligations !== '';
  const isStep3Valid = formData.product && formData.reqLimit && formData.channel;
  const isStep4Valid =
  formData.consentEcib &&
  formData.consentIncome &&
  formData.consentObligations &&
  formData.consentTerms &&
  formData.consentData &&
  formData.consentFatf;
  const handleNext = () => setStep((s) => Math.min(4, s + 1));
  const handleBack = () => setStep((s) => Math.max(1, s - 1));
  const handleSubmit = () => {
    const ref = `LOS-2026-0${Math.floor(Math.random() * 1000) + 285}`;
    setGeneratedRef(ref);
    setShowSubmitModal(false);
    setIsSubmitted(true);
    setIsFormDirty(false);
  };
  const resetForm = () => {
    setFormData(INITIAL_FORM_DATA);
    setStep(1);
    setIsSubmitted(false);
    setGeneratedRef('');
  };
  if (isSubmitted) {
    return (
      <div className="max-w-3xl mx-auto mt-10 p-10 bg-white rounded-xl border border-[rgba(0,201,150,0.13)] shadow-sm text-center">
        <div className="w-20 h-20 bg-[#00c996]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} className="text-[#00c996]" />
        </div>
        <h2 className="text-2xl font-bold text-[#1a2e35] mb-2">
          Application Submitted Successfully
        </h2>
        <p className="text-[#4a7a72] mb-8">
          Reference:{' '}
          <span className="font-bold text-[#1a2e35]">{generatedRef}</span>
        </p>

        <div className="bg-[#f0f2f5] rounded-lg p-6 text-left mb-8">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <div className="text-[10px] text-[#8faaa5]">Applicant</div>
              <div className="text-sm font-medium text-[#1a2e35]">
                {formData.fullName}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#8faaa5]">Product</div>
              <div className="text-sm font-medium text-[#1a2e35]">
                {PRODUCTS.find((p) => p.id === formData.product)?.name} | Limit:
                PKR {formData.reqLimit}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <div className="text-sm font-semibold text-[#1a2e35] mb-1">
              Next Step: Documents required
            </div>
            <div className="text-xs text-[#4a7a72] mb-4">
              The applicant will be contacted within 1 business day
            </div>
            <ul className="text-xs text-[#1a2e35] space-y-2 list-disc pl-4">
              <li>CNIC copy (mandatory)</li>
              {formData.empType.includes('Salaried') ?
              <>
                  <li>Last 3 months salary slips</li>
                  <li>Last 6 months bank statement</li>
                  <li>
                    {formData.empType === 'Salaried — Government' ?
                  'BPS Certificate / Government Pay Slip' :
                  'Employment confirmation letter'}
                  </li>
                </> :

              <>
                  <li>NTN certificate</li>
                  <li>Last 2 years tax returns</li>
                  <li>Last 6 months business bank statement</li>
                  <li>Business registration document</li>
                </>
              }
            </ul>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => setActiveModule('pipeline')}
            className="px-6 py-2.5 text-sm font-medium border border-[#00c996] text-[#00c996] rounded hover:bg-[#00c996]/5 transition-colors">
            
            View in Pipeline
          </button>
          <button
            onClick={resetForm}
            className="px-6 py-2.5 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386] transition-colors">
            
            Start New Application
          </button>
        </div>
      </div>);

  }
  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1a2e35]">New Application</h1>
        <p className="text-sm text-[#8faaa5] mt-2 leading-relaxed max-w-3xl">
          Capture a new credit card application from any channel — branch
          walk-in, Direct Sales Agent, or digital referral. The completed
          application enters the processing pipeline immediately, triggering
          document collection, eCIB bureau pull, and credit underwriting in
          sequence. All fields are mandatory unless marked optional.
        </p>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-between mb-10 relative">
        <div className="absolute left-0 top-4 w-full h-[2px] bg-gray-200 -z-10"></div>
        <div
          className="absolute left-0 top-4 h-[2px] bg-[#00c996] -z-10 transition-all duration-300"
          style={{
            width: `${(step - 1) / 3 * 100}%`
          }}>
        </div>

        {[
        {
          num: 1,
          label: 'Personal Details'
        },
        {
          num: 2,
          label: 'Financial Profile'
        },
        {
          num: 3,
          label: 'Product & Channel'
        },
        {
          num: 4,
          label: 'Declarations & Consent'
        }].
        map((s) => {
          const isCompleted = step > s.num;
          const isActive = step === s.num;
          return (
            <div
              key={s.num}
              className="flex flex-col items-center bg-[#f0f2f5] px-2">
              
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mb-2 transition-colors ${isCompleted ? 'bg-[#00c996] text-white' : isActive ? 'bg-[#dd6b20] text-white' : 'bg-gray-200 text-gray-500'}`}>
                
                {isCompleted ? <Check size={16} strokeWidth={3} /> : s.num}
              </div>
              <div
                className={`text-xs font-medium ${isActive ? 'text-[#1a2e35]' : 'text-[#8faaa5]'}`}>
                
                {s.label}
              </div>
            </div>);

        })}
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-xl border border-[rgba(0,201,150,0.13)] shadow-sm p-8">
        {/* STEP 1 */}
        {step === 1 &&
        <div className="animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-[#1a2e35] mb-1">
              Personal Details
            </h2>
            <p className="text-xs text-[#8faaa5] mb-6 pb-4 border-b border-gray-100">
              Applicant identity information. CNIC is verified against NADRA in
              real-time. All fields are required for bureau and sanctions
              screening.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <FormField label="Full Name (as per CNIC)">
                <input
                type="text"
                className="form-input"
                placeholder="Muhammad Ali"
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)} />
              
              </FormField>

              <FormField label="CNIC">
                <div className="relative">
                  <input
                  type="text"
                  className={`form-input pr-10 ${formData.cnic && !isCnicValid ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : ''}`}
                  placeholder="XXXXX-XXXXXXX-X"
                  value={formData.cnic}
                  onChange={(e) => handleChange('cnic', e.target.value)} />
                
                  {formData.cnic && isCnicValid &&
                <CheckCircle2
                  size={16}
                  className="absolute right-3 top-3 text-green-500" />

                }
                </div>
                {formData.cnic && !isCnicValid &&
              <div className="text-[10px] text-red-500 mt-1">
                    Enter valid CNIC format
                  </div>
              }
                {isCnicValid &&
              <div className="text-[10px] text-green-600 mt-1">
                    Format valid
                  </div>
              }
              </FormField>

              {isCnicValid &&
            <div className="col-span-2 bg-amber-50 border border-amber-200 rounded-md p-3 flex items-start gap-3">
                  <span className="text-amber-600 mt-0.5">⏳</span>
                  <div className="text-xs text-amber-800 font-medium">
                    NADRA verification will be triggered on form submission.
                    Ensure name matches CNIC exactly.
                  </div>
                </div>
            }

              <FormField label="CNIC Expiry Date">
                <input
                type="date"
                className="form-input"
                value={formData.cnicExpiry}
                onChange={(e) => handleChange('cnicExpiry', e.target.value)} />
              
              </FormField>

              {formData.cnicExpiry &&
            <div className="col-span-2">
                  {isCnicExpired ?
              <div className="bg-red-50 border border-red-200 text-red-800 text-sm p-3 rounded-md flex items-start gap-2">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      <div>
                        <span className="font-bold">✗ CNIC has expired.</span>{' '}
                        Application cannot proceed until the applicant renews
                        their CNIC at NADRA. Expired CNICs cannot be verified
                        via NADRA Verisys.
                      </div>
                    </div> :
              expiryDate &&
              expiryDate.getTime() - today.getTime() <=
              90 * 24 * 60 * 60 * 1000 ?
              <div className="bg-amber-50 border border-amber-200 text-amber-800 text-sm p-3 rounded-md flex items-start gap-2">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      <div>
                        <span className="font-bold">
                          ⚠ CNIC expires within 90 days.
                        </span>{' '}
                        Applicant should renew before card expiry to avoid KYC
                        re-verification.
                      </div>
                    </div> :

              <div className="text-sm text-green-600 font-medium flex items-center gap-1">
                      <CheckCircle2 size={16} /> ✓ CNIC valid
                    </div>
              }
                </div>
            }

              <FormField label="Date of Birth">
                <input
                type="date"
                className="form-input"
                value={formData.dob}
                onChange={(e) => handleChange('dob', e.target.value)} />
              
              </FormField>

              <FormField label="Gender">
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center gap-2 text-sm text-[#1a2e35]">
                    <input
                    type="radio"
                    name="gender"
                    checked={formData.gender === 'Male'}
                    onChange={() => handleChange('gender', 'Male')}
                    className="text-[#00c996] focus:ring-[#00c996]" />
                  {' '}
                    Male
                  </label>
                  <label className="flex items-center gap-2 text-sm text-[#1a2e35]">
                    <input
                    type="radio"
                    name="gender"
                    checked={formData.gender === 'Female'}
                    onChange={() => handleChange('gender', 'Female')}
                    className="text-[#00c996] focus:ring-[#00c996]" />
                  {' '}
                    Female
                  </label>
                </div>
              </FormField>

              <FormField label="Mobile Number">
                <input
                type="text"
                className="form-input"
                placeholder="+92-3XX-XXXXXXX"
                value={formData.mobile}
                onChange={(e) => handleChange('mobile', e.target.value)} />
              
              </FormField>

              <FormField label="Alternate Mobile" optional>
                <input
                type="text"
                className="form-input"
                value={formData.altMobile}
                onChange={(e) => handleChange('altMobile', e.target.value)} />
              
              </FormField>

              <FormField label="Email Address" optional>
                <input
                type="email"
                className="form-input"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)} />
              
              </FormField>

              <FormField label="Current Address" span2>
                <textarea
                className="form-input"
                rows={2}
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}>
              </textarea>
              </FormField>

              <FormField label="City">
                <select
                className="form-input"
                value={formData.city}
                onChange={(e) => handleChange('city', e.target.value)}>
                
                  <option value="">Select City</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                  <option value="Faisalabad">Faisalabad</option>
                  <option value="Multan">Multan</option>
                  <option value="Peshawar">Peshawar</option>
                  <option value="Quetta">Quetta</option>
                  <option value="Other">Other</option>
                </select>
              </FormField>

              <FormField label="Residential Status">
                <select
                className="form-input"
                value={formData.residenceStatus}
                onChange={(e) =>
                handleChange('residenceStatus', e.target.value)
                }>
                
                  <option value="">Select Status</option>
                  <option value="Own Property">Own Property</option>
                  <option value="Rented">Rented</option>
                  <option value="Living with Family">Living with Family</option>
                  <option value="Company Provided">Company Provided</option>
                </select>
              </FormField>

              <FormField label="Years at Current Address">
                <select
                className="form-input"
                value={formData.yearsAtAddress}
                onChange={(e) =>
                handleChange('yearsAtAddress', e.target.value)
                }>
                
                  <option value="">Select Duration</option>
                  <option value="Less than 1 year">Less than 1 year</option>
                  <option value="1–2 years">1–2 years</option>
                  <option value="3–5 years">3–5 years</option>
                  <option value="5+ years">5+ years</option>
                </select>
              </FormField>

              <div className="col-span-2 border-t border-gray-100 pt-6 mt-2">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-semibold text-[#1a2e35]">
                    Supplementary Card Request
                  </div>
                  <div className="flex bg-gray-100 p-1 rounded-md">
                    <button
                    onClick={() => handleChange('suppCardReq', 'No')}
                    className={`px-4 py-1 text-xs font-medium rounded ${formData.suppCardReq === 'No' ? 'bg-white shadow-sm text-[#1a2e35]' : 'text-[#8faaa5]'}`}>
                    
                      No
                    </button>
                    <button
                    onClick={() => handleChange('suppCardReq', 'Yes')}
                    className={`px-4 py-1 text-xs font-medium rounded ${formData.suppCardReq === 'Yes' ? 'bg-white shadow-sm text-[#1a2e35]' : 'text-[#8faaa5]'}`}>
                    
                      Yes
                    </button>
                  </div>
                </div>

                {formData.suppCardReq === 'Yes' &&
              <div className="grid grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <FormField label="Supp. Full Name">
                      <input
                    type="text"
                    className="form-input bg-white"
                    value={formData.suppName}
                    onChange={(e) =>
                    handleChange('suppName', e.target.value)
                    } />
                  
                    </FormField>
                    <FormField label="Supp. CNIC">
                      <input
                    type="text"
                    className="form-input bg-white"
                    value={formData.suppCnic}
                    onChange={(e) =>
                    handleChange('suppCnic', e.target.value)
                    } />
                  
                    </FormField>
                    <FormField label="Relationship">
                      <select
                    className="form-input bg-white"
                    value={formData.suppRelation}
                    onChange={(e) =>
                    handleChange('suppRelation', e.target.value)
                    }>
                    
                        <option value="">Select</option>
                        <option value="Spouse">Spouse</option>
                        <option value="Child">Child</option>
                        <option value="Parent">Parent</option>
                        <option value="Other">Other</option>
                      </select>
                    </FormField>
                  </div>
              }
              </div>
            </div>
          </div>
        }

        {/* STEP 2 */}
        {step === 2 &&
        <div className="animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-[#1a2e35] mb-1">
              Financial Profile
            </h2>
            <p className="text-xs text-[#8faaa5] mb-6 pb-4 border-b border-gray-100">
              Income and obligation details used to calculate the Debt Burden
              Ratio (DBR). SBP mandates DBR must not exceed 50% of net monthly
              income for any new credit facility.
            </p>

            <div className="mb-6">
              <div className="text-xs font-semibold text-[#1a2e35] mb-3">
                Employment Type
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
              'Salaried — Private',
              'Salaried — Government',
              'Self-Employed / Business',
              'Retired / Pensioner'].
              map((type) =>
              <button
                key={type}
                onClick={() => handleChange('empType', type)}
                className={`p-4 text-left border rounded-lg transition-all ${formData.empType === type ? 'border-[#00c996] bg-[#00c996]/5 ring-1 ring-[#00c996]' : 'border-gray-200 hover:border-gray-300'}`}>
                
                    <div
                  className={`text-sm font-medium ${formData.empType === type ? 'text-[#00a57a]' : 'text-[#1a2e35]'}`}>
                  
                      {type}
                    </div>
                  </button>
              )}
              </div>
            </div>

            {formData.empType &&
          <div className="grid grid-cols-2 gap-6 mb-6 pb-6 border-b border-gray-100">
                {formData.empType.includes('Salaried') ?
            <>
                    <FormField label="Employer Name">
                      <input
                  type="text"
                  className="form-input"
                  value={formData.employerName}
                  onChange={(e) =>
                  handleChange('employerName', e.target.value)
                  } />
                
                    </FormField>
                    <FormField label="Designation / Job Title">
                      <input
                  type="text"
                  className="form-input"
                  value={formData.designation}
                  onChange={(e) =>
                  handleChange('designation', e.target.value)
                  } />
                
                    </FormField>
                    <FormField label="Employment Duration">
                      <select
                  className="form-input"
                  value={formData.empDuration}
                  onChange={(e) =>
                  handleChange('empDuration', e.target.value)
                  }>
                  
                        <option value="">Select Duration</option>
                        <option value="Less than 6 months">
                          Less than 6 months
                        </option>
                        <option value="6–12 months">6–12 months</option>
                        <option value="1–2 years">1–2 years</option>
                        <option value="2–5 years">2–5 years</option>
                        <option value="5+ years">5+ years</option>
                      </select>
                    </FormField>
                    <FormField label="Employment Status">
                      <select
                  className="form-input"
                  value={formData.empStatus}
                  onChange={(e) =>
                  handleChange('empStatus', e.target.value)
                  }>
                  
                        <option value="">Select Status</option>
                        <option value="Permanent">Permanent</option>
                        <option value="Contractual">Contractual</option>
                        <option value="Probation">Probation</option>
                      </select>
                    </FormField>
                    <FormField label="Office Address" optional span2>
                      <input
                  type="text"
                  className="form-input"
                  value={formData.officeAddress}
                  onChange={(e) =>
                  handleChange('officeAddress', e.target.value)
                  } />
                
                    </FormField>
                    {formData.empType === 'Salaried — Government' &&
              <div className="col-span-2 bg-blue-50 border border-blue-200 p-3 rounded-md text-sm text-blue-800 flex items-start gap-2">
                        <Info size={16} className="mt-0.5 shrink-0" />
                        <div>
                          <span className="font-bold">
                            BPS Certificate / Government Pay Slip required.
                          </span>{' '}
                          Basic Pay Scale (BPS) certificate issued by employing
                          ministry/department, or last 3 months government pay
                          slips will be collected in the Document Management
                          stage.
                        </div>
                      </div>
              }
                  </> :

            <>
                    <FormField label="Business Name">
                      <input
                  type="text"
                  className="form-input"
                  value={formData.businessName}
                  onChange={(e) =>
                  handleChange('businessName', e.target.value)
                  } />
                
                    </FormField>
                    <FormField label="Business Type">
                      <select
                  className="form-input"
                  value={formData.businessType}
                  onChange={(e) =>
                  handleChange('businessType', e.target.value)
                  }>
                  
                        <option value="">Select Type</option>
                        <option value="Sole Proprietorship">
                          Sole Proprietorship
                        </option>
                        <option value="Partnership">Partnership</option>
                        <option value="Private Ltd">Private Ltd</option>
                        <option value="Other">Other</option>
                      </select>
                    </FormField>
                    <FormField label="Business Duration">
                      <select
                  className="form-input"
                  value={formData.businessDuration}
                  onChange={(e) =>
                  handleChange('businessDuration', e.target.value)
                  }>
                  
                        <option value="">Select Duration</option>
                        <option value="Less than 6 months">
                          Less than 6 months
                        </option>
                        <option value="6–12 months">6–12 months</option>
                        <option value="1–2 years">1–2 years</option>
                        <option value="2–5 years">2–5 years</option>
                        <option value="5+ years">5+ years</option>
                      </select>
                    </FormField>
                    <FormField label="NTN Number">
                      <input
                  type="text"
                  className="form-input"
                  value={formData.ntn}
                  onChange={(e) => handleChange('ntn', e.target.value)} />
                
                    </FormField>
                  </>
            }
              </div>
          }

            <div className="grid grid-cols-2 gap-6">
              <FormField
              label="Gross Monthly Income (PKR)"
              subLabel="As evidenced by salary slip / bank statement">
              
                <input
                type="number"
                className="form-input"
                value={formData.grossIncome}
                onChange={(e) => handleChange('grossIncome', e.target.value)} />
              
              </FormField>
              <FormField
              label="Net Monthly Income (PKR)"
              subLabel="After tax and deductions">
              
                <input
                type="number"
                className="form-input"
                value={formData.netIncome}
                onChange={(e) => handleChange('netIncome', e.target.value)} />
              
              </FormField>
              <FormField
              label="Existing Monthly Obligations (PKR)"
              subLabel="Total EMIs, loan repayments at other banks"
              tooltip="Used for DBR calculation. Declare all existing credit facilities.">
              
                <input
                type="number"
                className="form-input"
                value={formData.obligations}
                onChange={(e) => handleChange('obligations', e.target.value)} />
              
              </FormField>

              <div className="col-span-2">
                <DbrCalculator
                netIncome={Number(formData.netIncome) || 0}
                obligations={Number(formData.obligations) || 0}
                reqLimit={Number(formData.reqLimit) || 0} />
              
              </div>

              <FormField label="Housing Expense (PKR/month)" optional>
                <input
                type="number"
                className="form-input"
                value={formData.housingExpense}
                onChange={(e) =>
                handleChange('housingExpense', e.target.value)
                } />
              
              </FormField>
              <FormField label="Other Dependants">
                <select
                className="form-input"
                value={formData.dependants}
                onChange={(e) => handleChange('dependants', e.target.value)}>
                
                  <option value="None">None</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4+">4+</option>
                </select>
              </FormField>
            </div>
          </div>
        }

        {/* STEP 3 */}
        {step === 3 &&
        <div className="animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-[#1a2e35] mb-1">
              Product & Channel
            </h2>
            <p className="text-xs text-[#8faaa5] mb-6 pb-4 border-b border-gray-100">
              Select the credit card product the applicant is applying for and
              record the acquisition channel. Product selection determines the
              credit limit range, earn rate, annual fee, and minimum payment
              structure.
            </p>

            <div className="mb-6">
              <div className="text-xs font-semibold text-[#1a2e35] mb-3">
                Product Selection
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {PRODUCTS.map((prod) =>
              <div
                key={prod.id}
                onClick={() => handleChange('product', prod.id)}
                className={`p-4 border rounded-xl cursor-pointer transition-all ${formData.product === prod.id ? 'border-[#00c996] bg-[#00c996]/5 ring-1 ring-[#00c996]' : 'border-gray-200 hover:border-gray-300'}`}>
                
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-bold text-[#1a2e35]">
                        {prod.name}
                      </div>
                      <div
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${prod.network === 'VISA' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'}`}>
                    
                        {prod.network}
                      </div>
                    </div>
                    <div className="text-[10px] text-[#4a7a72] mb-3">
                      {prod.for}
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#8faaa5]">Limit:</span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          PKR {prod.limitRange}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8faaa5]">Fee:</span>{' '}
                        <span className="font-medium text-[#1a2e35]">
                          PKR {prod.fee}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8faaa5]">Earn:</span>{' '}
                        <span className="font-medium text-[#1a2e35] truncate ml-2">
                          {prod.earn}
                        </span>
                      </div>
                    </div>
                  </div>
              )}
              </div>
            </div>

            {formData.product &&
          <div className="mb-6">
                {Number(formData.netIncome) >= (
            PRODUCTS.find((p) => p.id === formData.product)?.minIncome ||
            0) ?
            <div className="bg-green-50 border border-green-200 text-green-800 text-sm p-3 rounded-md flex items-center gap-2">
                    <CheckCircle2 size={16} /> ✓ Income meets minimum
                    eligibility for{' '}
                    {PRODUCTS.find((p) => p.id === formData.product)?.name}
                  </div> :

            <div className="bg-red-50 border border-red-200 text-red-800 text-sm p-3 rounded-md flex items-center gap-2">
                    <AlertCircle size={16} /> ✗ Declared income (PKR{' '}
                    {formData.netIncome}) is below minimum for{' '}
                    {PRODUCTS.find((p) => p.id === formData.product)?.name} (PKR{' '}
                    {PRODUCTS.find((p) => p.id === formData.product)?.minIncome}
                    ). Underwriter may recommend downgrade.
                  </div>
            }
              </div>
          }

            {Number(formData.netIncome) < 25000 &&
          <div className="mb-6 bg-red-50 border border-red-200 text-red-800 text-sm p-4 rounded-md flex items-start gap-3">
                <AlertCircle size={20} className="mt-0.5 shrink-0" />
                <div>
                  <span className="font-bold block mb-1">
                    ✗ Minimum income requirement not met.
                  </span>
                  SBP PR-5 requires a minimum net monthly income of PKR 25,000
                  for credit card issuance. This application cannot proceed.
                </div>
              </div>
          }

            <div className="grid grid-cols-2 gap-6 mb-6 pb-6 border-b border-gray-100">
              <FormField label="Requested Credit Limit (PKR)">
                <input
                type="number"
                className="form-input"
                placeholder={
                formData.product ?
                `e.g. within ${PRODUCTS.find((p) => p.id === formData.product)?.limitRange}` :
                ''
                }
                value={formData.reqLimit}
                onChange={(e) => handleChange('reqLimit', e.target.value)} />
              
              </FormField>
            </div>

            <div className="mb-6">
              <div className="text-xs font-semibold text-[#1a2e35] mb-3">
                Application Channel
              </div>
              <div className="flex flex-wrap gap-3 mb-4">
                {[
              'Branch Walk-in',
              'Direct Sales Agent (DSA)',
              'Digital / Online',
              'Balance Transfer',
              'Upgrade Request'].
              map((ch) =>
              <label
                key={ch}
                className="flex items-center gap-2 text-sm text-[#1a2e35] bg-gray-50 px-3 py-2 rounded border border-gray-200 cursor-pointer hover:bg-gray-100">
                
                    <input
                  type="radio"
                  name="channel"
                  checked={formData.channel === ch}
                  onChange={() => handleChange('channel', ch)}
                  className="text-[#00c996] focus:ring-[#00c996]" />
                {' '}
                    {ch}
                  </label>
              )}
              </div>

              {formData.channel &&
            <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
                  {formData.channel === 'Branch Walk-in' &&
              <FormField label="Branch Name">
                      <select
                  className="form-input bg-white"
                  value={formData.branchName}
                  onChange={(e) =>
                  handleChange('branchName', e.target.value)
                  }>
                  
                        <option value="">Select Branch</option>
                        <option value="Main Branch">Main Branch</option>
                        <option value="Clifton Branch">Clifton Branch</option>
                        <option value="Gulberg Branch">Gulberg Branch</option>
                      </select>
                    </FormField>
              }
                  {formData.channel === 'Direct Sales Agent (DSA)' &&
              <>
                      <FormField label="DSA Code">
                        <input
                    type="text"
                    className="form-input bg-white"
                    value={formData.dsaCode}
                    onChange={(e) =>
                    handleChange('dsaCode', e.target.value)
                    } />
                  
                      </FormField>
                      <FormField label="DSA Name">
                        <input
                    type="text"
                    className="form-input bg-white"
                    value={formData.dsaName}
                    onChange={(e) =>
                    handleChange('dsaName', e.target.value)
                    } />
                  
                      </FormField>
                    </>
              }
                  {formData.channel === 'Digital / Online' &&
              <FormField label="Reference Code" optional>
                      <input
                  type="text"
                  className="form-input bg-white"
                  value={formData.refCode}
                  onChange={(e) =>
                  handleChange('refCode', e.target.value)
                  } />
                
                    </FormField>
              }
                  {formData.channel === 'Balance Transfer' &&
              <>
                      <FormField label="Existing Bank">
                        <input
                    type="text"
                    className="form-input bg-white"
                    value={formData.btBank}
                    onChange={(e) =>
                    handleChange('btBank', e.target.value)
                    } />
                  
                      </FormField>
                      <FormField label="Existing Card Last 4 digits">
                        <input
                    type="text"
                    className="form-input bg-white"
                    maxLength={4}
                    value={formData.btCardLast4}
                    onChange={(e) =>
                    handleChange('btCardLast4', e.target.value)
                    } />
                  
                      </FormField>
                      <FormField label="Transfer Amount (PKR)">
                        <input
                    type="number"
                    className="form-input bg-white"
                    value={formData.btAmount}
                    onChange={(e) =>
                    handleChange('btAmount', e.target.value)
                    } />
                  
                      </FormField>
                    </>
              }
                  {formData.channel === 'Upgrade Request' &&
              <>
                      <FormField label="Existing Card Number (last 4)">
                        <input
                    type="text"
                    className="form-input bg-white"
                    maxLength={4}
                    value={formData.upgCardLast4}
                    onChange={(e) =>
                    handleChange('upgCardLast4', e.target.value)
                    } />
                  
                      </FormField>
                      <FormField label="Current Limit">
                        <input
                    type="number"
                    className="form-input bg-white"
                    value={formData.upgCurrentLimit}
                    onChange={(e) =>
                    handleChange('upgCurrentLimit', e.target.value)
                    } />
                  
                      </FormField>
                      <FormField label="Requested New Limit">
                        <input
                    type="number"
                    className="form-input bg-white"
                    value={formData.upgReqLimit}
                    onChange={(e) =>
                    handleChange('upgReqLimit', e.target.value)
                    } />
                  
                      </FormField>
                    </>
              }
                </div>
            }
            </div>

            <div>
              <div className="text-xs font-semibold text-[#1a2e35] mb-3">
                Preferred Card Delivery
              </div>
              <div className="flex gap-4">
                {[
              'Branch Pickup',
              'Courier to Home Address',
              'Courier to Office Address'].
              map((del) =>
              <label
                key={del}
                className="flex items-center gap-2 text-sm text-[#1a2e35]">
                
                    <input
                  type="radio"
                  name="delivery"
                  checked={formData.delivery === del}
                  onChange={() => handleChange('delivery', del)}
                  className="text-[#00c996] focus:ring-[#00c996]" />
                {' '}
                    {del}
                  </label>
              )}
              </div>
            </div>
          </div>
        }

        {/* STEP 4 */}
        {step === 4 &&
        <div className="animate-in fade-in duration-300">
            <h2 className="text-lg font-bold text-[#1a2e35] mb-1">
              Declarations & Consent
            </h2>
            <p className="text-xs text-[#8faaa5] mb-6 pb-4 border-b border-gray-100">
              Regulatory declarations and applicant consent. All consents are
              mandatory. eCIB bureau pull cannot be initiated without written
              consent. This page constitutes the applicant's formal application
              submission.
            </p>

            <div className="space-y-4 mb-8">
              <ConsentBox
              id="consentEcib"
              title="eCIB Bureau Consent"
              text="I hereby authorise [Bank Name] to obtain my credit information from the State Bank of Pakistan's eCIB system for the purpose of evaluating this credit card application. I understand this inquiry will be recorded in my eCIB report."
              checked={formData.consentEcib}
              onChange={(c) => handleChange('consentEcib', c)} />
            
              <ConsentBox
              id="consentIncome"
              title="Income Declaration"
              text="I declare that the income and financial information provided in this application is true and accurate to the best of my knowledge. I understand that misrepresentation of income is grounds for immediate rejection and may constitute fraud."
              checked={formData.consentIncome}
              onChange={(c) => handleChange('consentIncome', c)} />
            
              <ConsentBox
              id="consentObligations"
              title="Existing Obligations Declaration"
              text="I declare that I have disclosed all existing credit facilities, loans, and financial obligations. I understand that undisclosed obligations discovered during eCIB verification will result in reassessment of the application."
              checked={formData.consentObligations}
              onChange={(c) => handleChange('consentObligations', c)} />
            
              <ConsentBox
              id="consentTerms"
              title="Terms & Conditions"
              text="I have read and agree to the credit card terms and conditions, including the markup rate structure, fee schedule, and minimum payment requirements."
              checked={formData.consentTerms}
              onChange={(c) => handleChange('consentTerms', c)} />
            
              <ConsentBox
              id="consentData"
              title="Data Processing Consent"
              text="I consent to [Bank Name] processing my personal and financial data for the purpose of this credit application and ongoing account management, in accordance with applicable data protection laws."
              checked={formData.consentData}
              onChange={(c) => handleChange('consentData', c)} />
            

              <div className="border border-amber-300 bg-amber-50 p-4 rounded-lg">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                  type="checkbox"
                  className="mt-1 text-[#00c996] rounded focus:ring-[#00c996]"
                  checked={formData.consentFatf}
                  onChange={(e) =>
                  handleChange('consentFatf', e.target.checked)
                  } />
                
                  <div>
                    <div className="text-sm font-bold text-amber-900 mb-1">
                      FATF / Sanctions Declaration
                    </div>
                    <div className="text-xs text-amber-800 leading-relaxed">
                      "I declare that I am not listed on any sanctions list, am
                      not a Politically Exposed Person (PEP), and am not subject
                      to any court orders restricting financial transactions. I
                      understand the bank is obligated to verify this
                      declaration independently."
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
              <h3 className="text-sm font-bold text-[#1a2e35] mb-4">
                Application Summary
              </h3>
              <div className="grid grid-cols-2 gap-y-3 text-sm">
                <div>
                  <span className="text-[#8faaa5]">Applicant:</span>{' '}
                  <span className="font-medium text-[#1a2e35]">
                    {formData.fullName || '-'}
                  </span>
                </div>
                <div>
                  <span className="text-[#8faaa5]">CNIC:</span>{' '}
                  <span className="font-medium text-[#1a2e35]">
                    {formData.cnic || '-'}
                  </span>
                </div>
                <div>
                  <span className="text-[#8faaa5]">Product:</span>{' '}
                  <span className="font-medium text-[#1a2e35]">
                    {PRODUCTS.find((p) => p.id === formData.product)?.name ||
                  '-'}
                  </span>
                </div>
                <div>
                  <span className="text-[#8faaa5]">Limit Requested:</span>{' '}
                  <span className="font-medium text-[#1a2e35]">
                    PKR {formData.reqLimit || '-'}
                  </span>
                </div>
                <div>
                  <span className="text-[#8faaa5]">Channel:</span>{' '}
                  <span className="font-medium text-[#1a2e35]">
                    {formData.channel || '-'}
                  </span>
                </div>
                <div>
                  <span className="text-[#8faaa5]">Employment:</span>{' '}
                  <span className="font-medium text-[#1a2e35]">
                    {formData.empType || '-'} —{' '}
                    {formData.employerName || formData.businessName || '-'}
                  </span>
                </div>
                <div>
                  <span className="text-[#8faaa5]">Net Income:</span>{' '}
                  <span className="font-medium text-[#1a2e35]">
                    PKR {formData.netIncome || '-'}
                  </span>
                </div>
                <div>
                  <span className="text-[#8faaa5]">DBR Preview:</span>{' '}
                  <span className="font-medium text-[#1a2e35]">
                    {
                  calculateDbr(
                    Number(formData.netIncome),
                    Number(formData.obligations)
                  ).percent
                  }
                    %
                  </span>
                </div>
                <div>
                  <span className="text-[#8faaa5]">Supplementary Card:</span>{' '}
                  <span className="font-medium text-[#1a2e35]">
                    {formData.suppCardReq}
                  </span>
                </div>
                <div>
                  <span className="text-[#8faaa5]">Declarations:</span>{' '}
                  <span className="font-medium text-[#1a2e35]">
                    {
                  [
                  formData.consentEcib,
                  formData.consentIncome,
                  formData.consentObligations,
                  formData.consentTerms,
                  formData.consentData,
                  formData.consentFatf].
                  filter(Boolean).length
                  }{' '}
                    / 6 complete
                  </span>
                </div>
              </div>
            </div>
          </div>
        }
      </div>

      {/* Navigation Footer */}
      <div className="mt-6 flex justify-between items-center">
        {step > 1 ?
        <button
          onClick={handleBack}
          className="px-6 py-2.5 text-sm font-medium text-[#4a7a72] border border-gray-300 rounded hover:bg-white transition-colors">
          
            Back
          </button> :

        <div></div>
        }

        {step === 1 &&
        <button
          onClick={handleNext}
          disabled={!isStep1Valid}
          className="px-8 py-2.5 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386] disabled:opacity-50 disabled:cursor-not-allowed transition-colors w-full md:w-auto">
          
            Continue to Financial Profile
          </button>
        }
        {step === 2 &&
        <button
          onClick={handleNext}
          disabled={!isStep2Valid}
          className="px-8 py-2.5 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386] disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
          
            Continue to Product & Channel
          </button>
        }
        {step === 3 &&
        <button
          onClick={handleNext}
          disabled={!isStep3Valid || Number(formData.netIncome) < 25000}
          className="px-8 py-2.5 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386] disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
          
            Continue to Declarations
          </button>
        }
        {step === 4 &&
        <button
          onClick={() => setShowSubmitModal(true)}
          disabled={!isStep4Valid}
          className="px-8 py-2.5 text-sm font-bold bg-[#00c996] text-white rounded hover:bg-[#00b386] disabled:opacity-50 disabled:cursor-not-allowed transition-colors w-full">
          
            Submit Application
          </button>
        }
      </div>

      {/* Submit Modal */}
      {showSubmitModal &&
      <div
        className="fixed inset-0 flex items-center justify-center"
        style={{
          background: 'rgba(0,0,0,0.45)',
          zIndex: 9999
        }}>
        
          <div className="bg-white rounded-xl w-[500px] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.18)]">
            <h2 className="text-lg font-bold text-[#1a2e35] mb-4">
              Submit Application
            </h2>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6 space-y-2 text-sm">
              <div className="text-[#8faaa5]">
                Application will be assigned ref:{' '}
                <span className="font-medium text-[#1a2e35]">
                  LOS-2026-[next number]
                </span>
              </div>
              <div className="text-[#8faaa5]">
                Applicant:{' '}
                <span className="font-medium text-[#1a2e35]">
                  {formData.fullName}
                </span>{' '}
                | Product:{' '}
                <span className="font-medium text-[#1a2e35]">
                  {PRODUCTS.find((p) => p.id === formData.product)?.name}
                </span>
              </div>
              <div className="text-[#8faaa5]">
                Limit Requested:{' '}
                <span className="font-medium text-[#1a2e35]">
                  PKR {formData.reqLimit}
                </span>
              </div>
              <div className="text-[#8faaa5]">
                Submitted by:{' '}
                <span className="font-medium text-[#1a2e35]">Soban.Najam1</span>
              </div>
              <div className="text-[#8faaa5]">
                Next step:{' '}
                <span className="font-medium text-[#1a2e35]">
                  Document Management queue
                </span>
              </div>
              <div className="text-[#8faaa5]">
                Processing will begin:{' '}
                <span className="font-medium text-[#1a2e35]">
                  Immediately on submission
                </span>
              </div>
            </div>

            <label className="flex items-start gap-3 cursor-pointer mb-6">
              <input
              type="checkbox"
              className="mt-1 text-[#00c996] rounded focus:ring-[#00c996]"
              required />
            
              <div className="text-xs text-[#4a7a72] leading-relaxed">
                "I confirm this application has been completed with the
                applicant's knowledge and consent, and all information entered
                is accurate."
              </div>
            </label>

            <div className="flex justify-end gap-3">
              <button
              onClick={() => setShowSubmitModal(false)}
              className="px-4 py-2 text-sm font-medium border border-gray-300 rounded hover:bg-gray-50 text-[#1a2e35]">
              
                Cancel
              </button>
              <button
              onClick={handleSubmit}
              className="px-4 py-2 text-sm font-medium bg-[#00c996] text-white rounded hover:bg-[#00b386]">
              
                Confirm & Submit
              </button>
            </div>
          </div>
        </div>
      }

      <style>{`
        .form-input {
          width: 100%;
          padding: 8px 12px;
          font-size: 13px;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          color: #1a2e35;
          outline: none;
          transition: all 0.2s;
        }
        .form-input:focus {
          border-color: #00c996;
          box-shadow: 0 0 0 3px rgba(0,201,150,0.1);
        }
        .form-input::placeholder {
          color: #9ca3af;
        }
      `}</style>
    </div>);

}
// Helpers
function FormField({
  label,
  children,
  optional,
  span2,
  subLabel,
  tooltip
}: any) {
  return (
    <div className={span2 ? 'col-span-2' : ''}>
      <div className="flex items-center gap-2 mb-1.5">
        <label className="text-xs font-semibold text-[#1a2e35]">{label}</label>
        {optional &&
        <span className="text-[9px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded uppercase tracking-wider">
            Optional
          </span>
        }
        {tooltip &&
        <div className="group relative cursor-help">
            <Info size={12} className="text-[#8faaa5]" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-gray-800 text-white text-[10px] p-2 rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 pointer-events-none">
              {tooltip}
            </div>
          </div>
        }
      </div>
      {subLabel &&
      <div className="text-[10px] text-[#8faaa5] mb-1.5 -mt-1">
          {subLabel}
        </div>
      }
      {children}
    </div>);

}
function ConsentBox({ id, title, text, checked, onChange }: any) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          className="mt-1 text-[#00c996] rounded focus:ring-[#00c996]"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)} />
        
        <div>
          <div className="text-sm font-bold text-[#1a2e35] mb-1">{title}</div>
          <div className="text-xs text-[#4a7a72] leading-relaxed">"{text}"</div>
        </div>
      </label>
    </div>);

}
function calculateDbr(
netIncome: number,
obligations: number,
minPayment: number)
{
  if (!netIncome)
  return {
    percent: 0,
    status: 'calc'
  };
  const dbr = (obligations + minPayment) / netIncome * 100;
  return {
    percent: dbr.toFixed(1),
    status: dbr <= 40 ? 'green' : dbr <= 50 ? 'amber' : 'red'
  };
}
function DbrCalculator({
  netIncome,
  obligations,
  reqLimit




}: {netIncome: number;obligations: number;reqLimit: number;}) {
  const minPayment = reqLimit ? reqLimit * 0.05 : 0;
  const dbr = calculateDbr(netIncome, obligations, minPayment);
  return (
    <div className="border border-[#00c996] rounded-lg p-5 bg-white shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-[#00c996]"></div>
      <div className="text-sm font-bold text-[#1a2e35] mb-4">
        Debt Burden Ratio Preview
      </div>

      <div className="flex items-center justify-between">
        <div className="space-y-2 text-xs">
          <div className="flex justify-between w-64">
            <span className="text-[#8faaa5]">Requested Limit Min Payment:</span>{' '}
            <span className="font-medium text-[#1a2e35]">
              PKR {minPayment.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between w-64">
            <span className="text-[#8faaa5]">Existing Obligations:</span>{' '}
            <span className="font-medium text-[#1a2e35]">
              PKR {obligations.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between w-64">
            <span className="text-[#8faaa5]">Net Monthly Income:</span>{' '}
            <span className="font-medium text-[#1a2e35]">
              PKR {netIncome.toLocaleString()}
            </span>
          </div>
          <div className="text-[10px] text-[#8faaa5] mt-2 italic">
            DBR = (Obligations + Min Payment) ÷ Net Income
          </div>
        </div>

        <div className="text-right">
          <div
            className={`text-4xl font-bold ${dbr.status === 'green' ? 'text-green-600' : dbr.status === 'amber' ? 'text-amber-500' : 'text-red-600'}`}>
            
            {dbr.percent}%
          </div>
          <div
            className={`text-xs mt-1 font-medium ${dbr.status === 'green' ? 'text-green-600' : dbr.status === 'amber' ? 'text-amber-600' : 'text-red-600'}`}>
            
            {dbr.status === 'green' ?
            'Within acceptable range' :
            dbr.status === 'amber' ?
            'Marginal — requires senior approval' :
            'Exceeds SBP limit of 50% — application may be declined'}
          </div>
        </div>
      </div>
      <div className="mt-4 text-[10px] text-[#8faaa5] bg-gray-50 p-2 rounded">
        Note: This is a preview. Final DBR is calculated during underwriting
        using verified income documents.
      </div>
    </div>);

}