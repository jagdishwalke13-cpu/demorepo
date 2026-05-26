/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, X, FileText, BadgePercent, Star, Building, ShieldCheck, 
  ChevronRight, ArrowLeft, ChevronDown, ChevronUp, Download, Eye, AlertCircle
} from 'lucide-react';
import { QuoteInput } from '../../types';

interface Step6ResultsComparisonProps {
  vehicleType: '2wheeler' | '4wheeler' | 'commercial';
  coverageType: 'comprehensive' | 'third_party' | 'own_damage';
  plateNumber: string;
  brand: string;
  model: string;
  city: string;
  adjustedIDV: number;
  addons: Record<string, boolean>;
  contactName: string;
  onBack: () => void;
  onPlanSelected: (insurerName: string, calculatedPremium: number, data: any) => void;
}

interface InsurerDefinition {
  name: string;
  rating: number;
  claimsRatio: string;
  idvFactor: number;
  premiumFactor: number;
  cashlessGarages: number;
  highlight?: boolean;
  color: string;
  features: string[];
}

const PARNERS_LIST: InsurerDefinition[] = [
  {
    name: 'Aditya Motor Insurance Services',
    rating: 4.9,
    claimsRatio: '99.4%',
    idvFactor: 1.0,
    premiumFactor: 0.95, // cheapest due to in-house pricing direct benefits
    cashlessGarages: 5800,
    highlight: true,
    color: '#1A3C8F',
    features: [
      'Bumper-to-bumper Zero Dep inclusive payouts',
      'Instant policy copy dispatched in 2 mins',
      'Priority 24/7 Dedicated Claims Manager',
      'Free pick-up and drop for repairs'
    ]
  },
  {
    name: 'HDFC Ergo General Insurance',
    rating: 4.8,
    claimsRatio: '98.6%',
    idvFactor: 0.98,
    premiumFactor: 1.04,
    cashlessGarages: 4700,
    color: '#004A8F',
    features: [
      'Cashless approval at 4,700+ workshops',
      '99% claim settlement tracking logs',
      'Includes emergency accommodation allowance'
    ]
  },
  {
    name: 'Tata AIG General Insurance',
    rating: 4.8,
    claimsRatio: '99.0%',
    idvFactor: 1.0,
    premiumFactor: 1.02,
    cashlessGarages: 4800,
    color: '#007A87',
    features: [
      'Repair with original manufacturer parts',
      'Free towing up to 50km is included',
      'No Claim Bonus recovery shields'
    ]
  },
  {
    name: 'ICICI Lombard General',
    rating: 4.7,
    claimsRatio: '97.8%',
    idvFactor: 0.95,
    premiumFactor: 1.08,
    cashlessGarages: 4500,
    color: '#8A1538',
    features: [
      'Voted Best Customer Service 2025',
      'Direct tie-ups with Maruti, Hyundai workshops',
      'Instant digital approval on minor dents'
    ]
  },
  {
    name: 'Bajaj Allianz Insurance',
    rating: 4.6,
    claimsRatio: '98.1%',
    idvFactor: 0.96,
    premiumFactor: 0.99,
    cashlessGarages: 3900,
    color: '#0A3B5C',
    features: [
      'Motor On-The-Spot checkout feature',
      'Fast-track claim settlement in 4 hours',
      'Covers breakdown tyre assistance flat rate'
    ]
  },
  {
    name: 'SBI General Insurance',
    rating: 4.4,
    claimsRatio: '96.5%',
    idvFactor: 0.94,
    premiumFactor: 0.96,
    cashlessGarages: 3200,
    color: '#00A3A6',
    features: [
      'Backed by SBI nationwide trust parameters',
      'Lowest comprehensive deductibles',
      'Hassle-free offline paperwork help'
    ]
  },
  {
    name: 'Go Digit General',
    rating: 4.5,
    claimsRatio: '97.2%',
    idvFactor: 0.97,
    premiumFactor: 0.98,
    cashlessGarages: 3600,
    color: '#FF6F00',
    features: [
      'Entirely paperless video claim inspection',
      'Aesthetic customizations covered',
      'Highly popular among younger vehicle buyers'
    ]
  },
  {
    name: 'Kotak General Insurance',
    rating: 4.3,
    claimsRatio: '95.8%',
    idvFactor: 0.92,
    premiumFactor: 0.94,
    cashlessGarages: 2100,
    color: '#E61C24',
    features: [
      'Cashless garage coverage across tier-2 cities',
      'Return of premium incentives on renewals',
      'Additional legal luggage loss covers'
    ]
  },
  {
    name: 'Reliance General Insurance',
    rating: 4.2,
    claimsRatio: '95.2%',
    idvFactor: 0.90,
    premiumFactor: 0.92,
    cashlessGarages: 1800,
    color: '#002C5B',
    features: [
      'Flat discounts on self-drive cars',
      'Free engine checkup coupons included',
      'Quick claim intimation online portal'
    ]
  },
  {
    name: 'New India Assurance',
    rating: 4.5,
    claimsRatio: '94.2%',
    idvFactor: 0.93,
    premiumFactor: 0.90, // cheaper PSU pricing
    cashlessGarages: 2400,
    color: '#0D3E5C',
    features: [
      'Largest Public Sector general insurer',
      'Vast offline operational branches',
      'Highly resilient claims reserve ratios'
    ]
  },
  {
    name: 'National Insurance Co.',
    rating: 4.1,
    claimsRatio: '93.5%',
    idvFactor: 0.91,
    premiumFactor: 0.88, // very economical
    cashlessGarages: 1900,
    color: '#005477',
    features: [
      'Extremely cheap base liability rates',
      'Humble public sector service channels',
      'Covers geographical extensions easily'
    ]
  },
  {
    name: 'Royal Sundaram General',
    rating: 4.6,
    claimsRatio: '97.2%',
    idvFactor: 0.95,
    premiumFactor: 1.01,
    cashlessGarages: 3100,
    color: '#1E654C',
    features: [
      '24/7 emergency car medical transport benefit',
      'Approved high-end body-shop paint repairs',
      'Includes accidental key lockouts backup'
    ]
  }
];

