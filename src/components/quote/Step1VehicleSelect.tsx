/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Car, Bike, Truck, ArrowRight, Search, FileText } from 'lucide-react';
import { MOCK_VAHAN_DB } from '../../utils/constants';

interface Step1VehicleSelectProps {
  vehicleType: '2wheeler' | '4wheeler' | 'commercial';
  setVehicleType: (type: '2wheeler' | '4wheeler' | 'commercial') => void;
  policyType: 'new' | 'renewal';
  setPolicyType: (type: 'new' | 'renewal') => void;
  plateNumber: string;
  setPlateNumber: (plate: string) => void;
  selectedState: string;
  setSelectedState: (state: string) => void;
  onVehicleAutofilled: (vehicleData: any) => void;
  onNext: () => void;
}

const INDIAN_STATES = [
  'Maharashtra (MH)', 'Delhi (DL)', 'Karnataka (KA)', 'Haryana (HR)', 
  'Tamil Nadu (TN)', 'Telangana (TS)', 'Gujarat (GJ)', 'Uttar Pradesh (UP)', 
  'West Bengal (WB)', 'Rajasthan (RJ)', 'Punjab (PB)', 'Kerala (KL)', 
  'Andhra Pradesh (AP)', 'Madhya Pradesh (MP)', 'Bihar (BR)'
];

