/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Shield, Sparkles, Check, X, ChevronDown, ChevronUp } from 'lucide-react';

interface Step3CoverageTypeProps {
  coverageType: 'comprehensive' | 'third_party' | 'own_damage';
  setCoverageType: (type: 'comprehensive' | 'third_party' | 'own_damage') => void;
  showFeatureComparison: boolean;
  setShowFeatureComparison: (show: boolean) => void;
  onBack: () => void;
  onNext: () => void;
}

interface MatrixItem {
  feature: string;
  thirdParty: boolean;
  ownDamage: boolean;
  comprehensive: boolean;
  notes: string;
}

const COMPARISON_MATRIX: MatrixItem[] = [
  { feature: 'Third Party Bodily Injury / Death Liability', thirdParty: true, ownDamage: false, comprehensive: true, notes: 'Mandatory by law, unlimited liability coverage' },
  { feature: 'Third Party Property Damage Payouts', thirdParty: true, ownDamage: false, comprehensive: true, notes: 'Up to ₹7.5 Lakhs coverage' },
  { feature: 'Vehicle Accident Damage Protection', thirdParty: false, ownDamage: true, comprehensive: true, notes: 'Incurred due to collision, roll-overs' },
  { feature: 'Theft & Forcible Housebreaking Covers', thirdParty: false, ownDamage: true, comprehensive: true, notes: 'Complete IDV payout upon active police report' },
  { feature: 'Natural Disasters (Floods, Cyclones, Earthquakes)', thirdParty: false, ownDamage: true, comprehensive: true, notes: 'Highly recommended for coastal/monsoon zones' },
  { feature: 'Fire, Explosion & Self-Ignition accidents', thirdParty: false, ownDamage: true, comprehensive: true, notes: 'Protects electrical shortcut fires' },
  { feature: 'Personal Accident Cover of Owner-Driver', thirdParty: true, ownDamage: false, comprehensive: true, notes: '₹15 Lakhs legal coverage' },
  { feature: 'Eligible for smart addon custom selections', thirdParty: false, ownDamage: true, comprehensive: true, notes: 'Zero Dep, Engine Shield, etc.' }
];