export const Step6ResultsComparison: React.FC<Step6ResultsComparisonProps> = ({
  vehicleType,
  coverageType,
  plateNumber,
  brand,
  model,
  city,
  adjustedIDV,
  addons,
  contactName,
  onBack,
  onPlanSelected
}) => {
  const [filterChip, setFilterChip] = useState<'Best Match' | 'Cheapest' | 'Best Coverage' | 'Zero Dep' | 'Highest IDV'>('Best Match');
  const [sortBy, setSortBy] = useState<'Premium low-high' | 'Premium high-low' | 'Rating' | 'IDV'>('Premium low-high');
  const [expandedPlan, setExpandedPlan] = useState<string | null>(null);
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [showCompareDialog, setShowCompareDialog] = useState(false);

  // Core prices math computed once to avoid flickering
  const computedPlans = useMemo(() => {
    const isBike = vehicleType === '2wheeler';
    const isTruck = vehicleType === 'commercial';
    const isTPOnly = coverageType === 'third_party';

    // Base math calculations
    let baseThirdPartyPrice = isBike ? 1200 : isTruck ? 8900 : 3400;
    let baseMultiplier = 0.018; // Comprehensive basic Car multiplier
    if (coverageType === 'own_damage') {
      baseMultiplier = 0.011;
    }
    if (isBike) baseMultiplier *= 0.65;
    if (isTruck) baseMultiplier *= 1.8;

    const baseOdCharge = Math.round(adjustedIDV * baseMultiplier);
    
    // Sum addon costs specifically
    const getAddonPrice = (id: string) => {
      switch (id) {
        case 'zeroDepreciation':
          return isBike ? 350 : isTruck ? 3200 : Math.round(adjustedIDV * 0.0035);
        case 'roadsideAssistance':
          return isBike ? 149 : isTruck ? 899 : 499;
        case 'engineProtection':
          return isBike ? 199 : isTruck ? 2200 : Math.round(adjustedIDV * 0.0016);
        case 'personalAccidentCoverSelf':
          return 375;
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

    const addonsCost = isTPOnly ? 0 : Object.keys(addons).reduce((sum, key) => {
      return sum + (addons[key] ? getAddonPrice(key) : 0);
    }, 0);

    return PARNERS_LIST.map((partner) => {
      // Dynamic Partner IDV
      const partnerIDV = Math.round(adjustedIDV * partner.idvFactor);
      
      // Calculate premium incorporating Partner pricing multiplier
      let calculatedPremium = 0;
      if (isTPOnly) {
        calculatedPremium = Math.round(baseThirdPartyPrice * partner.premiumFactor);
      } else if (coverageType === 'own_damage') {
        const partnerOd = Math.round(baseOdCharge * partner.premiumFactor);
        calculatedPremium = Math.round((partnerOd + addonsCost) * 1.18); // inclusive of GST
      } else {
        // Comprehensive
        const partnerOd = Math.round(baseOdCharge * partner.premiumFactor);
        const tpValue = Math.round(baseThirdPartyPrice * partner.premiumFactor);
        calculatedPremium = Math.round((partnerOd + tpValue + addonsCost) * 1.18); // 18% inclusive
      }

      return {
        ...partner,
        idv: partnerIDV,
        premium: calculatedPremium,
        addonsCount: isTPOnly ? 0 : Object.keys(addons).filter(k => addons[k]).length
      };
    });
  }, [vehicleType, coverageType, adjustedIDV, addons]);

  // Apply filters and sorting
  const processedPlans = useMemo(() => {
    let plans = [...computedPlans];

    // Filter logic
    if (filterChip === 'Cheapest') {
      plans.sort((a, b) => a.premium - b.premium);
    } else if (filterChip === 'Best Coverage') {
      plans = plans.filter(p => p.rating >= 4.5 && p.cashlessGarages >= 3500);
    } else if (filterChip === 'Zero Dep') {
      // Aditya, Tata AIG, HDFC Ergo specializes in full payouts
      plans = plans.filter(p => p.claimsRatio >= '97.0%');
    } else if (filterChip === 'Highest IDV') {
      plans.sort((a, b) => b.idv - a.idv);
    }

    // Sort dropdown logic
    if (sortBy === 'Premium low-high') {
      plans.sort((a, b) => a.premium - b.premium);
    } else if (sortBy === 'Premium high-low') {
      plans.sort((a, b) => b.premium - a.premium);
    } else if (sortBy === 'Rating') {
      plans.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'IDV') {
      plans.sort((a, b) => b.idv - a.idv);
    }

    return plans;
  }, [computedPlans, filterChip, sortBy]);

  // Handle checking/toggling plans for cross comparison
  const handleCompareCheckbox = (name: string) => {
    setComparedIds((prev) => {
      if (prev.includes(name)) {
        return prev.filter(x => x !== name);
      }
      if (prev.length >= 3) return prev; // max 3 limit
      return [...prev, name];
    });
  };

  const selectedPlansForCompare = computedPlans.filter(p => comparedIds.includes(p.name));

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="w-full max-w-6xl mx-auto font-sans px-4 pb-20">
      
      {/* HEADER SPECS INDICATOR BANNER */}
      <div className="bg-gradient-to-r from-[#0A1F5C] to-[#1A3C8F] text-white rounded-2xl p-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-4 shadow-lg">
        <div className="space-y-1 text-center md:text-left">
          <span className="bg-blue-500 text-white font-black text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded-full">
            Active Application No: AMIS-{Math.floor(Math.random() * 800000) + 100000}
          </span>
          <h2 className="text-xl sm:text-2xl font-black font-sans tracking-tight">
            Policies for {brand || 'Vehicle'} {model}
          </h2>
          <p className="text-blue-100 text-xs font-semibold">
            Registration City: 📍 {city || 'India RTO'} &bull; Plate Plate: 💳 {plateNumber || 'New Policy'}
          </p>
        </div>
        <div className="bg-white/10 rounded-xl px-4 py-2 text-center border border-white/10">
          <span className="block text-[9px] uppercase font-bold text-blue-200">Insured Declared Value</span>
          <span className="block font-black text-white text-base md:text-lg tracking-tight">
            {formatCurrency(adjustedIDV)}
          </span>
        </div>
      </div>

      {/* FILTER CHIPS ROW & SORT CONTROLS */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 pt-1">
        {/* Filter chips */}
        <div className="flex flex-wrap gap-2.5">
          {([
            { id: 'Best Match', name: '⭐ Best Match' },
            { id: 'Cheapest', name: '💰 Cheapest' },
            { id: 'Best Coverage', name: '🏥 Best Coverage' },
            { id: 'Zero Dep', name: '0️⃣ Zero Dep Focus' },
            { id: 'Highest IDV', name: '🔢 Highest IDV' }
          ] as const).map((chip) => (
            <button
              key={chip.id}
              onClick={() => setFilterChip(chip.id)}
              className={`py-1.5 px-3 rounded-lg text-xs font-extrabold border transition-all ${
                filterChip === chip.id
                  ? 'bg-[#1A3C8F] border-[#1A3C8F] text-white shadow-md shadow-blue-100'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {chip.name}
            </button>
          ))}
        </div>

        {/* Sort select dropdown */}
        <div className="flex items-center gap-2 self-end lg:self-auto text-xs font-bold text-slate-500">
          <span>Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="border border-slate-200 rounded-lg p-1.5 bg-white font-extrabold text-slate-700 focus:outline-none"
          >
            <option value="Premium low-high">Premium: Low to High</option>
            <option value="Premium high-low">Premium: High to Low</option>
            <option value="Rating">Insurers Rating</option>
            <option value="IDV">Maximum IDV Values</option>
          </select>
        </div>
      </div>

      {/* RENDER ACTIVE PLANS GRID */}
      <div className="space-y-4">
        {processedPlans.map((plan) => {
          const isAditya = plan.highlight === true;
          const isExpanded = expandedPlan === plan.name;

          return (
            <div
              key={plan.name}
              className={`bg-white rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                isAditya 
                  ? 'border-blue-600 ring-2 ring-blue-500/10 shadow-xl shadow-blue-100/50' 
                  : 'border-slate-200 shadow-sm hover:shadow-md'
              }`}
            >
              {/* BRAND ADITYA SPECIAL CORNER ACCENT BANNER */}
              {isAditya && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-xl flex items-center gap-1.5 shadow-sm">
                  <Star className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300 stroke-[3px]" />
                  <span>AMIS Direct Partner Deal</span>
                </div>
              )}

              {/* MAIN CONTENT BLOCK */}
              <div className="p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
                
                {/* Brand names, logo color dots */}
                <div className="flex items-start gap-3.5 lg:w-[30%]">
                  {/* Checkbox selector for comparison */}
                  <input
                    type="checkbox"
                    checked={comparedIds.includes(plan.name)}
                    disabled={comparedIds.length >= 3 && !comparedIds.includes(plan.name)}
                    onChange={() => handleCompareCheckbox(plan.name)}
                    className="w-4.5 h-4.5 mt-1 border-slate-300 text-blue-600 rounded cursor-pointer"
                    title="Add up to 3 plans to compare side-by-side"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: plan.color }} />
                      <span className="font-extrabold text-slate-800 text-sm tracking-tight leading-snug">
                        {plan.name}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 text-[10px] text-slate-500 font-bold">
                      <span className="flex items-center gap-0.5 text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-current stroke-[2.5]" />
                        {plan.rating}
                      </span>
                      <span>&bull;</span>
                      <span>CSR: <strong>{plan.claimsRatio}</strong></span>
                      <span>&bull;</span>
                      <span>Garages: <strong>{plan.cashlessGarages}</strong></span>
                    </div>
                  </div>
                </div>

                {/* IDV support */}
                <div className="flex flex-row lg:flex-col justify-between lg:justify-center items-center lg:items-start text-xs border-b lg:border-b-0 border-slate-100 pb-3 lg:pb-0 w-full lg:w-max">
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">IDV Protection:</span>
                  <span className="font-black text-slate-700 mt-0.5">{formatCurrency(plan.idv)}</span>
                </div>

                {/* Base features checkmarks bullets */}
                <div className="hidden md:flex flex-col gap-1 text-[11px] text-slate-500 font-semibold lg:w-[28%]">
                  {plan.features.slice(0, 2).map((feat, index) => (
                    <span key={index} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-green-500 flex-shrink-0 stroke-[2.5]" />
                      <span className="truncate max-w-[240px]">{feat}</span>
                    </span>
                  ))}
                </div>

                {/* Pricing totals, purchase controls */}
                <div className="flex sm:items-center justify-between lg:justify-end gap-5 w-full lg:w-auto pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <div className="text-left lg:text-right">
                    <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest">Premium (Inclusive)</span>
                    <span className="block text-2xl font-black text-blue-600 font-sans tracking-tight">
                      {formatCurrency(plan.premium)}
                      <span className="text-[10px] font-bold text-slate-400"> / yr</span>
                    </span>
                    <span className="block text-[9px] text-[#16A34A] font-extrabold bg-green-50 px-1.5 py-0.5 rounded-md mt-0.5 w-max lg:ml-auto">
                      Approx. {formatCurrency(Math.round(plan.premium / 12))} / mo
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onPlanSelected(plan.name, plan.premium, plan)}
                      className={`h-10 px-5 rounded-xl font-bold text-xs shadow-md shadow-blue-100/50 transition-all ${
                        isAditya 
                          ? 'bg-[#1A3C8F] hover:bg-blue-800 text-white' 
                          : 'bg-white border border-slate-200 text-[#1A3C8F] hover:bg-slate-50'
                      }`}
                    >
                      Buy Policy
                    </button>
                  </div>
                </div>
              </div>

              {/* ACTION TOGGLERS (View Details, Download brochure) */}
              <div className="bg-[#FAFBFD] border-t border-slate-100 px-5 py-2.5 flex justify-between items-center text-[10px] uppercase font-bold text-slate-500 select-none">
                <button
                  type="button"
                  onClick={() => setExpandedPlan(isExpanded ? null : plan.name)}
                  className="flex items-center gap-1 hover:text-slate-800 focus:outline-none focus:ring-0"
                >
                  <Eye className="w-3.5 h-3.5 text-blue-600" />
                  <span>{isExpanded ? 'Hide specs info' : 'View Full Specifications'}</span>
                  {isExpanded ? <ChevronUp className="w-3.5 h-3.5 text-blue-500" /> : <ChevronDown className="w-3.5 h-3.5 text-blue-500" />}
                </button>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => alert(`Simulating download of ${plan.name} brochure PDF guide.`)}
                    className="flex items-center gap-1 hover:text-slate-800 focus:outline-none"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-400" />
                    <span>Download Brochure</span>
                  </button>
                  <span>&bull;</span>
                  <span className="text-[#10B981] font-black flex items-center gap-0.5 font-sans lowercase">
                    ⚡ Instant Copy
                  </span>
                </div>
              </div>

              {/* ACCORDION EXPANSION SHEETS */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-white border-t border-slate-100"
                  >
                    <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-slate-600">
                      {/* Left: What is covered */}
                      <div className="space-y-2">
                        <span className="font-extrabold uppercase tracking-wider text-slate-700 block border-b border-slate-100 pb-1">
                          🟢 What is Covered
                        </span>
                        <ul className="space-y-1.5 font-semibold text-[11px] text-slate-600">
                          <li className="flex items-start gap-1">
                            <Check className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>100% cashless claims at {plan.cashlessGarages} garages.</span>
                          </li>
                          <li className="flex items-start gap-1">
                            <Check className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>Collision damage to own car worth up to full {formatCurrency(plan.idv)} IDV.</span>
                          </li>
                          <li className="flex items-start gap-1">
                            <Check className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>Unlimited Third Party Bodily Injury lawsuit covers.</span>
                          </li>
                        </ul>
                      </div>

                      {/* Center: Exclusions what is not covered */}
                      <div className="space-y-2">
                        <span className="font-extrabold uppercase tracking-wider text-slate-700 block border-b border-slate-100 pb-1">
                          🔴 Standard Exclusions
                        </span>
                        <ul className="space-y-1.5 font-semibold text-[11px] text-slate-600">
                          <li className="flex items-start gap-1">
                            <X className="w-3.5 h-3.5 text-red-400 mt-0.5 flex-shrink-0" />
                            <span>Driving under active narcotics/alcohol influence.</span>
                          </li>
                          <li className="flex items-start gap-1">
                            <X className="w-3.5 h-3.5 text-red-400 mt-0.5 flex-shrink-0" />
                            <span>Mechanical breakdowns with no accident trace.</span>
                          </li>
                          <li className="flex items-start gap-1">
                            <X className="w-3.5 h-3.5 text-red-400 mt-0.5 flex-shrink-0" />
                            <span>Driving with an expired license.</span>
                          </li>
                        </ul>
                      </div>

                      {/* Right: Claims process */}
                      <div className="space-y-2">
                        <span className="font-extrabold uppercase tracking-wider text-slate-700 block border-b border-slate-100 pb-1">
                          🔧 Quick Claim Process
                        </span>
                        <p className="text-[11px] leading-relaxed text-slate-500 font-semibold">
                          1. <strong>Intimate:</strong> Call 1800-AMIS or file in dashboard within 24 hours.<br />
                          2. <strong>AI Survey:</strong> Upload 3 crash images of bumper/body via browser.<br />
                          3. <strong>Cashless repair:</strong> Drive into any partner workshop. Payout made direct in 48 hours.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* FLOATING/STICKY BOTTOM COMPARE OVERLAY BAR */}
      {comparedIds.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 bg-slate-900 text-white rounded-full px-6 py-3 shadow-2xl flex items-center gap-5 border border-slate-700 animate-slideUp font-sans">
          <span className="text-xs font-black">
            Plans for comparison: {comparedIds.length} / 3 selected
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setComparedIds([])}
              className="px-3 py-1 bg-slate-800 text-slate-300 hover:text-white rounded-full text-[11px] font-extrabold focus:outline-none"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setShowCompareDialog(true)}
              className="px-4 py-1.5 bg-green-600 hover:bg-green-500 rounded-full text-[11px] font-black uppercase text-white shadow-md focus:outline-none"
            >
              Compare Now &rarr;
            </button>
          </div>
        </div>
      )}

      {/* SIDE-BY-SIDE MODAL MATRIX DIALOG OVERLAY */}
      <AnimatePresence>
        {showCompareDialog && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-slate-100"
            >
              {/* Modal header */}
              <div className="p-5 bg-gradient-to-r from-blue-900 to-[#1A3C8F] text-white flex justify-between items-center">
                <div>
                  <h3 className="font-extrabold text-base tracking-tight">Side-by-Side Premium Competitions</h3>
                  <p className="text-[10px] text-blue-200 mt-0.5">Highlighting superior metrics for your {brand} model.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCompareDialog(false)}
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Grid content columns matrix */}
              <div className="overflow-y-auto p-6 flex-grow">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-stretch divide-y md:divide-y-0 md:divide-x divide-slate-200">
                  {/* Metric Names labels */}
                  <div className="hidden md:flex flex-col justify-between py-2 text-xs font-black text-slate-400 uppercase tracking-widest pt-12 text-left">
                    <div className="py-2.5">Insurers</div>
                    <div className="py-2.5">User Rating</div>
                    <div className="py-2.5">Claim Ratio</div>
                    <div className="py-2.5">IDV Protection</div>
                    <div className="py-2.5">Cashless Garages</div>
                    <div className="py-2.5 font-bold">Annual Premium</div>
                    <div className="mt-4" />
                  </div>

                  {/* Insurer detailed specifications */}
                  {selectedPlansForCompare.map((plan) => (
                    <div key={plan.name} className="py-2 md:px-4 flex flex-col justify-between text-center">
                      <div className="space-y-4">
                        <div className="h-10 flex flex-col justify-center items-center">
                          <span className="block font-black text-[#0A1F5C] text-xs leading-tight">
                            {plan.name}
                          </span>
                        </div>

                        {/* Rating row */}
                        <div className="py-2 border-t border-slate-100 flex md:block justify-between items-center">
                          <span className="md:hidden text-[10px] font-bold text-slate-400">RATING</span>
                          <span className="bg-amber-50 text-amber-600 px-3.5 py-0.5 rounded-full text-xs font-extrabold inline-flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-current" />
                            {plan.rating}
                          </span>
                        </div>

                        {/* Claim ratio claims */}
                        <div className="py-2 border-t border-slate-100 flex md:block justify-between items-center text-xs">
                          <span className="md:hidden text-[10px] font-bold text-slate-400">CLAIM RATIO</span>
                          <span className={`font-extrabold px-1.5 py-0.5 rounded ${
                            plan.claimsRatio === '99.4%' ? 'bg-green-100 text-green-700' : 'text-slate-800'
                          }`}>
                            {plan.claimsRatio}
                          </span>
                        </div>

                        {/* IDV protection value */}
                        <div className="py-2 border-t border-slate-100 flex md:block justify-between items-center text-xs">
                          <span className="md:hidden text-[10px] font-bold text-slate-400">IDV VALUE</span>
                          <span className="font-extrabold font-mono text-slate-800">
                            {formatCurrency(plan.idv)}
                          </span>
                        </div>

                        {/* Cashless garages count */}
                        <div className="py-2 border-t border-slate-100 flex md:block justify-between items-center text-xs">
                          <span className="md:hidden text-[10px] font-bold text-slate-400">GARAGES</span>
                          <span className="font-extrabold text-slate-800">
                            {plan.cashlessGarages} workshops
                          </span>
                        </div>

                        {/* Annual total premium rates */}
                        <div className="py-2 border-t border-slate-100 bg-blue-50/30 rounded-xl flex md:block justify-between items-center text-center">
                          <span className="md:hidden text-[10px] font-bold text-slate-400">ANNUAL PREMIUM</span>
                          <span className="block text-lg font-black text-blue-600 font-sans tracking-tight">
                            {formatCurrency(plan.premium)}
                          </span>
                        </div>
                      </div>

                      {/* Buy action */}
                      <button
                        type="button"
                        onClick={() => {
                          setShowCompareDialog(false);
                          onPlanSelected(plan.name, plan.premium, plan);
                        }}
                        className="mt-6 w-full py-2 bg-[#1A3C8F] hover:bg-blue-800 text-xs font-black text-white rounded-xl shadow transition-all"
                      >
                        Buy This Plan
                      </button>
                    </div>
                  ))}

                  {/* Empty fallback pads to align columns if less than 3 are selected */}
                  {Array.from({ length: Math.max(0, 3 - selectedPlansForCompare.length) }).map((_, i) => (
                    <div key={i} className="hidden md:flex flex-col items-center justify-center p-8 text-slate-300 font-bold border-l border-slate-100">
                      <div className="text-center">
                        <span className="block text-3xl font-light">+</span>
                        <span className="block text-[10px] text-slate-400 mt-1 uppercase">Select layout</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER ACTION CONTROL */}
      <div className="flex justify-start mt-8">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 font-black text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back - Customize Add-ons
        </button>
      </div>

    </div>
  );
};
