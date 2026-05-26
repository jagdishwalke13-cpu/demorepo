/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Sliders, ShieldCheck, AlertCircle } from 'lucide-react';
import { VEHICLE_BRANDS, INDIAN_RTOS } from '../../utils/constants';

interface Step2VehicleDetailsProps {
  vehicleType: '2wheeler' | '4wheeler' | 'commercial';
  policyType: 'new' | 'renewal';
  brand: string;
  setBrand: (b: string) => void;
  model: string;
  setModel: (m: string) => void;
  variant: string;
  setVariant: (v: string) => void;
  registrationYear: number;
  setRegistrationYear: (y: number) => void;
  fuelType: 'Petrol' | 'Diesel' | 'EV' | 'CNG';
  setFuelType: (f: 'Petrol' | 'Diesel' | 'EV' | 'CNG') => void;
  city: string;
  setCity: (c: string) => void;
  adjustedIDV: number;
  setAdjustedIDV: (idv: number) => void;
  // Renewal properties
  prevInsurer: string;
  setPrevInsurer: (ins: string) => void;
  policyExpiryDate: string;
  setPolicyExpiryDate: (d: string) => void;
  anyClaimsLastYear: boolean;
  setAnyClaimsLastYear: (claims: boolean) => void;
  ncbPercent: number;
  setNcbPercent: (ncb: number) => void;
  // Autofilled payload (if any)
  autofilledVehicle: any;
  onBack: () => void;
  onNext: () => void;
}

const PREV_INSURERS = [
  'HDFC Ergo General Insurance', 'ICICI Lombard General Insurance', 
  'Bajaj Allianz General Insurance', 'Tata AIG General Insurance', 
  'SBI General Insurance', 'United India Insurance Co.', 'Go Digit General Insurance'
];

