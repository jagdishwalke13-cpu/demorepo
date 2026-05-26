/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search, PhoneCall, Compass, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { SeoHelper } from '../components/common/SEOHelper';

export const NotFoundPage: React.FC = () => {
  const triggerGlobalSearch = () => {
    // Custom event to show spotlight search modal from anywhere
    window.dispatchEvent(new Event('amis-open-search'));
  };

  return (
    <div className="bg-[#F8FAFF] min-h-[80vh] flex items-center justify-center px-4 py-16 select-none">
      <SeoHelper 
        title="Page Not Found" 
        description="The page you are looking for has taken a detour on the road. Return to Aditya Motor Insurance Services home page or contact our Baner Pune support desk."
        canonicalPath="/404"
        robots="noindex, nofollow"
      />
      
      <div className="max-w-xl w-full text-center space-y-8">
        
        {/* Animated Off-road Car Illustration Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-150 shadow-md relative overflow-hidden"
        >
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

          {/* Branded red detour car SVG */}
          <div className="relative h-44 w-full flex items-center justify-center mx-auto mb-6">
            <svg 
              viewBox="0 0 300 120" 
              className="w-full h-full max-w-[280px]"
              aria-hidden="true"
            >
              {/* Road Lane */}
              <path d="M 10 100 Q 150 90 290 100" fill="none" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
              <path d="M 10 100 Q 150 90 290 100" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" />
              
              {/* Off-road detour track */}
              <path d="M 130 95 Q 180 50 220 55" fill="none" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="3 4" strokeLinecap="round" />
              
              {/* Compass symbol in sky */}
              <circle cx="50" cy="35" r="18" fill="#EFF6FF" />
              <path d="M 50 25 L 54 35 L 50 45 L 46 35 Z" fill="#2563EB" />
              
              {/* Sign Post */}
              <g transform="translate(110, 50)">
                <line x1="15" y1="50" x2="15" y2="10" stroke="#64748B" strokeWidth="3" />
                <rect x="0" y="10" width="30" height="15" rx="3" fill="#0A1F5C" />
                {/* Arrow sign */}
                <polygon points="30,17.5 24,11 24,24" fill="#0A1F5C" />
                <text x="15" y="20" fill="#FACC15" fontSize="8" fontWeight="bold" textAnchor="middle">❓ 404</text>
              </g>

              {/* Detoured Car */}
              <g transform="translate(195, 28)">
                {/* Car Shadow */}
                <ellipse cx="25" cy="32" rx="20" ry="4" fill="#E2E8F0" />
                
                {/* Car Body */}
                <path d="M 8 20 C 8 16, 12 10, 20 10 C 24 10, 26 8, 30 8 C 36 8, 42 16, 42 20 C 45 22, 45 28, 40 28 L 6 28 C 3 28, 3 22, 8 20 Z" fill="#EF4444" />
                
                {/* Windows */}
                <path d="M 20 13 L 23 13 L 25 15 L 20 15 Z" fill="#DBEAFE" />
                <path d="M 27 13 L 31 13 L 33 16 L 27 16 Z" fill="#DBEAFE" />

                {/* Wheels */}
                <circle cx="14" cy="28" r="5" fill="#334155" />
                <circle cx="14" cy="28" r="2" fill="#E2E8F0" />
                <circle cx="34" cy="28" r="5" fill="#334155" />
                <circle cx="34" cy="28" r="2" fill="#E2E8F0" />
                
                {/* Light */}
                <polygon points="43,21 53,18 53,24" fill="#FEF08A" opacity="0.6" />
                
                {/* Detour Alert Indicator */}
                <g transform="translate(20, -18)">
                  <circle cx="5" cy="5" r="7" fill="#F59E0B" />
                  <text x="5" y="8" fill="#FFFFFF" fontSize="8" fontWeight="bold" textAnchor="middle">!</text>
                </g>
              </g>
            </svg>
          </div>

          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-700 text-xs font-bold rounded-full border border-red-100">
              <AlertCircle className="w-3.5 h-3.5" /> 404 Route Detour
            </span>
            <h2 className="text-[#0A1F5C] font-black font-poppins text-2xl">
              Oops! This road doesn't exist.
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm mx-auto">
              The page you're looking for has taken an unexpected detour into non-vahan registries. Let's get you back on track safely.
            </p>
          </div>
        </motion.div>

        {/* Action Triggers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Back to Home */}
          <Link
            to="/"
            style={{ display: 'flex' }}
            className="w-full flex-col items-center justify-center p-4 bg-[#0A1F5C] hover:bg-[#2563EB] text-white rounded-2xl shadow-sm transition-all gap-1 text-center"
          >
            <Home className="w-5 h-5 text-yellow-300" />
            <span className="font-bold font-poppins text-xs tracking-wider uppercase mt-1">Back To Home</span>
          </Link>

          {/* Trigger search overlay */}
          <button
            onClick={triggerGlobalSearch}
            className="w-full flex flex-col items-center justify-center p-4 bg-white border border-gray-200 hover:border-blue-300 text-slate-700 hover:text-[#2563EB] rounded-2xl shadow-xs transition-all gap-1 text-center cursor-pointer"
          >
            <Search className="w-5 h-5 text-slate-400" />
            <span className="font-bold font-poppins text-xs tracking-wider uppercase mt-1">Search Content</span>
          </button>

          {/* Contact Support */}
          <Link
            to="/contact"
            style={{ display: 'flex' }}
            className="w-full flex-col items-center justify-center p-4 bg-white border border-gray-200 hover:border-blue-300 text-slate-700 hover:text-[#2563EB] rounded-2xl shadow-xs transition-all gap-1 text-center"
          >
            <PhoneCall className="w-5 h-5 text-emerald-500" />
            <span className="font-bold font-poppins text-xs tracking-wider uppercase mt-1">Get Support</span>
          </Link>

        </div>

      </div>
    </div>
  );
};