export const Step1VehicleSelect: React.FC<Step1VehicleSelectProps> = ({
  vehicleType,
  setVehicleType,
  policyType,
  setPolicyType,
  plateNumber,
  setPlateNumber,
  selectedState,
  setSelectedState,
  onVehicleAutofilled,
  onNext
}) => {
  const [error, setError] = useState<string | null>(null);
  const [searchingVahan, setSearchingVahan] = useState(false);
  const [autofillSuccess, setAutofillSuccess] = useState<string | null>(null);

  // Auto uppercase and format inputs (spaces or hyphens mapping)
  const handlePlateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.toUpperCase();
    // remove non-alphanumeric except spaces and dashes
    raw = raw.replace(/[^A-Z0-9\s-]/g, '');
    setPlateNumber(raw);
    setError(null);
    setAutofillSuccess(null);
  };

  // VAHAN instant lookup simulation
  const handleVahanCheck = () => {
    const formatted = plateNumber.replace(/[\s-]/g, '').trim();
    if (!formatted) {
      setError('Please enter a vehicle registration number e.g. MH12GP1234');
      return;
    }

    setSearchingVahan(true);
    setError(null);
    setAutofillSuccess(null);

    setTimeout(() => {
      setSearchingVahan(false);
      // Try to find exact match in mock database
      let match = Object.values(MOCK_VAHAN_DB).find(
        v => v.plateNumber.replace(/[\s-]/g, '').toUpperCase() === formatted
      );

      if (match) {
        onVehicleAutofilled(match);
        setVehicleType(match.vehicleType);
        setPolicyType('renewal');
        setAutofillSuccess(`Successfully fetched details for ${match.make} ${match.model}!`);
      } else {
        setError('Vehicle not found. Would you like to proceed with manual registration instead?');
      }
    }, 700);
  };

  const handleQuickDemoPlate = (demoPlate: string) => {
    setPlateNumber(demoPlate);
    setError(null);
    setAutofillSuccess(null);
    setSearchingVahan(true);

    setTimeout(() => {
      setSearchingVahan(false);
      let match = Object.values(MOCK_VAHAN_DB).find(
        v => v.plateNumber === demoPlate
      );
      if (match) {
        onVehicleAutofilled(match);
        setVehicleType(match.vehicleType);
        setPolicyType('renewal');
        setAutofillSuccess(`Autofilled demo: ${match.make} ${match.model}`);
      }
    }, 500);
  };

  const isFormValid = () => {
    if (policyType === 'renewal') {
      return plateNumber.trim().length >= 6;
    }
    return selectedState !== '';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xl p-6 sm:p-10 max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-black text-[#0A1F5C] tracking-tight">
          Tell us about your vehicle
        </h2>
        <p className="text-slate-500 mt-2 text-sm sm:text-base">
          Get real-time quotes by providing some basic car, bike, or truck credentials.
        </p>
      </div>

      {/* 1. Policy Type Toggle Selection */}
      <div className="mb-8">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 text-center">
          What are you looking for?
        </label>
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          <button
            type="button"
            onClick={() => setPolicyType('new')}
            className={`py-3 px-5 rounded-xl font-bold text-sm transition-all duration-300 border ${
              policyType === 'new'
                ? 'bg-[#1A3C8F] text-white border-[#1A3C8F] shadow-lg shadow-blue-100'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            New Vehicle Policy
          </button>
          <button
            type="button"
            onClick={() => setPolicyType('renewal')}
            className={`py-3 px-5 rounded-xl font-bold text-sm transition-all duration-300 border ${
              policyType === 'renewal'
                ? 'bg-[#1A3C8F] text-white border-[#1A3C8F] shadow-lg shadow-blue-100'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Renew Existing Policy
          </button>
        </div>
      </div>

      {/* 2. Vehicle Icon Cards Grid Selection */}
      <div className="mb-8 font-sans">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 text-center">
          Select Vehicle Category
        </label>
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { id: '4wheeler', name: 'Car', icon: Car, emoji: '🚗' },
            { id: '2wheeler', name: '2-Wheeler', icon: Bike, emoji: '🏍️' },
            { id: 'commercial', name: 'Commercial', icon: Truck, emoji: '🚛' }
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = vehicleType === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setVehicleType(item.id as any)}
                className={`py-4 px-3 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all duration-300 group shadow-sm ${
                  isSelected
                    ? 'border-[#1A3C8F] bg-blue-50/50 ring-2 ring-[#1A3C8F]/10'
                    : 'border-slate-200 bg-white hover:border-[#1A3C8F] hover:shadow-md'
                }`}
              >
                <div className={`p-3 rounded-full transition-transform duration-300 group-hover:scale-110 ${
                  isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`text-xs font-black tracking-tight ${
                  isSelected ? 'text-[#0A1F5C]' : 'text-slate-600 font-bold'
                }`}>
                  {item.name} {item.emoji}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Conditional Fields based on policyType */}
      <div className="max-w-md mx-auto mb-10">
        {policyType === 'renewal' ? (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Registration Number Plate (Standard Indian Format)
            </label>
            <div className="flex gap-2">
              <div className="relative flex-grow">
                <input
                  type="text"
                  placeholder="e.g. MH-12-GP-1234"
                  value={plateNumber}
                  onChange={handlePlateChange}
                  className={`w-full h-12 px-4 uppercase font-mono font-bold border rounded-xl tracking-wider text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-lg ${
                    error ? 'border-red-400 focus:border-red-400' : 'border-slate-300 focus:border-blue-500'
                  }`}
                />
              </div>
              <button
                type="button"
                onClick={handleVahanCheck}
                disabled={searchingVahan || plateNumber.replace(/[\s-]/g, '').trim().length < 6}
                className="bg-[#1A3C8F] hover:bg-blue-800 disabled:bg-slate-200 text-white px-5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all text-sm whitespace-nowrap"
              >
                {searchingVahan ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    Lookup
                  </>
                )}
              </button>
            </div>

            {/* Hint message / Autofill indicator */}
            {autofillSuccess && (
              <p className="mt-2 text-xs font-bold text-green-600 flex items-center gap-1.5 animate-pulse">
                <FileText className="w-3.5 h-3.5" />
                {autofillSuccess}
              </p>
            )}

            {error ? (
              <p className="mt-2 text-xs font-bold text-red-500">{error}</p>
            ) : (
              <p className="mt-1.5 text-[11px] font-semibold text-slate-400">
                Format standard: MH12AB1234, or BH: 22BH5678AB
              </p>
            )}

            {/* Quick seeds labels to make evaluation extremely direct */}
            <div className="mt-4 pt-4 border-t border-slate-100">
              <span className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-2">
                Click any simulation plate below to live test VAHAN lookup:
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { plate: 'MH-12-GP-1234', desc: 'Tata Nexon (Car)' },
                  { plate: 'HR-26-BR-0011', desc: 'RE Classic 350 (Bike)' },
                  { plate: 'WB-02-TT-4040', desc: 'Tata Yodha (Truck)' }
                ].map((demo) => (
                  <button
                    key={demo.plate}
                    type="button"
                    onClick={() => handleQuickDemoPlate(demo.plate)}
                    className="py-1 px-2.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 font-mono text-xs rounded-lg text-slate-600 border border-slate-200 font-bold transition-all flex items-center gap-1"
                  >
                    <span>⚡ {demo.plate}</span>
                    <span className="text-[10px] text-slate-400">({demo.desc})</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Select Registration State
            </label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full h-12 px-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-semibold text-slate-800"
            >
              <option value="">-- Choose State --</option>
              {INDIAN_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* 4. Submission Next Trigger Row */}
      <div className="flex justify-end pt-4 border-t border-slate-100 max-w-xl mx-auto">
        <button
          type="button"
          onClick={onNext}
          disabled={!isFormValid()}
          className="w-full sm:w-auto h-12 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 px-8 rounded-xl font-bold text-white shadow-lg disabled:shadow-none flex items-center justify-center gap-2 transition-all"
        >
          <span>Next - Vehicle Details</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
