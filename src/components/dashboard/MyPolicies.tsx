/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, Filter, FileText, ArrowUpDown, ArrowRight, BookOpen, User, Calendar, ShieldCheck, HelpCircle } from 'lucide-react';
import { Policy } from '../../types';

interface MyPoliciesProps {
  policies: Policy[];
  onViewPolicyDetails: (policy: Policy) => void;
  onRenewPolicyHandler: (policyId: string) => void;
}

export const MyPoliciesOrder: React.FC<MyPoliciesProps> = ({
  policies,
  onViewPolicyDetails,
  onRenewPolicyHandler
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Active' | 'Expired' | 'Renewal Due'>('All');
  const [sortBy, setSortBy] = useState<'expiry' | 'premium' | 'vehicle'>('expiry');

  const processedPolicies = useMemo(() => {
    let result = [...policies];

    // 1. Filter status
    if (filterType === 'Active') {
      result = result.filter(p => p.status === 'Active');
    } else if (filterType === 'Expired') {
      result = result.filter(p => p.status === 'Expired');
    } else if (filterType === 'Renewal Due') {
      result = result.filter(p => p.plateNumber === 'MH12AB1234'); // Under 30 days Swift Dzire
    }

    // 2. Search query (plate or contractNo)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().replace(/[^a-z0-9]/g, '');
      result = result.filter(p => {
        const textToSearch = (p.plateNumber + p.policyNo + p.makeModel).toLowerCase().replace(/[^a-z0-9]/g, '');
        return textToSearch.includes(q);
      });
    }

    // 3. Sort query
    result.sort((a, b) => {
      if (sortBy === 'expiry') {
        const dateA = new Date(a.endDate.split('-').reverse().join('-')).getTime() || 0;
        const dateB = new Date(b.endDate.split('-').reverse().join('-')).getTime() || 0;
        return dateA - dateB;
      } else if (sortBy === 'premium') {
        return b.premiumPaid - a.premiumPaid;
      } else if (sortBy === 'vehicle') {
        return a.makeModel.localeCompare(b.makeModel);
      }
      return 0;
    });

    return result;
  }, [policies, filterType, searchQuery, sortBy]);

  return (
    <div className="space-y-6 font-sans text-left">
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-[#0A1F5C] tracking-tight">Registered Policy Licenses</h2>
        <p className="text-xs text-slate-500 mt-1">
          Review, filter, download, or renew active vehicle policies on Aditya VAHAN Ledger.
        </p>
      </div>

      {/* FILTER CONTROLS BAR */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        
        {/* Search Input Box */}
        <div className="relative flex-1">
          <input
            type="text"
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl focus:outline-none text-xs font-semibold text-[#0A1F5C]"
            placeholder="Search by plate e.g. MH12AB1234, or Contract No..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
        </div>

        {/* Filters Tabs row */}
        <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl">
          {(['All', 'Active', 'Expired', 'Renewal Due'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setFilterType(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === tab ? 'bg-white text-[#1A3C8F] shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 border-l border-slate-100 pl-4">
          <ArrowUpDown className="w-4 h-4 text-slate-400" />
          <select
            className="bg-transparent text-xs font-bold text-[#0A1F5C] focus:outline-none cursor-pointer"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
          >
            <option value="expiry">Sort by Expiry Date</option>
            <option value="premium">Sort by Premium</option>
            <option value="vehicle">Sort by Model Name</option>
          </select>
        </div>

      </div>

      {/* POLICIES RENDER ENGINE */}
      {processedPolicies.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center max-w-md mx-auto space-y-4">
          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
            <Filter className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-extrabold text-[#0A1F5C] text-sm">No Matching Policies Found</h4>
            <p className="text-xs text-slate-500">Try modifying your search text, toggling status filter tabs, or reset fields.</p>
          </div>
          <button
            onClick={() => { setSearchQuery(''); setFilterType('All'); }}
            className="px-4 py-2 bg-[#1A3C8F] hover:bg-blue-700 text-white font-bold text-xs rounded-xl cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {processedPolicies.map(p => {
            const isExpired = p.status === 'Expired';
            const isRenewDue = p.plateNumber === 'MH12AB1234'; // Swift Dzire is under 30 days
            
            return (
              <div 
                key={p.id} 
                className={`bg-white rounded-2xl border p-5 transition-all flex flex-col justify-between hover:shadow-md ${
                  isExpired 
                    ? 'border-slate-100 bg-slate-50/50 opacity-75' 
                    : isRenewDue 
                      ? 'border-orange-200 ring-1 ring-orange-500/20' 
                      : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="inline-block bg-[#0A1F5C] text-white font-mono font-black text-[10px] px-2.5 py-1 rounded">
                      {p.plateNumber}
                    </span>
                    <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                      isExpired 
                        ? 'bg-slate-250 text-slate-500' 
                        : isRenewDue 
                          ? 'bg-orange-50 text-orange-600 border border-orange-100 animate-pulse' 
                          : 'bg-green-50 text-green-600 border border-green-100'
                    }`}>
                      {p.status}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-[#0A1F5C] text-base leading-snug">
                    {p.makeModel}
                  </h3>
                  <p className="text-[10px] text-slate-400 font-bold font-mono mt-0.5">
                    POLICY ID: {p.policyNo}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mt-4 border-t border-b border-slate-100 py-3 text-xs">
                    <div>
                      <span className="block text-[8px] font-bold text-slate-400 uppercase">Coverage Form</span>
                      <strong className="block text-slate-700 mt-0.5">{p.planName}</strong>
                    </div>
                    <div>
                      <span className="block text-[8px] font-bold text-slate-400 uppercase">Expiry Term</span>
                      <strong className="block text-slate-700 mt-0.5 font-mono">{p.endDate}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div>
                    <span className="block text-[8px] font-bold text-slate-400 uppercase">Annual Premium</span>
                    <span className="text-sm font-black text-[#1A3C8F]">₹{p.premiumPaid.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {isRenewDue && (
                      <button
                        onClick={(e) => { e.stopPropagation(); onRenewPolicyHandler(p.id); }}
                        className="px-3.5 h-8 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg text-[10px] cursor-pointer"
                      >
                        Renew Now
                      </button>
                    )}
                    <button
                      onClick={() => onViewPolicyDetails(p)}
                      className="px-3.5 h-8 bg-blue-50 hover:bg-blue-100 text-[#1A3C8F] font-bold border border-blue-100 rounded-lg text-[10px] flex items-center gap-1 cursor-pointer"
                    >
                      View Details &rarr;
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
