/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, HelpCircle, Flame, Droplets, Info } from 'lucide-react';

interface Step4AddonsProps {
  vehicleType: '2wheeler' | '4wheeler' | 'commercial';
  coverageType: 'comprehensive' | 'third_party' | 'own_damage';
  city: string;
  adjustedIDV: number;
  addons: Record<string, boolean>;
  setAddons: (u: (prev: Record<string, boolean>) => Record<string, boolean>) => void;
  onBack: () => void;
  onNext: () => void;
}

export const Step4Addons: React.FC<Step4AddonsProps> = ({
  vehicleType,
  coverageType,
  city,
  adjustedIDV,
  addons,
  setAddons,
  onBack,
  onNext
}) => {
  const isTPOnly = coverageType === 'third_party';

  // State-wide/City-wide local warning (Mumbai, Pune, Kolkata, Chennai features high rainfall monsoon zones in India)
  const isMonsoonProne = city.toLowerCase().includes('mumbai') || 
                          city.toLowerCase().includes('pune') || 
                          city.toLowerCase().includes('kolkata') ||
                          city.toLowerCase().includes('chennai');

  // Compute pricing of each addon based on vehicle properties
  const getAddonPrice = (id: string) => {
    const isBike = vehicleType === '2wheeler';
    const isTruck = vehicleType === 'commercial';

    switch (id) {
      case 'zeroDepreciation':
        return isBike ? 350 : isTruck ? 3200 : Math.round(adjustedIDV * 0.0035);
      case 'roadsideAssistance':
        return isBike ? 149 : isTruck ? 899 : 499;
      case 'engineProtection':
        return isBike ? 199 : isTruck ? 2200 : Math.round(adjustedIDV * 0.0016);
      case 'personalAccidentCoverSelf':
        return 375; // standard legal PA flat rate
      case 'personalAccidentCoverPassengers':
        return isBike ? 150 : isTruck ? 600 : 450;
      case 'windshieldProtection':
        return isBike ? 99 : isTruck ? 699 : 399;
      case 'electronicCircuitCover':
        return isBike ? 129 : isTruck ? 699 : 499;
      case 'keyReplacement':
        return isBike ? 99 : isTruck ? 399 : 299;
      case 'returnToInvoice':
        return isBike ? 250 : isTruck ? 2500 : Math.round(adjustedIDV * 0.0022);
      case 'consumablesCover':
        return isBike ? 149 : isTruck ? 1100 : 699;
      case 'dailyAllowance':
        return isBike ? 119 : isTruck ? 999 : 499;
      default:
        return 200;
    }
  };

  const activeAddonsList = [
    {
      id: 'zeroDepreciation',
      title: 'Zero Depreciation Cover 🛡️',
      category: 'Highly Recommended',
      desc: 'Bumper-to-bumper 100% payouts on plastic, fiber & metal repairs. Discard standard depreciation deductions entirely.',
      highlight: true
    },
    {
      id: 'roadsideAssistance',
      title: 'Roadside Towing & Flat Tire Help 🚗',
      category: 'Highly Recommended',
      desc: '24/7 priority emergency towing, flat-tire recovery, fuel delivery, battery jumpstarts, and car key unlock services anywhere.'
    },
    {
      id: 'engineProtection',
      title: 'Engine & Gearbox Protective Shield 🔧',
      category: 'Highly Recommended',
      desc: 'Protects against hydro-static lock (water ingress damages) or lubricating oil leakage. Vital for waterlogged areas!'
    },
    {
      id: 'personalAccidentCoverSelf',
      title: 'Personal Accident Cover (Owner-Driver) 🏥',
      category: 'Standard Protection',
      desc: 'Government mandated ₹15 Lakhs financial payout shield covering permanent disability, severe injuries, or accidental death.'
    },
    {
      id: 'personalAccidentCoverPassengers',
      title: 'Passenger PA Protective Cover 👨👩👧',
      category: 'Standard Protection',
      desc: 'Covers co-passengers for accidental claims up to ₹2 Lakhs per seat. (Highly recommended for commercial fleets or family SUVs).'
    },
    {
      id: 'windshieldProtection',
      title: 'Glass Windshield Protection 🪟',
      category: 'Optional Cover',
      desc: 'Repair windshield fractures and door glasses without impacting your accumulated No Claim Bonus (NCB) discount.'
    },
    {
      id: 'keyReplacement',
      title: 'Lock & Key Replacement Cover 🔑',
      category: 'Optional Cover',
      desc: 'Fitted premium electronic fob keys replacement costs up to ₹25,000 without losing any claims-free status logs.'
    },
    {
      id: 'returnToInvoice',
      title: 'Return to Invoice Full Cover 🏠',
      category: 'Premium Selection',
      desc: 'In case of total theft or complete vehicle breakdown, get compensated for the full original invoice price, including GST & road taxes.'
    },
    {
      id: 'consumablesCover',
      title: 'Engine Oil & Consumables Payouts 🏥',
      category: 'Premium Selection',
      desc: 'Covers expenses for gear oil, engine lubricant cooling gels, nuts, bolts, washers, and filters during accidental repairs.'
    }
  ];

  const handleToggleAddon = (id: string) => {
    if (isTPOnly) return;
    setAddons(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Base premium calculation for running total card
  const getBasePremium = () => {
    const isBike = vehicleType === '2wheeler';
    const isTruck = vehicleType === 'commercial';

    if (isTPOnly) {
      return isBike ? 1200 : isTruck ? 8900 : 3400; // Flat mandatory scales
    }

    // Own Damage or Comprehensive Base Rates
    let multiplier = 0.018; // 1.8% Comprehensive
    if (coverageType === 'own_damage') {
      multiplier = 0.011; // 1.1% OD standalone
    }
    if (isBike) multiplier *= 0.65;
    if (isTruck) multiplier *= 1.8;

    const ownDamagePrem = Math.round(adjustedIDV * multiplier);
    const tpPrem = isBike ? 1200 : isTruck ? 8900 : 3400;

    return coverageType === 'own_damage' ? ownDamagePrem : (ownDamagePrem + tpPrem);
  };

  const basePremiumVal = getBasePremium();

  // Selected addons premium sum
  const addonsCount = Object.keys(addons).filter(k => addons[k]).length;
  const activeAddonsSum = Object.keys(addons).reduce((sum, key) => {
    return sum + (addons[key] ? getAddonPrice(key) : 0);
  }, 0);

  const gstVal = Math.round((basePremiumVal + activeAddonsSum) * 0.18);
  const runningTotalPay = basePremiumVal + activeAddonsSum + gstVal;
  const runningMonthlyPay = Math.round(runningTotalPay / 12);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xl p-6 sm:p-10 max-w-5xl mx-auto font-sans">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-black text-[#0A1F5C] tracking-tight">
          Customize Your Protection Coverage
        </h2>
        <p className="text-slate-500 mt-2 text-sm sm:text-base">
          Tailor-make your auto insurance with smart addons that avoid unexpected repair bills.
        </p>
      </div>

      {/* CLIMATE RISK INTELLIGENT MONSOON BANNER */}
      {isMonsoonProne && (
        <div className="mb-8 p-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-white flex items-start gap-3.5 shadow-md border-l-4 border-blue-400">
          <Droplets className="w-8 h-8 text-blue-200 animate-pulse flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="inline-block bg-blue-500 text-white font-black uppercase text-[10px] tracking-widest px-2.5 py-0.5 rounded-full">
              Region Specific Alert
            </span>
            <p className="text-xs sm:text-sm font-bold text-white/95">
              Pune/Mumbai location detected! Waterlogging and heavy monsoon water ingress claims are highly common in your region. <strong>Zero Depreciation + Engine Protection Cover</strong> are highly recommended to avoid ₹50,000+ repair overheads!
            </p>
          </div>
        </div>
      )}

      {/* TWO COLUMN GRID WORK: ADDONS SELECTOR + RUNNING TOTAL CARD */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        {/* ADDON CARDS CONTAINER */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-black text-[#0A1F5C] uppercase tracking-wider flex items-center gap-1">
            Available Add-ons
          </h3>

          {isTPOnly ? (
            <div className="p-8 border border-amber-200 bg-amber-50 rounded-2xl text-center space-y-3">
              <Info className="w-8 h-8 text-amber-600 mx-auto" />
              <h4 className="font-extrabold text-amber-800 text-sm">Add-ons Locked with Third Party Core Policies</h4>
              <p className="text-xs text-amber-700 max-w-md mx-auto leading-normal">
                Indian government mandated Third-Party insurance packages do not cover damages to your own vehicle, meaning premium add-ons cannot be added.
              </p>
              <span className="inline-block text-xs font-black text-blue-700 bg-blue-50 hover:underline px-3 py-1 rounded-lg cursor-pointer">
                Upgrade to Comprehensive or Standalone OD policy in Step 3 to unlock
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5">
              {activeAddonsList.map((addon) => {
                const isSelected = !!addons[addon.id];
                const price = getAddonPrice(addon.id);

                return (
                  <div
                    key={addon.id}
                    onClick={() => handleToggleAddon(addon.id)}
                    className={`p-4 border rounded-2xl flex items-start justify-between cursor-pointer select-none transition-all duration-300 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/15 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3 max-w-[80%]">
                      {/* Checkbox trigger input */}
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {}} // handled by parent div click
                        className="w-4.5 h-4.5 mt-1 border-slate-300 text-blue-600 focus:ring-blue-500 rounded"
                      />
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-extrabold text-slate-800 text-sm">
                            {addon.title}
                          </span>
                          {addon.id === 'zeroDepreciation' && (
                            <span className="bg-green-100 text-green-700 text-[9px] font-black uppercase tracking-wider px-2 py-0.2 rounded">
                              ⭐ Highly Recommended
                            </span>
                          )}
                          {addon.id === 'engineProtection' && isMonsoonProne && (
                            <span className="bg-blue-100 text-blue-700 text-[9px] font-black uppercase tracking-wider px-2 py-0.2 rounded animate-pulse">
                              💧 Monsoon Safe
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 font-semibold leading-normal">
                          {addon.desc}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="block font-black text-blue-600 text-sm font-mono whitespace-nowrap">
                        + {formatCurrency(price)}
                      </span>
                      <span className="block text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                        per year
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* SIDEBAR RUNNING TOTAL PANEL CARD */}
        <div>
          <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 sticky top-6 space-y-5 shadow-sm">
            <h3 className="text-xs font-black text-[#0A1F5C] uppercase tracking-widest border-b border-slate-200 pb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4.5 h-4.5 text-blue-600" />
              Running Premium Bill
            </h3>

            {/* Calculations metrics lists */}
            <div className="space-y-3.5 text-xs text-slate-600 border-b border-slate-200 pb-4">
              <div className="flex justify-between items-center font-bold">
                <span>Base Annual Premium:</span>
                <span className="font-extrabold text-slate-800 font-mono">
                  {formatCurrency(basePremiumVal)}
                </span>
              </div>

              {/* Addons counts listing */}
              {addonsCount > 0 && (
                <div className="space-y-1.5 border-t border-dashed border-slate-300 pt-2 text-[11px] text-slate-500">
                  <div className="flex justify-between font-black uppercase text-slate-400 tracking-wider text-[10px]">
                    <span>Custom Add-ons ({addonsCount})</span>
                    <span>Cost</span>
                  </div>
                  {Object.keys(addons).map((key) => {
                    if (!addons[key]) return null;
                    const ad = activeAddonsList.find(a => a.id === key);
                    const cost = getAddonPrice(key);
                    return (
                      <div key={key} className="flex justify-between font-semibold">
                        <span className="truncate max-w-[150px]">{ad?.title || key}</span>
                        <span className="font-mono">{formatCurrency(cost)}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* GST */}
              <div className="flex justify-between items-center pt-2 border-t border-slate-200 font-bold">
                <span className="flex items-center gap-1">
                  Tax / GST (18%):
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400" title="Standard Goods and Services Tax in India" />
                </span>
                <span className="font-extrabold text-slate-800 font-mono">
                  {formatCurrency(gstVal)}
                </span>
              </div>
            </div>

            {/* Overall totals */}
            <div className="text-center pt-1">
              <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Overall Total Premium
              </span>
              <span className="block text-3xl font-black text-[#1A3C8F] font-sans tracking-tight mt-1">
                {formatCurrency(runningTotalPay)}
                <span className="text-xs font-bold text-slate-500"> / year</span>
              </span>

              <div className="mt-2 text-[10px] text-green-700 bg-green-50 rounded-lg p-2 font-black inline-block">
                Approx. {formatCurrency(runningMonthlyPay)} per month
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100/60 p-3 rounded-xl flex gap-1.5">
              <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span className="text-[9px] text-blue-700 leading-normal font-semibold">
                This is a real-time live interactive quote compilation based on Aditya Motor calculations. Up next, we will pull direct rates from 12 official partners!
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER NAV ACTIONS */}
      <div className="flex justify-between items-center pt-5 border-t border-slate-100">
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
          className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 py-3 px-6 rounded-xl font-bold text-white shadow-lg flex items-center gap-1.5 text-sm transition-all"
        >
          <span>Continue - Enter Contact Info</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
