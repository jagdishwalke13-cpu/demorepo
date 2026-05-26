/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

interface QuoteProgressProps {
  currentStep: number;
}

const STEPS = [
  { id: 1, name: 'Vehicle', label: 'Step 1' },
  { id: 2, name: 'Details', label: 'Step 2' },
  { id: 3, name: 'Coverage', label: 'Step 3' },
  { id: 4, name: 'Add-ons', label: 'Step 4' },
  { id: 5, name: 'Contact', label: 'Step 5' },
  { id: 6, name: 'Results', label: 'Step 6' }
];

export const QuoteProgress: React.FC<QuoteProgressProps> = ({ currentStep }) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 mb-8 sm:mb-12">
      {/* ProgressBar lines */}
      <div className="relative flex justify-between items-center w-full">
        {/* Background Grey Line */}
        <div className="absolute top-[18px] left-0 right-0 h-1 bg-slate-200 rounded-full z-0" />

        {/* Dynamic Blue Completion Line */}
        <motion.div 
          className="absolute top-[18px] left-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full z-0"
          initial={{ width: '0%' }}
          animate={{ width: `${((currentStep - 1) / 5) * 100}%` }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        />

        {/* Step Nodes */}
        {STEPS.map((step) => {
          const isCompleted = currentStep > step.id;
          const isActive = currentStep === step.id;

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center select-none group">
              {/* Icon Container rounded node */}
              <motion.div
                initial={false}
                animate={{
                  scale: isActive ? 1.15 : 1,
                  backgroundColor: isCompleted 
                    ? '#16A34A' // Green for completed
                    : isActive 
                      ? '#1A3C8F' // Deep blue for active
                      : '#FFFFFF', // White for pending
                  borderColor: isCompleted 
                    ? '#16A34A' 
                    : isActive 
                      ? '#1A3C8F' 
                      : '#CBD5E1'
                }}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 flex items-center justify-center font-bold text-xs sm:text-sm shadow-md transition-shadow duration-200 ${
                  isActive ? 'ring-4 ring-blue-100' : ''
                } ${isCompleted ? 'text-white' : isActive ? 'text-white' : 'text-slate-500'}`}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5 text-white stroke-[3px]" />
                ) : (
                  <span>{step.id}</span>
                )}
              </motion.div>

              {/* Title & subtitle descriptions */}
              <div className="mt-2 text-center">
                <span className={`block text-[10px] font-bold uppercase tracking-wider ${
                  isActive ? 'text-[#1A3C8F]' : 'text-slate-400'
                }`}>
                  {step.label}
                </span>
                <span className={`block text-xs font-extrabold font-sans mt-0.5 ${
                  isActive ? 'text-[#0A1F5C] font-black scale-105' : 'text-slate-500 font-semibold'
                }`}>
                  {step.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
