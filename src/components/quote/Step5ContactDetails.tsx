/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Mail, Phone, User, Calendar, Heart, ShieldAlert, BadgeInfo } from 'lucide-react';

interface Step5ContactDetailsProps {
  contactName: string;
  setContactName: (n: string) => void;
  contactPhone: string;
  setContactPhone: (p: string) => void;
  contactEmail: string;
  setContactEmail: (e: string) => void;
  // DOB & nominee features
  dob: string;
  setDob: (d: string) => void;
  nomineeName: string;
  setNomineeName: (n: string) => void;
  nomineeRelation: string;
  setNomineeRelation: (r: string) => void;
  // Deliveries options
  deliverEmail: boolean;
  setDeliverEmail: (b: boolean) => void;
  deliverWhatsapp: boolean;
  setDeliverWhatsapp: (b: boolean) => void;
  deliverPost: boolean;
  setDeliverPost: (b: boolean) => void;
  // App contexts
  prefillUser: any;
  onBack: () => void;
  onNext: () => void;
}

export const Step5ContactDetails: React.FC<Step5ContactDetailsProps> = ({
  contactName,
  setContactName,
  contactPhone,
  setContactPhone,
  contactEmail,
  setContactEmail,
  dob,
  setDob,
  nomineeName,
  setNomineeName,
  nomineeRelation,
  setNomineeRelation,
  deliverEmail,
  setDeliverEmail,
  deliverWhatsapp,
  setDeliverWhatsapp,
  deliverPost,
  setDeliverPost,
  prefillUser,
  onBack,
  onNext
}) => {
  const [ageWarning, setAgeWarning] = useState<string | null>(null);

  // Sync with logged in user if empty
  useEffect(() => {
    if (prefillUser) {
      if (!contactName) setContactName(prefillUser.name);
      if (!contactPhone) setContactPhone(prefillUser.phone);
      if (!contactEmail) setContactEmail(prefillUser.email);
    }
  }, [prefillUser]);

  // Handle live DOB change to enforce IRDAI vehicle age guidelines
  const handleDOBChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value;
    setDob(newVal);

    if (!newVal) {
      setAgeWarning(null);
      return;
    }

    const birthDate = new Date(newVal);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    if (age < 18) {
      setAgeWarning('Applicant age is less than 18 years. Owner-drivers are legally required to be 18+ to validate personal accident protective covers under IRDAI guidelines.');
    } else if (age > 70) {
      setAgeWarning('Applicant age exceeds 70 years. Special terms, medical reports, or loading charges might be applicable to final policy premiums.');
    } else {
      setAgeWarning(null);
    }
  };

  const isFormValid = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/; // simple 10 digit Indian cellular scale
    
    const cleanPhone = contactPhone.replace(/[^0-9]/g, '').slice(-10);

    return (
      contactName.trim().length >= 3 &&
      emailRegex.test(contactEmail) &&
      cleanPhone.length === 10 &&
      dob !== '' &&
      nomineeName.trim().length >= 2 &&
      nomineeRelation !== '' &&
      (deliverEmail || deliverWhatsapp || deliverPost)
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xl p-6 sm:p-10 max-w-3xl mx-auto font-sans">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-black text-[#0A1F5C] tracking-tight">
          Where should we send your policy?
        </h2>
        <p className="text-slate-500 mt-2 text-sm sm:text-base">
          Secure. Private. <strong>🔒 No spam ever.</strong> All credential documents generated are IRDAI compliant.
        </p>
      </div>

      <div className="space-y-6">
        
        {/* SECTION A: POLICY HOLDER OWNER INFO */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase text-[#1A3C8F] tracking-widest border-b border-slate-200 pb-1.5">
            Owner Profile Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-extrabold text-[#0A1F5C] uppercase tracking-wide mb-1">
                Owner Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Rahul Sharma"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full h-10 pl-9 pr-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 font-semibold text-xs text-slate-800"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-extrabold text-[#0A1F5C] uppercase tracking-wide mb-1">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  placeholder="rahul.sharma@gmail.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full h-10 pl-9 pr-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 font-semibold text-xs text-slate-800"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone Mobile */}
            <div>
              <label className="block text-xs font-extrabold text-[#0A1F5C] uppercase tracking-wide mb-1">
                Mobile Number *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="tel"
                  placeholder="9876543210 (10-Digit standard)"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full h-10 pl-9 pr-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-xs text-slate-800"
                />
              </div>
            </div>

            {/* Date Of Birth */}
            <div>
              <label className="block text-xs font-extrabold text-[#0A1F5C] uppercase tracking-wide mb-1">
                Date Of Birth *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="date"
                  value={dob}
                  onChange={handleDOBChange}
                  className="w-full h-10 pl-9 pr-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-xs text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Age restriction warning alert banner */}
          {ageWarning && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex gap-2">
              <ShieldAlert className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-[10px] text-red-600 font-semibold leading-normal">
                <strong>Age Warning:</strong> {ageWarning}
              </p>
            </div>
          )}
        </div>

        {/* SECTION B: NOMINEE SPECS */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase text-[#1A3C8F] tracking-widest border-b border-slate-200 pb-1.5">
            Nominee Details (For Accidental Claims)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Nominee Name */}
            <div>
              <label className="block text-xs font-extrabold text-[#0A1F5C] uppercase tracking-wide mb-1">
                Nominee Full Name *
              </label>
              <div className="relative">
                <Heart className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="e.g. Sneh Lata Sharma"
                  value={nomineeName}
                  onChange={(e) => setNomineeName(e.target.value)}
                  className="w-full h-10 pl-9 pr-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 font-semibold text-xs text-slate-800"
                />
              </div>
            </div>

            {/* Nominee Relation */}
            <div>
              <label className="block text-xs font-extrabold text-[#0A1F5C] uppercase tracking-wide mb-1">
                Nominee Relationship *
              </label>
              <select
                value={nomineeRelation}
                onChange={(e) => setNomineeRelation(e.target.value)}
                className="w-full h-10 px-3 border border-slate-300 rounded-xl focus:ring-1 focus:ring-blue-500 focus:outline-none font-bold text-xs text-slate-700"
              >
                <option value="">-- Choose Relation --</option>
                <option value="Spouse">Spouse (Wife/Husband)</option>
                <option value="Parent">Parent (Father/Mother)</option>
                <option value="Child">Child (Son/Daughter)</option>
                <option value="Sibling">Sibling (Brother/Sister)</option>
                <option value="Other">Other Family Relation</option>
              </select>
            </div>
          </div>
        </div>

        {/* SECTION C: POLICY DISPATCH CHANNELS */}
        <div className="space-y-3">
          <h4 className="text-xs font-black uppercase text-[#1A3C8F] tracking-widest border-b border-slate-200 pb-1.5">
            Instant Delivery Preferences
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Email policy PDF */}
            <div
              onClick={() => setDeliverEmail(!deliverEmail)}
              className={`p-3 border rounded-xl flex items-center justify-between cursor-pointer select-none transition-all ${
                deliverEmail ? 'border-blue-600 bg-blue-50/15' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={deliverEmail}
                  onChange={() => {}} // handled by parent onClick
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-xs font-bold text-slate-700">Email Policy PDF</span>
              </div>
              <span className="text-[9px] font-black text-green-600 uppercase">FREE</span>
            </div>

            {/* WhatsApp dispatch */}
            <div
              onClick={() => setDeliverWhatsapp(!deliverWhatsapp)}
              className={`p-3 border rounded-xl flex items-center justify-between cursor-pointer select-none transition-all ${
                deliverWhatsapp ? 'border-blue-600 bg-blue-50/15' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={deliverWhatsapp}
                  onChange={() => {}} // handled by parent onClick
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-xs font-bold text-slate-700">WhatsApp Copy</span>
              </div>
              <span className="text-[9px] font-black text-green-600 uppercase">FREE</span>
            </div>

            {/* Posted physical copy */}
            <div
              onClick={() => setDeliverPost(!deliverPost)}
              className={`p-3 border rounded-xl flex items-center justify-between cursor-pointer select-none transition-all ${
                deliverPost ? 'border-blue-600 bg-blue-50/15 animate-none' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={deliverPost}
                  onChange={() => {}} // handled by parent onClick
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-xs font-bold text-slate-700">Physical Hardcopy</span>
              </div>
              <span className="text-[10px] text-slate-500 font-extrabold">+ ₹50</span>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER CONTROLLERS */}
      <div className="flex justify-between items-center pt-8 border-t border-slate-100 mt-8">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 text-slate-500 hover:text-slate-800 font-black text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={!isFormValid()}
          className="bg-gradient-to-r from-[#1A3C8F] to-[#0A1F5C] hover:from-blue-800 hover:to-indigo-900 disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 py-3 px-8 rounded-xl font-bold text-white shadow-lg disabled:shadow-none flex items-center gap-2 transition-all relative text-sm group"
        >
          <span>Calculate Quotes →</span>
        </button>
      </div>

      <div className="mt-4 text-center">
        <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 font-bold justify-center">
          <BadgeInfo className="w-3.5 h-3.5" />
          We keep your coordinates encrypted. Zero spam guarantee verified by Aditya Insurance.
        </span>
      </div>
    </div>
  );
};