export const Step3CoverageType: React.FC<Step3CoverageTypeProps> = ({
  coverageType,
  setCoverageType,
  showFeatureComparison,
  setShowFeatureComparison,
  onBack,
  onNext
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xl p-6 sm:p-10 max-w-4xl mx-auto font-sans">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-black text-[#0A1F5C] tracking-tight">
          Select Coverage Type
        </h2>
        <p className="text-slate-500 mt-2 text-sm sm:text-base">
          Choose the standard scope of protective coverage that matches your needs and budget.
        </p>
      </div>

      {/* THREE INTERACTIVE CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* CARD 1 — THIRD PARTY ONLY */}
        <button
          type="button"
          onClick={() => setCoverageType('third_party')}
          className={`relative rounded-2xl p-5 border text-left transition-all duration-300 flex flex-col justify-between ${
            coverageType === 'third_party'
              ? 'border-blue-600 bg-blue-50/20 ring-2 ring-blue-500/15'
              : 'border-slate-200 hover:border-slate-400 hover:shadow-md'
          }`}
        >
          <div className="space-y-3 w-full">
            <span className="inline-block bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
              Mandatory by Law
            </span>
            <div>
              <h3 className="font-extrabold text-[#0A1F5C] text-base">Third Party Liability</h3>
              <span className="text-xs text-slate-400 font-bold">Price Indicator: ₹</span>
            </div>
            
            <ul className="text-xs text-slate-600 space-y-1.5 border-t border-slate-100 pt-3">
              <li className="flex items-center gap-1.5 font-semibold">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>Damage to third-party car</span>
              </li>
              <li className="flex items-center gap-1.5 font-semibold">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>Third-party bodily injury</span>
              </li>
              <li className="flex items-center gap-1.5 font-semibold">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>Legal Owner-Driver Cover</span>
              </li>
              <li className="flex items-center gap-1.5 font-semibold text-slate-400 line-through">
                <X className="w-4 h-4 text-slate-300 flex-shrink-0" />
                <span>Accident damage to own car</span>
              </li>
              <li className="flex items-center gap-1.5 font-semibold text-slate-400 line-through">
                <X className="w-4 h-4 text-slate-300 flex-shrink-0" />
                <span>Theft & vandalism protection</span>
              </li>
            </ul>
          </div>
          <div className="mt-5 w-full">
            <div className={`w-full py-2 rounded-xl text-center text-xs font-extrabold border transition-all ${
              coverageType === 'third_party' ? 'bg-[#1A3C8F] text-white' : 'bg-slate-50 text-slate-600'
            }`}>
              Select Third Party
            </div>
          </div>
        </button>

        {/* CARD 2 — OWN DAMAGE ONLY */}
        <button
          type="button"
          onClick={() => setCoverageType('own_damage')}
          className={`relative rounded-2xl p-5 border text-left transition-all duration-300 flex flex-col justify-between ${
            coverageType === 'own_damage'
              ? 'border-blue-600 bg-blue-50/20 ring-2 ring-blue-500/15'
              : 'border-slate-200 hover:border-slate-400 hover:shadow-md'
          }`}
        >
          <div className="space-y-3 w-full">
            <span className="inline-block bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
              Standalone Add-on
            </span>
            <div>
              <h3 className="font-extrabold text-[#0A1F5C] text-base">Own Damage Standalone</h3>
              <span className="text-xs text-slate-400 font-bold">Price Indicator: ₹₹</span>
            </div>

            <ul className="text-xs text-slate-600 space-y-1.5 border-t border-slate-100 pt-3">
              <li className="flex items-center gap-1.5 font-semibold text-slate-400 line-through">
                <X className="w-4 h-4 text-slate-300 flex-shrink-0" />
                <span>Damage to third-party car</span>
              </li>
              <li className="flex items-center gap-1.5 font-semibold">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>Accident damage to your car</span>
              </li>
              <li className="flex items-center gap-1.5 font-semibold">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>Theft & fire damage protection</span>
              </li>
              <li className="flex items-center gap-1.5 font-semibold">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>Premium Add-ons compatible</span>
              </li>
              <li className="flex items-center gap-1.5 font-semibold text-slate-400 line-through">
                <X className="w-4 h-4 text-slate-300 flex-shrink-0" />
                <span>Third-party medical bills</span>
              </li>
            </ul>
          </div>
          <div className="mt-5 w-full">
            <div className={`w-full py-2 rounded-xl text-center text-xs font-extrabold border transition-all ${
              coverageType === 'own_damage' ? 'bg-[#1A3C8F] text-white' : 'bg-slate-50 text-slate-600'
            }`}>
              Select Own Damage
            </div>
          </div>
        </button>

        {/* CARD 3 — COMPREHENSIVE ⭐ RECOMMENDED */}
        <button
          type="button"
          onClick={() => setCoverageType('comprehensive')}
          className={`relative rounded-2xl p-5 border text-left transition-all duration-300 flex flex-col justify-between ${
            coverageType === 'comprehensive'
              ? 'border-green-500 bg-green-50/15 ring-2 ring-green-600/10'
              : 'border-slate-200 hover:border-slate-400 hover:shadow-md'
          }`}
        >
          {/* Green highlight premium tag */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-extrabold uppercase text-[9px] tracking-wider py-1 px-3.5 rounded-full shadow-md flex items-center gap-1">
            <Sparkles className="w-3 h-3 animate-bounce" />
            <span>Best Value | Recommended</span>
          </div>

          <div className="space-y-3 w-full">
            <span className="inline-block bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
              Complete Protection
            </span>
            <div>
              <h3 className="font-extrabold text-[#0A1F5C] text-base">Comprehensive Shield</h3>
              <span className="text-xs text-green-600 font-black">Price Indicator: ₹</span>
              <span className="text-xs text-slate-400 font-bold">₹₹ (Full suite)</span>
            </div>

            <ul className="text-xs text-slate-600 space-y-1.5 border-t border-slate-100 pt-3">
              <li className="flex items-center gap-1.5 font-semibold">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>Damage to third-party assets</span>
              </li>
              <li className="flex items-center gap-1.5 font-semibold">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>Accident damage to your vehicle</span>
              </li>
              <li className="flex items-center gap-1.5 font-semibold">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>Theft & vandalism full IDV cover</span>
              </li>
              <li className="flex items-center gap-1.5 font-semibold">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>Flood, storm & earthquake safe</span>
              </li>
              <li className="flex items-center gap-1.5 font-semibold">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>All premium add-ons unlocked</span>
              </li>
            </ul>
          </div>
          <div className="mt-5 w-full">
            <div className={`w-full py-2 rounded-xl text-center text-xs font-extrabold border transition-all ${
              coverageType === 'comprehensive' ? 'bg-green-600 border-green-600 text-white' : 'bg-slate-50 text-slate-600'
            }`}>
              Select Comprehensive Shield
            </div>
          </div>
        </button>
      </div>

      {/* MATRIX TOGGLE & CONTAINER */}
      <div className="border border-slate-200 rounded-xl mb-10 overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => setShowFeatureComparison(!showFeatureComparison)}
          className="w-full h-12 px-5 bg-slate-50/80 hover:bg-slate-50 flex items-center justify-between font-extrabold text-xs sm:text-sm text-slate-700 transition-all focus:outline-none"
        >
          <span className="flex items-center gap-2">
            <Shield className="w-4.5 h-4.5 text-blue-600" />
            Show/Hide Side-by-Side Coverage Matrix
          </span>
          {showFeatureComparison ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        <AnimatePresence>
          {showFeatureComparison && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              className="overflow-hidden bg-white"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200">
                      <th className="p-3 font-extrabold text-[#0A1F5C] min-w-[200px]">Core Features Covered</th>
                      <th className="p-3 font-bold text-center text-slate-700 w-24">Third Party</th>
                      <th className="p-3 font-bold text-center text-slate-700 w-24">Own Damage</th>
                      <th className="p-3 font-bold text-center text-slate-700 w-24">Comprehensive</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_MATRIX.map((row, index) => (
                      <tr key={index} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50">
                        <td className="p-3">
                          <span className="block font-bold text-slate-800">{row.feature}</span>
                          <span className="block text-[10px] text-slate-400 font-semibold">{row.notes}</span>
                        </td>
                        <td className="p-3 text-center">
                          {row.thirdParty ? <Check className="w-4 h-4 text-green-500 mx-auto stroke-[3px]" /> : <X className="w-4 h-4 text-red-400 mx-auto" />}
                        </td>
                        <td className="p-3 text-center">
                          {row.ownDamage ? <Check className="w-4 h-4 text-green-500 mx-auto stroke-[3px]" /> : <X className="w-4 h-4 text-red-400 mx-auto" />}
                        </td>
                        <td className="p-3 text-center bg-green-50/25">
                          {row.comprehensive ? <Check className="w-4 h-4 text-green-500 mx-auto stroke-[3px]" /> : <X className="w-4 h-4 text-red-400 mx-auto" />}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FOOTER ACTION BUTTONS */}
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
          <span>Continue - Customize Add-ons</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
