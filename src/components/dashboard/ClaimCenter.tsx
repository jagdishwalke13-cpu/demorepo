/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  ShieldAlert, ShieldCheck, HelpCircle, Plus, Camera, UploadCloud, MapPin, Check, 
  Trash2, MessageSquare, AlertCircle, Calendar, Map, CheckCircle, Clock, Send, Eye, X 
} from 'lucide-react';
import { Policy, Claim } from '../../types';

interface ClaimCenterProps {
  policies: Policy[];
  claims: Claim[];
  onFileClaim: (claimData: any) => void;
}

export const ClaimCenter: React.FC<ClaimCenterProps> = ({
  policies,
  claims,
  onFileClaim
}) => {
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  
  // STEP 1 State
  const [selectedPolicyId, setSelectedPolicyId] = useState('');
  
  // STEP 2 State
  const [incidentType, setIncidentType] = useState<any>('Accident');
  const [incidentDate, setIncidentDate] = useState('2026-05-20');
  const [incidentLocation, setIncidentLocation] = useState('Hinjawadi Chowk, Pune');
  const [incidentDescription, setIncidentDescription] = useState('');
  const [firFileName, setFirFileName] = useState('');
  
  // Mock SVG Map click coordinate state
  const [mapCoordinates, setMapCoordinates] = useState({ x: 120, y: 80 });

  // STEP 3 State
  const [isDrivable, setIsDrivable] = useState(true);
  const [garageOption, setGarageOption] = useState<'cashless' | 'reimbursement'>('cashless');
  const [selectedCashlessGarage, setSelectedCashlessGarage] = useState('Ketan Auto Works, Pune (Authorized)');
  const [customGarageDetails, setCustomGarageDetails] = useState('');

  // STEP 4 State
  const [damagePhotos, setDamagePhotos] = useState<string[]>([]);
  const [licensePhotoName, setLicensePhotoName] = useState('');
  const [rcPhotoName, setRcPhotoName] = useState('');
  const [cameraLoading, setCameraLoading] = useState(false);

  // Chat Support Panel details
  const [activeChatClaim, setActiveChatClaim] = useState<Claim | null>(null);
  const [chatMessageInput, setChatMessageInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'support', text: string, time: string }>>([
    { sender: 'support', text: 'Hello Rahul! How can I assist you with your active repair work today?', time: '10:30 AM' }
  ]);

  // View claim details modal
  const [selectedViewClaim, setSelectedViewClaim] = useState<Claim | null>(null);

  const selectedPolicy = useMemo(() => {
    return policies.find(p => p.id === selectedPolicyId);
  }, [policies, selectedPolicyId]);

  // Calculations for step validation
  const isDescriptionValid = incidentDescription.replace(/\s+/g, '').length >= 50;
  const isFirRequired = incidentType === 'Theft' || incidentType === 'Vandalism';
  const isFirUploaded = !isFirRequired || !!firFileName;

  const currentMaxDate = '2026-05-26'; // Mocking current system date limit

  const handleNextStep = () => {
    if (wizardStep === 1) {
      if (!selectedPolicyId) return;
      setWizardStep(2);
    } else if (wizardStep === 2) {
      if (!isDescriptionValid) return;
      if (isFirRequired && !firFileName) return;
      setWizardStep(3);
    } else if (wizardStep === 3) {
      setWizardStep(4);
    } else if (wizardStep === 4) {
      if (damagePhotos.length < 3) return;
      if (!licensePhotoName || !rcPhotoName) return;
      setWizardStep(5);
    }
  };

  const handlePrevStep = () => {
    setWizardStep(prev => Math.max(1, prev - 1));
  };

  // Submit claim ticket
  const handleSubmitClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPolicy) return;

    const claimNo = `CLM-AMIS-${new Date().getFullYear()}-00${claims.length + 42}`;
    const formattedDate = new Date(incidentDate).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric'
    }).replace(/ /g, '-');

    const generatedClaimObj = {
      claimNo,
      policyNo: selectedPolicy.policyNo,
      plateNumber: selectedPolicy.plateNumber,
      amountClaimed: isDrivable ? 18000 : 35000,
      amountApproved: isDrivable ? 16500 : 31200,
      incidentDate: formattedDate,
      incidentType,
      description: incidentDescription,
      status: 'Initiated',
      estimatedLoss: isDrivable ? 18000 : 35000,
      currentStage: 'Filed',
      nextAction: 'Under Digital AI Verification Logs Review',
      expectedCompletion: '4-7 working days',
      timeline: [
        { title: 'Claim Intimation Received', date: 'Today', description: 'Filed digital claim ticket on client workspace.', completed: true },
        { title: 'Digital Surveyor Assigned', date: 'Analyzing', description: 'Photo analysis underway.', completed: false },
        { title: 'Garage Dispatch Order', date: 'TBA', description: 'Cashless service garage authorization pending.', completed: false }
      ]
    };

    onFileClaim(generatedClaimObj);
    setShowWizard(false);
    
    // Reset wizard variables
    setWizardStep(1);
    setSelectedPolicyId('');
    setIncidentDescription('');
    setDamagePhotos([]);
    setLicensePhotoName('');
    setRcPhotoName('');
    setCustomGarageDetails('');
  };

  // Mock Camera Click Shutter
  const triggerMockCamera = () => {
    setCameraLoading(true);
    setTimeout(() => {
      const mockCarPhotos = [
        'car_rear_dent_evidence_left.jpg',
        'bumper_scrapes_surveyor_frame.jpg',
        'car_front_quarter_impact.jpg',
        'headlight_shatter_closeup_grid.jpg'
      ];
      const nextPhoto = mockCarPhotos[damagePhotos.length % mockCarPhotos.length];
      setDamagePhotos(prev => [...prev, `${Date.now()}_${nextPhoto}`]);
      setCameraLoading(false);
    }, 1500);
  };

  const handleSupportChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessageInput.trim()) return;

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { sender: 'user' as const, text: chatMessageInput, time: timeString };
    
    setChatMessages(prev => [...prev, userMsg]);
    setChatMessageInput('');

    // Trigger AI response loop
    setTimeout(() => {
      let replyText = "Hello Rahul! Our adjuster and Ketan Auto Works Pune have verified your own damage estimate. We have cleared bumper paint clearance. Delivery is scheduled under the specified timeline!";
      if (chatMessageInput.toLowerCase().includes('engine') || chatMessageInput.toLowerCase().includes('cover')) {
        replyText = "Your Smart Protect (Comprehensive) package has active Engine lock insurance coverage. Zero depreciation rules apply with zero deductibles.";
      } else if (chatMessageInput.toLowerCase().includes('money') || chatMessageInput.toLowerCase().includes('pay') || chatMessageInput.toLowerCase().includes('claim')) {
        replyText = "Since you selected Ketan Auto Works, Pune, this claim is handled via a 100% Cashless transition. We pay the garage directly, and you only pay standard compulsory excess of ₹1,000.";
      }
      setChatMessages(prev => [...prev, {
        sender: 'support',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1200);
  };

  return (
    <div className="space-y-6 font-sans text-left">
      
      {/* HEADER BAR */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-[#0A1F5C] tracking-tight">Claims Desk Center</h2>
          <p className="text-xs text-slate-500 mt-1">Quick. Cashless. Hassle-free online payouts and direct surveyor settlement.</p>
        </div>

        {!showWizard && (
          <button
            onClick={() => setShowWizard(true)}
            className="px-5 py-2.5 bg-blue-600 hover:bg-[#1A3C8F] text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 shadow-md shadow-blue-100 cursor-pointer"
          >
            <Plus className="w-4.5 h-4.5" /> File New Claim
          </button>
        )}
      </div>

      {/* RENDER CLAIM WIZARD DRAWER PANEL */}
      {showWizard ? (
        <div className="bg-white border-2 border-blue-500/20 rounded-3xl overflow-hidden shadow-lg animate-slideUp">
          
          {/* Progress bar info */}
          <div className="bg-[#F8FAFF] border-b border-slate-100 px-6 py-4.5 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] uppercase font-black tracking-wider text-blue-600">Claim Filing Wizard</span>
              <h4 className="font-extrabold text-sm text-[#0A1F5C]">Step {wizardStep} of 5 &bull; {
                wizardStep === 1 ? 'Select Policy' :
                wizardStep === 2 ? 'Incident Details' :
                wizardStep === 3 ? 'Garage Condition' :
                wizardStep === 4 ? 'Evidentiary Uploads' : 'Verify & Submit'
              }</h4>
            </div>

            <button
              onClick={() => setShowWizard(false)}
              className="p-1.5 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full"
            >
              ✕
            </button>
          </div>

          <div className="bg-blue-600 h-1.5 transition-all duration-300" style={{ width: `${(wizardStep / 5) * 100}%` }} />

          <div className="p-6 md:p-8">
            <form onSubmit={handleSubmitClaim} className="space-y-6">

              {/* STEP 1: CHOOSE CORE POLICY */}
              {wizardStep === 1 && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="space-y-1">
                    <h5 className="font-extrabold text-[#0A1F5C] text-sm">Select Covered vehicle policy</h5>
                    <p className="text-[11px] text-slate-400">Choose from your list of active policies on Aditya Insurance to tie claim event logs.</p>
                  </div>

                  <div className="space-y-3.5">
                    {policies.filter(p => p.status === 'Active').map(p => (
                      <label 
                        key={p.id}
                        className={`p-4 border-2 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${
                          selectedPolicyId === p.id 
                            ? 'border-blue-500 bg-blue-50/20' 
                            : 'border-slate-250 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex gap-3 items-center">
                          <input
                            type="radio"
                            name="wizardPolicy"
                            checked={selectedPolicyId === p.id}
                            onChange={() => setSelectedPolicyId(p.id)}
                            className="w-4 h-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
                          />
                          <div className="space-y-0.5 text-xs text-left">
                            <span className="font-bold text-slate-800">{p.makeModel} ({p.plateNumber})</span>
                            <p className="text-[11px] text-slate-400">Policy: {p.policyNo} &bull; Valid: {p.endDate}</p>
                          </div>
                        </div>

                        <span className="text-xs font-black text-[#1A3C8F] bg-slate-100 px-2 py-0.5 rounded font-mono">
                          {p.planName}
                        </span>
                      </label>
                    ))}

                    {policies.filter(p => p.status === 'Active').length === 0 && (
                      <p className="text-xs text-slate-400 font-semibold italic text-center py-6">You have no active companion policies compatible for immediate filing.</p>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 2: INCIDENT CONTEXT */}
              {wizardStep === 2 && (
                <div className="space-y-5 animate-fadeIn">
                  <div>
                    <h5 className="font-extrabold text-[#0A1F5C] text-sm">Incident & Location Context</h5>
                    <p className="text-[11px] text-slate-400">Specify context tags, geographic marker and accident descriptions below.</p>
                  </div>

                  {/* Incident types clickable row */}
                  <div className="space-y-2">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">Incident Event Category</span>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                      {['Accident', 'Theft', 'Fire', 'Flood/Natural', 'Vandalism'].map(type => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setIncidentType(type as any)}
                          className={`p-3 rounded-xl border-2 font-bold cursor-pointer transition-all truncate ${
                            incidentType === type 
                              ? 'border-[#1A3C8F] bg-[#1A3C8F]/5 text-[#1A3C8F]' 
                              : 'border-slate-200 hover:bg-slate-50 text-slate-500'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date, location and FIR */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
                    <div className="space-y-1.5 text-left">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Date of occurrence</label>
                      <input
                        type="date"
                        max={currentMaxDate}
                        value={incidentDate}
                        onChange={(e) => setIncidentDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50 focus:border-blue-500 rounded-xl focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Geographic Location Address</label>
                      <input
                        type="text"
                        value={incidentLocation}
                        onChange={(e) => setIncidentLocation(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50 focus:border-blue-500 rounded-xl focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* SVG Mock Map Selector */}
                  <div className="space-y-2 text-left">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase">PIN LOCATION ON ACCIDENT GRID SURVEY MAP</label>
                    <div className="relative border border-slate-200 bg-[#E8F0FE] rounded-2xl h-40 overflow-hidden cursor-crosshair">
                      <svg 
                        aria-label="Interactive Map Pune"
                        className="w-full h-full"
                        onClick={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setMapCoordinates({ x: Math.round(e.clientX - rect.left), y: Math.round(e.clientY - rect.top) });
                        }}
                      >
                        {/* Map paths vectors simulated */}
                        <path d="M 0 40 Q 150 120 400 40" fill="none" stroke="#E2E8F0" strokeWidth="6" />
                        <path d="M 120 0 Q 100 100 180 200" fill="none" stroke="#CBD5E1" strokeWidth="4" />
                        <rect x="60" y="30" width="80" height="24" rx="4" fill="#FFFFFF" fillOpacity="0.8" stroke="#94A3B8" strokeWidth="0.5" />
                        <text x="66" y="44" fontSize="9" fontWeight="bold" fill="#334155">Hinjawadi IT Hub</text>
                        <rect x="220" y="90" width="90" height="24" rx="4" fill="#FFFFFF" fillOpacity="0.8" stroke="#94A3B8" strokeWidth="0.5" />
                        <text x="226" y="104" fontSize="9" fontWeight="bold" fill="#334155">Kothrud Square</text>
                        {/* Selected pin coords */}
                        <circle cx={mapCoordinates.x} cy={mapCoordinates.y} r="6" fill="#EF4444" />
                        <circle cx={mapCoordinates.x} cy={mapCoordinates.y} r="14" fill="#EF4444" fillOpacity="0.2" className="animate-ping" />
                      </svg>
                      <div className="absolute bottom-2.5 right-2.5 bg-[#0A1F5C] text-white px-2 py-1 rounded text-[9px] font-bold font-mono uppercase">
                        PIN MAP: {mapCoordinates.x}x, {mapCoordinates.y}y
                      </div>
                    </div>
                  </div>

                  {/* Context detailed description */}
                  <div className="space-y-1.5 text-left">
                    <div className="flex justify-between items-center">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Context Description (Min 50 Characters)</label>
                      <span className={`text-[10px] font-bold ${isDescriptionValid ? 'text-green-600' : 'text-red-500'}`}>
                        {incidentDescription.length} / 50 characters
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      required
                      placeholder="Explain exactly how the incident occurred. Minimally describe how collision damage was sustained (e.g. while sitting at crossroads another vehicle rear-ended bumper area due to wet roads)..."
                      className="w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50 focus:border-blue-500 rounded-xl focus:outline-none text-xs"
                      value={incidentDescription}
                      onChange={(e) => setIncidentDescription(e.target.value)}
                    />
                  </div>

                  {/* POLICE FIR IF THEFT/VANDALISM */}
                  {isFirRequired && (
                    <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 space-y-3.5 text-left text-xs text-[#0A1F5C]">
                      <div className="flex gap-2 items-center">
                        <AlertCircle className="w-5 h-5 text-amber-500" />
                        <p className="font-bold">Required Document alert: Police FIR certificate required for Theft or Vandalism claims.</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setFirFileName('POL_FIR_PUNE_984.pdf')}
                          className="px-4 py-2 bg-white border border-slate-250 hover:bg-slate-50 font-bold rounded-lg"
                        >
                          🔗 Simulate File Attachment (FIR)
                        </button>
                        <span className="font-mono text-[11px] font-bold text-slate-500">{firFileName || 'No PDF uploaded yet'}</span>
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* STEP 3: VEHICLE CONDITION & GARAGE OPTIONS */}
              {wizardStep === 3 && (
                <div className="space-y-5 animate-fadeIn">
                  <div>
                    <h5 className="font-extrabold text-[#0A1F5C] text-sm">Vehicle condition & Repair Workshop selection</h5>
                    <p className="text-[11px] text-slate-400">Let surveys categorize drivability status & assign Aditya authorized cashless repair workshop.</p>
                  </div>

                  {/* Drivability condition toggeler */}
                  <div className="p-4 border border-slate-250/70 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/55">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Vehicle Drive condition</span>
                      <p className="font-bold text-slate-700 text-xs">Is your vehicle currently in a drivable state?</p>
                    </div>

                    <div className="flex gap-1 bg-slate-200/60 p-1 rounded-xl">
                      <button
                        type="button"
                        onClick={() => setIsDrivable(true)}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          isDrivable ? 'bg-white text-green-600 shadow-sm' : 'text-slate-500'
                        }`}
                      >
                        Yes, drivable
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsDrivable(false)}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          !isDrivable ? 'bg-white text-red-500 shadow-sm' : 'text-slate-500'
                        }`}
                      >
                        No, requires towing
                      </button>
                    </div>
                  </div>

                  {/* Garage Options Select tabs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    <div 
                      onClick={() => setGarageOption('cashless')}
                      className={`p-5 rounded-2xl border-2 cursor-pointer text-left space-y-2 transition-all ${
                        garageOption === 'cashless' ? 'border-[#1A3C8F] bg-[#1A3C8F]/5' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <strong className="text-xs text-[#0A1F5C]">Cashless Network workshop</strong>
                        <span className="text-[9px] bg-green-100 text-green-800 font-extrabold px-1.5 py-0.5 rounded uppercase">Highly recommended</span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-snug">Aditya surveyor clears cost directly with the repair garage. Zero out-of-pocket payment needed.</p>
                    </div>

                    <div 
                      onClick={() => setGarageOption('reimbursement')}
                      className={`p-5 rounded-2xl border-2 cursor-pointer text-left space-y-2 transition-all ${
                        garageOption === 'reimbursement' ? 'border-[#1A3C8F] bg-[#1A3C8F]/5' : 'border-slate-200'
                      }`}
                    >
                      <strong className="text-xs text-[#0A1F5C] block">Use My Own Garage (Reimbursement)</strong>
                      <p className="text-[11px] text-slate-500 leading-snug">Enter your custom workshop details. Pay out of pocket first, submit tax receipts, retrieve refund in 10-14 days.</p>
                    </div>

                  </div>

                  {/* Workshop parameters based on selection */}
                  {garageOption === 'cashless' ? (
                    <div className="space-y-2.5 text-left">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Select nearby Cashless Workshop Location</label>
                      <div className="space-y-2">
                        {[
                          { name: 'Ketan Auto Works, Pune (Authorized)', distance: '0.8 km away', rating: '4.8 ★', address: 'Plot 4, Phase 2, Hinjawadi Rd Pune' },
                          { name: 'Balaji Tata Motors Priority Workshop', distance: '1.4 km away', rating: '4.9 ★', address: 'Sr 12, Baner Bypass Rd Pune' },
                          { name: 'Aditya Express Cashless Hub', distance: '3.1 km away', rating: '4.7 ★', address: 'Old Mumbai Pune Highway Khadki' }
                        ].map(workshop => (
                          <label 
                            key={workshop.name}
                            className={`p-3 border rounded-xl flex items-center justify-between cursor-pointer text-xs ${
                              selectedCashlessGarage === workshop.name ? 'border-blue-500 bg-blue-50/10' : 'border-slate-200'
                            }`}
                          >
                            <div className="flex gap-2 items-center">
                              <input
                                type="radio"
                                name="cashless_garages"
                                checked={selectedCashlessGarage === workshop.name}
                                onChange={() => setSelectedCashlessGarage(workshop.name)}
                                className="w-3.5 h-3.5 text-blue-600 focus:ring-blue-500 cursor-pointer"
                              />
                              <div className="space-y-0.5 text-left">
                                <span className="font-bold text-slate-800">{workshop.name}</span>
                                <p className="text-[10px] text-slate-400">{workshop.address}</p>
                              </div>
                            </div>

                            <span className="text-[10.5px] font-bold text-emerald-600">{workshop.distance} &bull; {workshop.rating}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1.5 text-left text-xs font-semibold">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Enter custom garage name and registered address</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sharma Local Multi-car, Near Petrol Pump, Pune"
                        className="w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50 focus:border-blue-500 rounded-xl focus:outline-none"
                        value={customGarageDetails}
                        onChange={(e) => setCustomGarageDetails(e.target.value)}
                      />
                    </div>
                  )}

                </div>
              )}

              {/* STEP 4: PHOTO UPLOADS */}
              {wizardStep === 4 && (
                <div className="space-y-5 animate-fadeIn">
                  <div>
                    <h5 className="font-extrabold text-[#0A1F5C] text-sm">Vehicle damages evidentiary photos</h5>
                    <p className="text-[11px] text-slate-400">Complete digitized photo survey uploader. Required min 3 damage photographs, driver's license, and vehicle registration book (RC) uploader.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Drag-n-drop damage uploader with simulated mobile camera */}
                    <div className="border-2 border-dashed border-slate-250 hover:border-blue-500/50 p-5 rounded-2xl bg-slate-50 flex flex-col justify-between items-center text-center space-y-4">
                      <div className="space-y-1">
                        <UploadCloud className="w-10 h-10 text-slate-400 mx-auto" />
                        <h6 className="text-xs font-extrabold text-slate-800">Damage Photos (Drop/Upload)</h6>
                        <p className="text-[10.5px] text-slate-400">Upload 3 to 10 pictures showing damages from multiple perspectives.</p>
                      </div>

                      <div className="text-slate-400 text-xs flex gap-2 w-full justify-center">
                        <button
                          type="button"
                          onClick={() => setDamagePhotos(prev => [...prev, `${Date.now()}_car_manual_upload.png`])}
                          className="px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded-lg text-[10px]"
                        >
                          📁 Select files
                        </button>
                        
                        <button
                          type="button"
                          disabled={cameraLoading}
                          onClick={triggerMockCamera}
                          className="px-3.5 py-1.5 bg-[#1A3C8F] hover:bg-blue-700 text-white font-bold rounded-lg text-[10px] flex items-center gap-1 cursor-pointer"
                        >
                          <Camera className="w-3.5 h-3.5" /> {cameraLoading ? 'Snapping...' : 'Simulate Camera Shutter'}
                        </button>
                      </div>

                      {/* Display snapped files */}
                      {damagePhotos.length > 0 && (
                        <div className="w-full text-left bg-white p-3 border border-slate-100 rounded-xl max-h-24 overflow-y-auto space-y-1.5">
                          <span className="block text-[8px] font-bold text-slate-400 uppercase">Uploaded damage evidence ({damagePhotos.length}):</span>
                          {damagePhotos.map((pName, idx) => (
                            <div key={idx} className="flex justify-between items-center text-[10.5px] font-mono text-slate-600 font-semibold border-b pb-1">
                              <span className="truncate max-w-[80%]">{pName.split('_')[1] || pName}</span>
                              <button 
                                onClick={() => setDamagePhotos(damagePhotos.filter((p, i) => i !== idx))}
                                className="text-red-500 hover:text-red-700 cursor-pointer"
                              >
                                Delete
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Licences and RC */}
                    <div className="space-y-4 text-xs font-semibold">
                      
                      <div className="p-4 border rounded-xl space-y-2 text-left bg-white">
                        <span className="block text-[8px] font-bold text-slate-400 uppercase">Driver License Authentication</span>
                        <div className="flex justify-between items-center">
                          <button
                            type="button"
                            onClick={() => setLicensePhotoName('LICENSE_RAHUL_SHARMA.jpg')}
                            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-[10.5px] font-bold"
                          >
                            🔗 Attach Driving License
                          </button>
                          <span className="font-mono text-[10.5px] text-slate-500">{licensePhotoName || 'No file attached'}</span>
                        </div>
                      </div>

                      <div className="p-4 border rounded-xl space-y-2 text-left bg-white">
                        <span className="block text-[8px] font-bold text-slate-400 uppercase">Vehicle Registration (RC) Authentication</span>
                        <div className="flex justify-between items-center">
                          <button
                            type="button"
                            onClick={() => setRcPhotoName('REG_CERT_SWIFT_MH12.pdf')}
                            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-[10.5px] font-bold"
                          >
                            🔗 Attach Registration copy
                          </button>
                          <span className="font-mono text-[10.5px] text-slate-500">{rcPhotoName || 'No file attached'}</span>
                        </div>
                      </div>

                    </div>

                  </div>
                </div>
              )}

              {/* STEP 5: VERIFY & SUBMIT */}
              {wizardStep === 5 && (
                <div className="space-y-5 animate-fadeIn text-xs text-left">
                  <div>
                    <h5 className="font-extrabold text-[#0A1F5C] text-sm">Review & submit claim ticket parameters</h5>
                    <p className="text-[11px] text-slate-400 font-semibold">Please review summarized contract parameters and geographic alignments prior to submission.</p>
                  </div>

                  <div className="border border-slate-200 rounded-2xl bg-slate-50/40 divide-y font-semibold">
                    <div className="grid grid-cols-2 p-3">
                      <span className="text-slate-400">Associated Policy:</span>
                      <span className="font-bold text-[#0A1F5C]">{selectedPolicy?.makeModel} &bull; {selectedPolicy?.policyNo}</span>
                    </div>
                    <div className="grid grid-cols-2 p-3">
                      <span className="text-slate-400">Incident Event tag:</span>
                      <span className="font-bold text-[#0A1F5C]">{incidentType} on {incidentDate}</span>
                    </div>
                    <div className="grid grid-cols-2 p-3">
                      <span className="text-slate-400">Accident Location:</span>
                      <span className="font-bold text-[#0A1F5C]">{incidentLocation}</span>
                    </div>
                    <div className="grid grid-cols-2 p-3">
                      <span className="text-slate-400">Drivability status:</span>
                      <span className={`font-bold ${isDrivable ? 'text-green-600' : 'text-red-500'}`}>{isDrivable ? 'Yes, Drivable' : 'No, requires direct tow crane delivery'}</span>
                    </div>
                    <div className="grid grid-cols-2 p-3">
                      <span className="text-slate-400">Disbursement Choice:</span>
                      <span className="font-bold text-blue-600">{garageOption === 'cashless' ? `Cashless Authorized at ${selectedCashlessGarage}` : `Reimbursement at custom address`}</span>
                    </div>
                    <div className="grid grid-cols-2 p-3">
                      <span className="text-slate-400">Attachments verified:</span>
                      <span className="font-bold text-green-600">Damage Photos ({damagePhotos.length}), License (OK), Registration (OK)</span>
                    </div>
                  </div>

                  <div className="bg-blue-50 text-[#1D4ED8] p-4 border border-blue-200 rounded-2xl">
                    ⚠️ By submitting this digitized record, you certify under IRDAI compliance guidelines that own damage contexts provided are accurate and free from pre-existing claim event profiles.
                  </div>
                </div>
              )}

              {/* NAVIGATION BUTTONS BAR */}
              <div className="flex justify-between items-center pt-5 border-t border-slate-100 text-xs font-bold">
                {wizardStep > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg cursor-pointer"
                  >
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {wizardStep < 5 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className={`px-5 py-2.5 text-white rounded-lg flex items-center gap-1 cursor-pointer transition-all ${
                      (wizardStep === 1 && !selectedPolicyId) || 
                      (wizardStep === 2 && (!isDescriptionValid || (isFirRequired && !firFileName))) ||
                      (wizardStep === 4 && (damagePhotos.length < 3 || !licensePhotoName || !rcPhotoName))
                        ? 'bg-slate-300 pointer-events-none'
                        : 'bg-blue-600 hover:bg-[#1A3C8F]'
                    }`}
                  >
                    Next &rarr;
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#16A34A] hover:bg-green-700 text-white font-extrabold rounded-lg cursor-pointer shadow-md"
                  >
                    Authorize & Submit Claim &larr;
                  </button>
                )}
              </div>

            </form>
          </div>

        </div>
      ) : null}

      {/* RENDER ACTIVE/HISTORIC CLAIMS */}
      {!showWizard && (
        <div className="space-y-6">
          <h3 className="font-extrabold text-base text-[#0A1F5C] tracking-tight border-b pb-2">Active Claim incident tickets</h3>
          
          <div className="space-y-5">
            {claims.map((c) => {
              const isProgressLine = c.status === 'In Progress' || c.status === 'Initiated';
              return (
                <div key={c.claimNo} className="bg-white border rounded-2xl p-5 md:p-6 space-y-4">
                  
                  {/* Title info line */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-50 pb-4">
                    <div className="text-left space-y-1">
                      <span className="text-[10px] bg-slate-100 text-blue-900 font-mono font-black px-2.5 py-0.5 rounded">
                        TICKET No: {c.claimNo}
                      </span>
                      <h4 className="font-extrabold text-[#0A1F5C] text-sm md:text-base leading-snug">
                        {c.makeModel || 'Maruti Swift Dzire'} &bull; <span className="font-mono text-slate-500">{c.plateNumber}</span>
                      </h4>
                      <p className="text-[10px] text-slate-400 font-semibold">{c.incidentType} &bull; Occurred: {c.incidentDate}</p>
                    </div>

                    <div className="text-left sm:text-right font-semibold text-xs text-slate-600">
                      <span className="block text-[8px] font-bold text-slate-400 uppercase">Estimated loss valuation</span>
                      <strong className="block text-slate-800 text-base font-black">₹{(c.amountClaimed || c.estimatedLoss || 35000).toLocaleString('en-IN')}</strong>
                      {c.amountApproved && (
                        <p className="text-[9px] text-[#16A34A] font-black uppercase mt-1">Clearing limit: ₹{c.amountApproved.toLocaleString('en-IN')}</p>
                      )}
                    </div>
                  </div>

                  {/* Claims process progress line tracker */}
                  <div className="space-y-4">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">Claim Status Tracker Timeline:</span>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-left">
                      {[
                        { title: 'Filed', done: true },
                        { title: 'Surveyed', done: true },
                        { title: 'Under Repair', done: isProgressLine },
                        { title: 'Settled', done: c.status === 'Settled' }
                      ].map((step, sIdx) => (
                        <div key={sIdx} className="p-3 bg-slate-50 border border-slate-200/50 rounded-xl relative">
                          <div className="flex justify-between items-center mb-1">
                            <span className={`text-[9px] font-black uppercase ${step.done ? 'text-green-600' : 'text-slate-400'}`}>
                              {step.done ? 'COMPLETED ✓' : 'PENDING'}
                            </span>
                          </div>
                          <h6 className="font-bold text-[#0A1F5C] text-xs">{step.title}</h6>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Status next step insights */}
                  {isProgressLine && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-b border-slate-100 py-3.5 text-xs text-[#0A1F5C] leading-snug">
                      <div>
                        <span className="block text-[8px] font-bold text-slate-400 uppercase">Incident repair shop details</span>
                        <span className="font-extrabold text-slate-700">{c.nextAction || 'Repair ongoing at Ketan Auto Works, Pune'}</span>
                      </div>
                      <div>
                        <span className="block text-[8px] font-bold text-slate-400 uppercase">Expected completed Delivery</span>
                        <span className="font-bold text-amber-600">{c.expectedCompletion || '3-5 working days'}</span>
                      </div>
                      <div>
                        <span className="block text-[8px] font-bold text-slate-400 uppercase">Survey clear amount</span>
                        <span className="font-black text-rose-600">₹{(c.amountApproved || 31200).toLocaleString('en-IN')} Cashless Authorized</span>
                      </div>
                    </div>
                  )}

                  {/* Core interaction controls: Chat support / upload evidence / details */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1 flex-row text-xs font-bold text-[#1A3C8F]">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedViewClaim(c)}
                        className="px-3.5 py-2 hover:bg-slate-100 text-slate-600 border border-slate-200 rounded-lg flex items-center gap-1 cursor-pointer"
                        type="button"
                      >
                        <Eye className="w-4 h-4 text-slate-500" /> View Details
                      </button>

                      <button
                        onClick={() => setActiveChatClaim(c)}
                        className="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-[#1D4ED8] border border-blue-200/60 rounded-lg flex items-center gap-1.5 cursor-pointer"
                        type="button"
                      >
                        <MessageSquare className="w-4 h-4 text-[#1D4ED8]" /> Chat with Support
                      </button>
                    </div>

                    <button
                      onClick={() => alert(`Simulated file uploaded successful to claim uploader folder ticket ${c.claimNo}.`)}
                      className="px-3.5 py-2 bg-[#F8FAFF] border border-slate-200 hover:border-[#1A3C8F] text-slate-500 hover:text-slate-800 rounded-lg cursor-pointer"
                      type="button"
                    >
                      + Upload More Photos
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUPPORT CHAT DRAWER PANEL OVERLAY */}
      {activeChatClaim && (
        <div className="fixed inset-0 bg-[#0A1F5C]/60 backdrop-blur-xs flex justify-end z-[1050]">
          <div className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl animate-slideUp">
            
            {/* Header */}
            <div className="bg-[#1A3C8F] text-white p-5 flex justify-between items-center">
              <div className="text-left">
                <span className="text-[10px] uppercase font-black text-blue-200">Aditya digital checkers assistance</span>
                <h4 className="font-bold text-sm tracking-tight flex items-center gap-1.5">
                  <MessageSquare className="w-4.5 h-4.5" /> Chat Room: #{activeChatClaim.claimNo}
                </h4>
              </div>

              <button
                onClick={() => setActiveChatClaim(null)}
                className="w-8 h-8 rounded-full hover:bg-white/10 text-white flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50">
              {chatMessages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex flex-col text-xs max-w-[80%] ${
                    msg.sender === 'user' ? 'ml-auto text-right items-end' : 'text-left items-start'
                  }`}
                >
                  <div className={`p-3.5 rounded-2xl leading-relaxed text-xs ${
                    msg.sender === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-800 rounded-tl-none border border-slate-100 shadow-xs'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[9px] font-bold text-slate-450 mt-1 font-mono uppercase">{msg.time} &bull; {msg.sender === 'user' ? 'Rahul' : 'Agent Aditi'}</span>
                </div>
              ))}
            </div>

            {/* Field input */}
            <form onSubmit={handleSupportChatSend} className="p-4 border-t border-slate-200 flex gap-2">
              <input
                type="text"
                placeholder="Ask about covers, excess deductibles, payouts..."
                required
                className="flex-1 px-4 py-2.5 border rounded-xl focus:outline-none focus:border-blue-600 text-xs text-slate-800"
                value={chatMessageInput}
                onChange={(e) => setChatMessageInput(e.target.value)}
              />
              <button
                type="submit"
                className="px-4 bg-[#1A3C8F] text-white rounded-xl flex items-center justify-center cursor-pointer hover:bg-blue-700"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>
        </div>
      )}

      {/* FULL RECORD MODAL VIEW */}
      {selectedViewClaim && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-[1060]">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto overflow-x-hidden p-6 text-left relative shadow-2xl">
            <button 
              onClick={() => setSelectedViewClaim(null)} 
              className="absolute right-4 top-4 hover:bg-slate-100 p-1 rounded-full cursor-pointer text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-extrabold text-lg text-[#0A1F5C] border-b pb-2 mb-4 tracking-tight">Claim Ticket specifications</h3>
            
            <div className="space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-2">
                <span className="text-slate-450">Claim Number:</span>
                <span className="text-slate-800 font-mono font-black">{selectedViewClaim.claimNo}</span>
              </div>
              <div className="grid grid-cols-2">
                <span className="text-slate-455">Plate Number:</span>
                <span className="text-slate-850 font-black">{selectedViewClaim.plateNumber}</span>
              </div>
              <div className="grid grid-cols-2">
                <span className="text-slate-455">Incident Occurred:</span>
                <span className="text-slate-850">{selectedViewClaim.incidentDate}</span>
              </div>
              <div className="grid grid-cols-2">
                <span className="text-slate-455">Category:</span>
                <span className="text-slate-850">{selectedViewClaim.incidentType}</span>
              </div>
              <div className="grid grid-cols-2">
                <span className="text-slate-455">Registered Location:</span>
                <span className="text-slate-450 font-medium">{selectedViewClaim.description}</span>
              </div>
              <div className="grid grid-cols-2">
                <span className="text-slate-455">Disbursement Stage:</span>
                <span className="text-rose-600 font-bold">{selectedViewClaim.currentStage || 'Authorized Repair'}</span>
              </div>

              <div className="bg-slate-50 rounded-xl p-3 border leading-relaxed text-[11px] text-slate-500">
                📄 Verified Attachments: Damage_Car_Accident_Photo_Set.jpg, DRIVING_LICENSE_RAHUL.pdf, CAR_RC_PUNE_VERIFIED.pdf are secured.
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
