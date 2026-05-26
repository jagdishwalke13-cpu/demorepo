/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { ArrowLeft, Clock, Table, Grid, Plus, Check, ShieldAlert, FileText, Download, Calendar, User, Eye, MapPin, Search } from 'lucide-react';
import { Policy, Claim } from '../../types';

interface PolicyDetailProps {
  policy: Policy;
  claims: Claim[];
  onBackToList: () => void;
  onRenewPolicy: (policyId: string) => void;
}

export const PolicyDetail: React.FC<PolicyDetailProps> = ({
  policy,
  claims,
  onBackToList,
  onRenewPolicy
}) => {
  // Tabs: 'overview' | 'coverages' | 'addons' | 'claims' | 'documents'
  const [activeTab, setActiveTab] = useState<'overview' | 'coverages' | 'addons' | 'claims' | 'documents'>('overview');

  // Days remaining calculation
  const daysRemaining = useMemo(() => {
    try {
      const today = new Date('2026-05-26'); // Simulated client current date or system date context
      const endParts = policy.endDate.split('-'); // DD-MM-YYYY or similar
      let dateString = policy.endDate;
      if (endParts.length === 3) {
        // Safe parser for Indian dates e.g. "14-Mar-2025" or "14-03-2025"
        const months: Record<string, string> = {
          'jan': '01', 'feb': '02', 'mar': '03', 'apr': '04', 'may': '05', 'jun': '06',
          'jul': '07', 'aug': '08', 'sep': '09', 'oct': '10', 'nov': '11', 'dec': '12'
        };
        const mPart = endParts[1].toLowerCase().slice(0, 3);
        const monthNum = months[mPart] || endParts[1];
        dateString = `${endParts[2]}-${monthNum}-${endParts[0]}`;
      }
      const expiry = new Date(dateString);
      const diffTime = expiry.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    } catch {
      return 23; // fallback default
    }
  }, [policy.endDate]);

  // Premium breakdown
  const premiumBreakdown = useMemo(() => {
    const total = policy.premiumPaid;
    const gstRate = 0.18;
    const base = Math.round(total / (1 + gstRate));
    const gstValue = total - base;
    return {
      base,
      gst: gstValue,
      total
    };
  }, [policy.premiumPaid]);

  const relatedClaims = useMemo(() => {
    return claims.filter(c => c.policyNo === policy.policyNo || c.plateNumber === policy.plateNumber);
  }, [claims, policy.policyNo, policy.plateNumber]);

  return (
    <div className="space-y-6 font-sans text-left">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-5">
        <button
          onClick={onBackToList}
          className="flex items-center gap-2 text-xs font-black text-blue-600 hover:text-blue-800 transition-colors uppercase cursor-pointer"
        >
          <ArrowLeft className="w-4.5 h-4.5" /> Back to Policy List
        </button>

        <div className="flex items-center gap-2.5">
          <span className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full ${
            policy.status === 'Active' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'
          }`}>
            {policy.status}
          </span>
          <span className="text-xs text-slate-400 font-bold font-mono">
            CONTRACT ID: {policy.policyNo}
          </span>
        </div>
      </div>

      {/* POLICY MAIN CAROUSEL LABEL */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm">
        <div className="space-y-2">
          <span className="text-[10px] uppercase font-extrabold tracking-wider bg-slate-100 text-[#0A1F5C] px-2.5 py-1 rounded">
            {policy.plateNumber}
          </span>
          <h1 className="text-2xl font-black text-[#0A1F5C] tracking-tight">
            {policy.makeModel}
          </h1>
          <p className="text-xs font-semibold text-slate-500">
            Registered Owner: {policy.ownerName} &bull; Policy Cover: {policy.planName}
          </p>
        </div>

        {daysRemaining > 0 && daysRemaining <= 30 && (
          <div className="bg-orange-50 text-orange-700 p-4 border border-orange-200 rounded-2xl max-w-sm flex gap-3.5">
            <Clock className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5 animate-pulse" />
            <div className="space-y-1 text-xs font-semibold">
              <p className="font-extrabold">Policy Expiration Impending</p>
              <p className="text-[11px] text-orange-600">This policy expires in {daysRemaining} days (on {policy.endDate}). Click below for instant renewal.</p>
              <button 
                onClick={() => onRenewPolicy(policy.id)} 
                className="mt-2 text-xs font-black text-orange-850 hover:underline cursor-pointer"
              >
                Renew Contract Now &larr;
              </button>
            </div>
          </div>
        )}
      </div>

      {/* HORIZONTAL PAGE NAV TABS */}
      <div className="flex border-b border-slate-100 overflow-x-auto gap-2 select-none">
        {([
          { id: 'overview', label: 'Overview' },
          { id: 'coverages', label: 'Coverage Details' },
          { id: 'addons', label: 'Active Add-ons' },
          { id: 'claims', label: 'Claim Records' },
          { id: 'documents', label: 'Documents Vault' }
        ] as const).map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 text-xs font-black border-b-2 tracking-wide transition-all whitespace-nowrap cursor-pointer ${
              activeTab === tab.id 
                ? 'border-[#1A3C8F] text-[#1A3C8F] font-black' 
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB CONTENT HOUSER */}
      <div className="bg-white border border-slate-250/65 rounded-3xl p-6">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Vehicle Information */}
              <div className="space-y-4 text-left">
                <h4 className="font-extrabold text-sm text-[#0A1F5C] border-b pb-2">Vehicle Specifications</h4>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-slate-50">
                    <span className="text-slate-400 font-bold">Brand Make</span>
                    <span className="font-extrabold text-slate-700">{policy.makeModel.split(' ')[0]}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-50">
                    <span className="text-slate-400 font-bold">Model and Trim</span>
                    <span className="font-extrabold text-slate-700">{policy.makeModel}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-50">
                    <span className="text-slate-400 font-bold">Plate Number</span>
                    <span className="font-mono font-black text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded text-[11px]">{policy.plateNumber}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-50">
                    <span className="text-slate-400 font-bold">Manufacturing Year</span>
                    <span className="font-extrabold text-[#0A1F5C]">2019-2023 (Simulated)</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-400 font-bold">Fuel Type Spec</span>
                    <span className="font-extrabold text-slate-700">Petrol / Diesel</span>
                  </div>
                </div>
              </div>

              {/* Policy Term Details */}
              <div className="space-y-4 text-left">
                <h4 className="font-extrabold text-sm text-[#0A1F5C] border-b pb-2">Policy Terms Information</h4>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-slate-50">
                    <span className="text-slate-400 font-bold">Policy Holder Name</span>
                    <span className="font-extrabold text-slate-700">{policy.ownerName}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-50">
                    <span className="text-slate-400 font-bold">Policy Start Date</span>
                    <span className="font-semibold text-slate-700 font-mono">{policy.startDate}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-50">
                    <span className="text-slate-400 font-bold">Policy Expiry Date</span>
                    <span className="font-semibold text-slate-700 font-mono">{policy.endDate}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-50">
                    <span className="text-slate-400 font-bold">Insurance coverage tier</span>
                    <span className="font-extrabold text-blue-600">{policy.planName}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-400 font-bold">Inforce Status</span>
                    <span className="font-extrabold text-emerald-600 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" /> Valid License
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* PREMIUM GST ACCOUNT BREAKDOWN */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
              <h4 className="font-black text-xs text-[#0A1F5C] uppercase tracking-wider mb-3">Premium breakdown (with GST)</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-left">
                
                <div className="bg-white p-3.5 border border-slate-100 rounded-xl space-y-1">
                  <span className="text-slate-400 font-bold">Base Premium:</span>
                  <p className="text-sm font-black text-slate-800">₹{premiumBreakdown.base.toLocaleString('en-IN')}</p>
                </div>

                <div className="bg-white p-3.5 border border-slate-100 rounded-xl space-y-1">
                  <span className="text-slate-400 font-bold">GST Subordinate (18%):</span>
                  <p className="text-sm font-black text-slate-800">₹{premiumBreakdown.gst.toLocaleString('en-IN')}</p>
                </div>

                <div className="bg-[#1A3C8F]/5 p-3.5 border border-[#1A3C8F]/20 rounded-xl space-y-1">
                  <span className="text-[#1A3C8F] font-bold">Consolidated Premium Paid:</span>
                  <p className="text-base font-extrabold text-[#1A3C8F]">₹{premiumBreakdown.total.toLocaleString('en-IN')}</p>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* COVERAGE DETAILS TAB */}
        {activeTab === 'coverages' && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div>
              <h4 className="font-extrabold text-sm text-[#0A1F5C]">Included Comprehensive Insured Protections</h4>
              <p className="text-xs text-slate-400 mt-0.5">Summary of protection terms valid under this legal contract.</p>
            </div>

            <div className="border rounded-2xl overflow-hidden font-semibold text-xs">
              <table className="w-full text-left">
                <thead className="bg-[#F8FAFF]">
                  <tr className="border-b">
                    <th className="p-4 font-extrabold text-[#0A1F5C]">Coverage Tier Area</th>
                    <th className="p-4 font-extrabold text-[#0A1F5C]">Status Verification</th>
                    <th className="p-4 font-extrabold text-[#0A1F5C]">Payout Cap Limit</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-slate-700">
                  <tr className="hover:bg-slate-50">
                    <td className="p-4 font-bold">Own Damage Protection</td>
                    <td className="p-4 text-emerald-600 flex items-center gap-1.5 font-bold"><Check className="w-4 h-4" /> Included</td>
                    <td className="p-4 font-mono">IDV sum insured</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-4 font-bold">Mandated Third Party Liability</td>
                    <td className="p-4 text-emerald-600 flex items-center gap-1.5 font-bold"><Check className="w-4 h-4" /> Included</td>
                    <td className="p-4 font-mono">Unlimited (Personal Injury)</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-4 font-bold">Zero Depreciation Coverage</td>
                    <td className="p-4 text-emerald-600 flex items-center gap-1.5 font-bold">
                      {policy.planName.toLowerCase().includes('comprehensive') ? (
                        <>
                          <Check className="w-4 h-4" /> Added
                        </>
                      ) : (
                        <span className="text-slate-400">Excluded</span>
                      )}
                    </td>
                    <td className="p-4 font-mono">100% bumper payouts</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-4 font-bold">Personal Accident Cover (PA)</td>
                    <td className="p-4 text-emerald-600 flex items-center gap-1.5 font-bold"><Check className="w-4 h-4" /> Active</td>
                    <td className="p-4 font-mono">₹15.00 Lakh Cover Limit</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-4 font-bold">Engine & hydrostatic lock protection</td>
                    <td className="p-4 text-emerald-600 flex items-center gap-1.5 font-bold">
                      {policy.planName.toLowerCase().includes('comprehensive') ? (
                        <>
                          <Check className="w-4 h-4" /> Added
                        </>
                      ) : (
                        <span className="text-slate-400">Excluded</span>
                      )}
                    </td>
                    <td className="p-4 font-mono">Repairs authorized</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-4 font-bold">Cashless Network Garages access</td>
                    <td className="p-4 text-emerald-600 flex items-center gap-1.5 font-bold"><Check className="w-4 h-4" /> Nationwide</td>
                    <td className="p-4 font-mono">4,200+ priority workshops</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* EXCLUSIONS INFO */}
            <div className="bg-red-50 text-red-700/80 p-4 border border-red-100 rounded-2xl space-y-1.5">
              <h5 className="font-extrabold text-xs text-red-800 tracking-tight">🚫 STRICT CONTRACT EXCLUSIONS:</h5>
              <p className="text-[11px] leading-relaxed">
                Standard insurance contracts exclude: (1) Act of illegal/unlicensed driving, (2) Operation under chemical intoxication/influence, (3) Utilization for commercial racing/competitions, (4) Direct radioactive weapon damage, and (5) Consequential damage not declared to surveyor immediately within 48 Hours.
              </p>
            </div>
          </div>
        )}

        {/* ADD-ONS TAB */}
        {activeTab === 'addons' && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div>
              <h4 className="font-extrabold text-sm text-[#0A1F5C]">Active Comprehensive Contract Add-ons</h4>
              <p className="text-xs text-slate-400 mt-0.5">Optional features pre-selected during insurance premium calculation.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Zero Depreciation Shield', desc: 'Guarantees 100% replacement reimbursement of rubber, glass, and fiber elements with zero out of pocket expense.', active: policy.planName.toLowerCase().includes('comprehensive') },
                { title: 'Consumables Cover', desc: 'Waives charges for engine fluids, grease, oils, washers, and bolts consumed during claim repair periods.', active: policy.planName.toLowerCase().includes('comprehensive') },
                { title: 'Engine Security Layer', desc: 'Shields gearboxes and combustion engines against water inundation, sub-critical oil leaks, or piston locks.', active: policy.planName.toLowerCase().includes('comprehensive') },
                { title: '24/7 Roadside Rescue Assistance (RSA)', desc: 'Instant dispatch of locksmiths, fuel can service, tire puncture repair, and crane towing up to 50 Kilometers.', active: true },
                { title: 'Personal Accident Cover of Individual', desc: 'Legally mandated ₹15 Lakhs financial compensation for owner-driver in case of unforeseen incident on roads.', active: true }
              ].map((addon, index) => (
                <div 
                  key={index} 
                  className={`p-4 border rounded-2xl flex gap-3.5 ${
                    addon.active ? 'bg-slate-50 border-slate-250/70' : 'bg-slate-50/20 border-slate-100 opacity-50'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    addon.active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <Check className="w-4 h-4 font-black" />
                  </div>
                  <div className="space-y-1 text-xs">
                    <span className="font-extrabold text-[#0A1F5C]">{addon.title}</span>
                    <p className="text-[11px] text-slate-500 leading-snug">{addon.desc}</p>
                    <span className="block text-[9px] font-bold text-emerald-600 mt-1 uppercase">
                      {addon.active ? '✓ ACTIVE IN CONTRACT' : '× EXCLUDED'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CLAIM HISTORY TAB */}
        {activeTab === 'claims' && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div>
              <h4 className="font-extrabold text-sm text-[#0A1F5C]">Associated Insured Claims Records</h4>
              <p className="text-xs text-slate-400 mt-0.5">Ongoing and historic incidents filed against this vehicle plate.</p>
            </div>

            {relatedClaims.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 rounded-2xl space-y-2">
                <p className="text-xs text-slate-400 font-bold">No claim events recorded for this contract period.</p>
                <p className="text-[11px] text-slate-400">Safely operate with 100% No Claim Bonus (NCB) accrued!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {relatedClaims.map(c => (
                  <div key={c.claimNo} className="border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-blue-200">
                    <div className="space-y-1 text-xs">
                      <div className="flex gap-2 items-center">
                        <strong className="text-slate-800 font-mono">{c.claimNo}</strong>
                        <span className={`text-[9px] px-2 py-0.5 rounded uppercase font-black tracking-wide ${
                          c.status === 'Settled' || c.status === 'Approved' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                        }`}>
                          {c.status}
                        </span>
                      </div>
                      <p className="text-slate-500 font-semibold">{c.incidentType} &bull; Filed: {c.incidentDate}</p>
                      <p className="text-[11.5px] text-slate-400 italic font-medium">"{c.description}"</p>
                    </div>

                    <div className="text-left sm:text-right text-xs">
                      <span className="block text-[8px] font-bold text-slate-400 uppercase">Settled disbursement</span>
                      <strong className="block text-emerald-600 font-black text-sm">₹{c.amountClaimed.toLocaleString('en-IN')}</strong>
                      <span className="block text-[9px] text-[#1D4ED8] font-bold font-mono uppercase mt-1">2 months ago</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* DOCUMENTS TAB */}
        {activeTab === 'documents' && (
          <div className="space-y-6 text-left animate-fadeIn">
            <div>
              <h4 className="font-extrabold text-sm text-[#0A1F5C]">Legal Policy Documents Hub</h4>
              <p className="text-xs text-slate-400 mt-0.5">Retrieve certified copies of contracts and payment statements.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
              {[
                { name: `Policy_Bond_Document_${policy.plateNumber}.pdf`, desc: 'Certified policy document with complete legal coverages and conditions.', label: 'Policy PDF File' },
                { name: `Premium_Tax_Receipt_${policy.plateNumber}.pdf`, desc: 'Tax invoice with 18% GST bifurcation eligible for corporate deduction claims.', label: 'Premium Receipt' },
                { name: `Certificate_of_Insurance_Form51.pdf`, desc: 'Legally required vehicle coverage certificate verifiable by India Traffic Police.', label: 'Insurance Certificate' },
                { name: 'Sovereign_KYC_Registration_Copy.pdf', desc: 'Secure DigiLocker/UIDAI authentication credentials used to bind state insurance.', label: 'KYC Document' }
              ].map((doc, i) => (
                <div key={i} className="p-4 border rounded-2xl flex justify-between items-center bg-slate-50 hover:bg-white hover:border-[#1A3C8F]/30 transition-all">
                  <div className="space-y-1 max-w-[70%]">
                    <span className="inline-block text-[9px] px-1.5 bg-gray-100 text-gray-500 font-bold uppercase tracking-wider rounded mb-1">{doc.label}</span>
                    <h5 className="font-mono text-slate-800 break-all text-xs font-bold">{doc.name}</h5>
                    <p className="text-[10px] text-slate-400 font-medium leading-relaxed">{doc.desc}</p>
                  </div>

                  {doc.label.includes('KYC') ? (
                    <button
                      onClick={() => alert(`Opening secure UIDAI KYC digital viewer for file ${doc.name}.`)}
                      className="px-3.5 h-8 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg cursor-pointer text-[11px]"
                      type="button"
                    >
                      View Link
                    </button>
                  ) : (
                    <button
                      onClick={() => alert(`Mock file ${doc.name} successfully pushed to browser download queue.`)}
                      className="px-3.5 h-8 bg-[#1A3C8F] hover:bg-blue-600 text-white font-extrabold rounded-lg flex items-center gap-1 cursor-pointer text-[11px]"
                      type="button"
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