export const Step2VehicleDetails: React.FC<Step2VehicleDetailsProps> = ({
  vehicleType,
  policyType,
  brand,
  setBrand,
  model,
  setModel,
  variant,
  setVariant,
  registrationYear,
  setRegistrationYear,
  fuelType,
  setFuelType,
  city,
  setCity,
  adjustedIDV,
  setAdjustedIDV,
  prevInsurer,
  setPrevInsurer,
  policyExpiryDate,
  setPolicyExpiryDate,
  anyClaimsLastYear,
  setAnyClaimsLastYear,
  ncbPercent,
  setNcbPercent,
  autofilledVehicle,
  onBack,
  onNext
}) => {
  const [citySearch, setCitySearch] = useState('');
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [claimFreeYears, setClaimFreeYears] = useState(1);

  // Available brands and models based on vehicleType
  const availableBrands = VEHICLE_BRANDS[vehicleType] || [];
  const selectedBrandObj = availableBrands.find(b => b.name === brand);
  const modelsForSelectedBrand = selectedBrandObj ? selectedBrandObj.models : [];

  // 1. Initial Estimated Market base price of model depending on vehicleType
  const getEstimatedBasePriceOfModel = () => {
    if (vehicleType === '2wheeler') {
      if (brand === 'Royal Enfield') return 210000;
      if (brand === 'Yamaha') return 160000;
      return 110000; // Activa, Jupiter, Shine scale
    } else if (vehicleType === 'commercial') {
      if (brand === 'Tata Motors Truck') return 1800000;
      return 1200000;
    } else {
      // 4wheeler
      if (brand === 'Mahindra' || brand === 'Toyota') return 1800000;
      if (brand === 'Kia' || brand === 'Hyundai') return 1200000;
      return 800000; // Swift, Baleno, Tata Punch
    }
  };

  const modelBasePrice = getEstimatedBasePriceOfModel();

  // 2. Compute dynamic Live IDV bounds
  const getIDVBounds = () => {
    const currentYear = 2026;
    const age = Math.max(0, currentYear - registrationYear);
    let depreciationFactor = 1.0;
    if (age === 0) depreciationFactor = 0.95;
    else if (age === 1) depreciationFactor = 0.8;
    else if (age === 2) depreciationFactor = 0.7;
    else if (age === 3) depreciationFactor = 0.6;
    else depreciationFactor = Math.max(0.3, 0.5 - (age - 3) * 0.05);

    const targetBase = Math.round(modelBasePrice * depreciationFactor);
    const minIDV = Math.round(targetBase * 0.75);
    const maxIDV = Math.round(targetBase * 1.25);
    return { minIDV, maxIDV, defaultIDV: targetBase };
  };

  const { minIDV, maxIDV, defaultIDV } = getIDVBounds();

  // Update adjustedIDV when brand, model, registrationYear changes
  useEffect(() => {
    if (!autofilledVehicle && adjustedIDV === 0) {
      setAdjustedIDV(defaultIDV);
    } else if (!autofilledVehicle && (adjustedIDV < minIDV || adjustedIDV > maxIDV)) {
      setAdjustedIDV(defaultIDV);
    }
  }, [brand, model, registrationYear, defaultIDV]);

  // Handle NCB calculation
  useEffect(() => {
    if (anyClaimsLastYear) {
      setNcbPercent(0);
    } else {
      // Scale: 1 yr (20%), 2 yrs (25%), 3 yrs (35%), 4 yrs (45%), 5+ yrs (50%)
      const rates = [0, 20, 25, 35, 45, 50];
      const boundIdx = Math.min(claimFreeYears, rates.length - 1);
      setNcbPercent(rates[boundIdx]);
    }
  }, [anyClaimsLastYear, claimFreeYears, setNcbPercent]);

  // Set city lookup from RTO list
  const filteredRtos = INDIAN_RTOS.filter(rto => 
    rto.city.toLowerCase().includes(citySearch.toLowerCase()) ||
    rto.code.toLowerCase().includes(citySearch.toLowerCase())
  );

  const handleSelectCity = (code: string, cityName: string) => {
    setCity(`${cityName} (${code})`);
    setCitySearch('');
    setShowCityDropdown(false);
  };

  const isFormValid = () => {
    const hasBaseDetails = brand !== '' && model !== '' && variant !== '' && city !== '';
    if (policyType === 'new') {
      return hasBaseDetails;
    } else {
      return hasBaseDetails && prevInsurer !== '' && policyExpiryDate !== '';
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xl p-6 sm:p-10 max-w-4xl mx-auto font-sans">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-black text-[#0A1F5C] tracking-tight">
          Verify Vehicle Specifications
        </h2>
        {autofilledVehicle ? (
          <p className="text-green-600 mt-2 text-sm font-bold flex items-center justify-center gap-1.5 animate-pulse">
            <ShieldCheck className="w-5 h-5" />
            Verified VAHAN registration database details prefilled!
          </p>
        ) : (
          <p className="text-slate-500 mt-2 text-sm">
            Fill in details to compute precise market value estimation (IDV) for your {vehicleType === '4wheeler' ? 'Car' : vehicleType === '2wheeler' ? '2-Wheeler' : 'Truck'}.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        {/* LEFT & CENTER PARTS: FORM */}
        <div className="lg:col-span-2 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Make Selector */}
            <div>
              <label className="block text-xs font-extrabold text-[#0A1F5C] uppercase tracking-wider mb-1.5">
                Vehicle Make (Brand) *
              </label>
              <select
                value={brand}
                onChange={(e) => {
                  setBrand(e.target.value);
                  setModel('');
                  setVariant('');
                }}
                disabled={!!autofilledVehicle}
                className="w-full h-11 px-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500/15 focus:outline-none focus:border-blue-500 font-semibold text-slate-800 disabled:bg-slate-50 disabled:text-slate-500 text-sm"
              >
                <option value="">-- Select Brand --</option>
                {availableBrands.map((b) => (
                  <option key={b.name} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Model Selector */}
            <div>
              <label className="block text-xs font-extrabold text-[#0A1F5C] uppercase tracking-wider mb-1.5">
                Vehicle Model *
              </label>
              <select
                value={model}
                onChange={(e) => {
                  setModel(e.target.value);
                  setVariant('');
                }}
                disabled={!brand || !!autofilledVehicle}
                className="w-full h-11 px-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500/15 focus:outline-none focus:border-blue-500 font-semibold text-slate-800 disabled:bg-slate-50 disabled:text-slate-500 text-sm"
              >
                <option value="">-- Select Model --</option>
                {modelsForSelectedBrand.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Variant */}
            <div>
              <label className="block text-xs font-extrabold text-[#0A1F5C] uppercase tracking-wider mb-1.5">
                Variant / Sub-Model *
              </label>
              {autofilledVehicle ? (
                <input
                  type="text"
                  value={variant}
                  disabled
                  className="w-full h-11 px-3 border border-slate-300 rounded-xl bg-slate-50 text-slate-500 font-semibold text-sm"
                />
              ) : (
                <select
                  value={variant}
                  onChange={(e) => setVariant(e.target.value)}
                  disabled={!model}
                  className="w-full h-11 px-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500/15 focus:outline-none focus:border-blue-500 font-semibold text-slate-800 disabled:bg-slate-50 disabled:text-slate-500 text-sm"
                >
                  <option value="">-- Select Variant --</option>
                  <option value="Base Edition">Base Entry Edition</option>
                  <option value="Middle Variant LXI/VXI/SX">Standard Mid Spec</option>
                  <option value="Ultimate Top End Spec">High End Premium Edition</option>
                </select>
              )}
            </div>

            {/* Registration Year */}
            <div>
              <label className="block text-xs font-extrabold text-[#0A1F5C] uppercase tracking-wider mb-1.5">
                Registration Year *
              </label>
              <select
                value={registrationYear}
                onChange={(e) => setRegistrationYear(Number(e.target.value))}
                disabled={!!autofilledVehicle}
                className="w-full h-11 px-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500/15 focus:outline-none focus:border-blue-500 font-semibold text-slate-800 disabled:bg-slate-50 disabled:text-slate-500 text-sm"
              >
                {Array.from({ length: 21 }, (_, idx) => 2026 - idx).map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Fuel Type */}
            <div>
              <label className="block text-xs font-extrabold text-[#0A1F5C] uppercase tracking-wider mb-2">
                Fuel Type *
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['Petrol', 'Diesel', 'EV', 'CNG'] as const).map((fuel) => (
                  <button
                    key={fuel}
                    type="button"
                    disabled={!!autofilledVehicle}
                    onClick={() => setFuelType(fuel)}
                    className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all text-center ${
                      fuelType === fuel
                        ? 'bg-[#1A3C8F] border-[#1A3C8F] text-white shadow-md'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-70'
                    }`}
                  >
                    {fuel}
                  </button>
                ))}
              </div>
            </div>

            {/* Searchable Registration City RTO */}
            <div className="relative">
              <label className="block text-xs font-extrabold text-[#0A1F5C] uppercase tracking-wider mb-1.5">
                City of Registration (RTO Location) *
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder={city || "Search city e.g. Pune, Delhi..."}
                  value={citySearch}
                  onChange={(e) => {
                    setCitySearch(e.target.value);
                    setShowCityDropdown(true);
                  }}
                  onFocus={() => setShowCityDropdown(true)}
                  className="w-full h-11 px-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500/15 focus:outline-none focus:border-blue-500 font-semibold text-slate-800 text-sm"
                />
              </div>

              {/* Toggle Dropdown panel */}
              {showCityDropdown && (
                <div className="absolute z-20 top-full left-0 right-0 max-h-48 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-lg mt-1 p-1">
                  {filteredRtos.length === 0 ? (
                    <div className="p-3 text-xs text-slate-400 font-medium">No Indian RTO found</div>
                  ) : (
                    filteredRtos.map((rto) => (
                      <button
                        key={rto.code}
                        type="button"
                        onClick={() => handleSelectCity(rto.code, rto.city)}
                        className="w-full text-left py-2 px-3 hover:bg-slate-50 text-xs font-semibold text-slate-700 rounded-lg flex justify-between items-center"
                      >
                        <span>{rto.city}</span>
                        <span className="font-mono text-[10px] uppercase font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                          {rto.code}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          {/* RENEWAL ONLY EXTRA PREVIOUS POLICIES MODULES */}
          {policyType === 'renewal' && (
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-4">
              <h4 className="text-xs font-extrabold uppercase text-[#1A3C8F] tracking-wide flex items-center gap-1.5 border-b border-slate-200/60 pb-2">
                <ShieldCheck className="w-5 h-5 text-green-500" />
                Previous Policy Expiry & NCB Payouts
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Previous Insurer */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-500 mb-1">
                    Previous Insurer *
                  </label>
                  <select
                    value={prevInsurer}
                    onChange={(e) => setPrevInsurer(e.target.value)}
                    className="w-full h-10 px-3 border border-slate-300 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 font-semibold text-slate-700 text-xs"
                  >
                    <option value="">-- Select insurer --</option>
                    {PREV_INSURERS.map((ins) => (
                      <option key={ins} value={ins}>
                        {ins}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Expiry Date */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-500 mb-1">
                    Policy Expiry Date *
                  </label>
                  <input
                    type="date"
                    value={policyExpiryDate}
                    onChange={(e) => setPolicyExpiryDate(e.target.value)}
                    className="w-full h-10 px-3 border border-slate-300 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold text-slate-700 text-xs"
                  />
                </div>
              </div>

              {/* Any Premium Claim last year? */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <div>
                  <span className="block text-xs font-bold text-slate-800">
                    Did you make any policy claim last year?
                  </span>
                  <span className="block text-[10px] text-slate-400 font-medium">
                    No claims = No Claim Bonus (NCB) premium discounts.
                  </span>
                </div>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAnyClaimsLastYear(true)}
                    className={`py-1.5 px-4 rounded-lg text-xs font-black transition-all ${
                      anyClaimsLastYear
                        ? 'bg-red-500 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnyClaimsLastYear(false)}
                    className={`py-1.5 px-4 rounded-lg text-xs font-black transition-all ${
                      !anyClaimsLastYear
                        ? 'bg-green-600 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>

              {/* NCB Percentage Display Slider if no claims selected */}
              {!anyClaimsLastYear && (
                <div className="bg-green-50 border border-green-100/70 p-3 rounded-xl flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="block text-xs font-black text-green-800">
                      Auto-Calculated NCB Discount: {ncbPercent}%
                    </span>
                    <span className="block text-[10px] text-green-600 font-semibold">
                      Claim-free years accrued: {claimFreeYears} {claimFreeYears === 1 ? 'year' : 'years'} (max 50% discount)
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setClaimFreeYears(prev => Math.max(1, prev - 1))}
                      className="w-6 h-6 rounded-full bg-green-200 hover:bg-green-300 flex items-center justify-center font-black text-green-800 text-xs shadow-sm"
                    >
                      -
                    </button>
                    <span className="text-xs font-black text-green-800 font-mono w-4 text-center">{claimFreeYears}</span>
                    <button
                      type="button"
                      onClick={() => setClaimFreeYears(prev => Math.min(5, prev + 1))}
                      className="w-6 h-6 rounded-full bg-green-200 hover:bg-green-300 flex items-center justify-center font-black text-green-800 text-xs shadow-sm"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT PART: IDV WIDGET & SLIDER */}
        <div className="bg-[#FAFBFD] border border-slate-200/70 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-black text-[#0A1F5C] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-2.5">
              <Sliders className="w-4.5 h-4.5 text-blue-600" />
              Dynamic Market Value
            </h3>

            {brand && model ? (
              <div className="space-y-4">
                <div className="bg-white border border-blue-50 shadow-sm p-4 rounded-xl text-center">
                  <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Estimated IDV Range
                  </span>
                  <span className="block text-lg font-black text-blue-600 mt-0.5">
                    {formatCurrency(minIDV)} – {formatCurrency(maxIDV)}
                  </span>
                  <span className="block text-[9px] text-slate-400 font-medium mt-1">
                    Insured Declared Value based on age & make specs.
                  </span>
                </div>

                {/* IDV Slider slider control */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-500">Adjust IDV</span>
                    <span className="font-black text-[#0A1F5C] font-mono tracking-tight text-sm bg-blue-50 px-2 py-0.5 rounded-md">
                      {formatCurrency(adjustedIDV)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={minIDV}
                    max={maxIDV}
                    step={Math.round((maxIDV - minIDV) / 20)}
                    value={adjustedIDV}
                    onChange={(e) => setAdjustedIDV(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-slate-400">
                    <span>{formatCurrency(minIDV)}</span>
                    <span>{formatCurrency(maxIDV)}</span>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-3 flex gap-2 border border-blue-100">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-[10px] text-blue-700 leading-normal font-semibold">
                    <strong>Note:</strong> Higher IDV selection offers superior claims payout during theft or total damage, but slightly raises the base premium.
                  </p>
                </div>
              </div>
            ) : (
              <div className="h-44 flex items-center justify-center text-center">
                <span className="text-xs text-slate-400 font-bold max-w-[180px]">
                  Select make, brand, and year to dynamically generate IDV quotes slider.
                </span>
              </div>
            )}
          </div>

          <div className="bg-slate-100 p-3 rounded-xl flex items-center gap-2 border border-slate-200/50 mt-4">
            <ShieldCheck className="w-4 h-4 text-[#1A3C8F]" />
            <span className="text-[10px] text-slate-500 font-bold leading-none">
              IRDAI Certified Protection Calculator
            </span>
          </div>
        </div>
      </div>

      {/* FOOTER BUTTONS TIMELINE */}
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
          disabled={!isFormValid()}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 py-3 px-6 rounded-xl font-bold text-white shadow-lg disabled:shadow-none flex items-center gap-1.5 text-sm transition-all"
        >
          <span>Continue - Select Coverage</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
