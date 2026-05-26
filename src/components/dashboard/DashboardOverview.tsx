/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldAlert, ShieldCheck, CheckCircle2, TrendingUp, Calendar, 
  ArrowRight, Download, RefreshCw, AlertCircle, Clock, BatteryCharging, Award,
  MapPin, HelpCircle
} from 'lucide-react';
import { Policy, Claim } from '../../types';

interface DashboardOverviewProps {
  policies: Policy[];
  claims: Claim[];
  onTabChange: (tab: string) => void;
  onRenewPolicy: (policyId: string) => void;
  onViewPolicyDetails: (policy: Policy) => void;
  onFileClaimSelect: (policy: Policy) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  policies,
  claims,
  onTabChange,
  onRenewPolicy,
  onViewPolicyDetails,
  onFileClaimSelect
}) => {
  // Stats calculations
  const activeCount = policies.filter(p => p.status === 'Active').length;
  // Let the Swift policy be counted as the renewal due since it expires soon
  const renewalDueCount = 1;
  const settledClaimsCount = claims.filter(c => c.status === 'Settled' || c.status === 'Approved').length;
  const totalPremiumPaid = policies.reduce((sum, p) => sum + p.premiumPaid, 0);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Recent Activity Feed
  const feedItems = [
    { id: 1, type: 'download', text: 'Policy downloaded', date: '3 days ago', icon: Download, color: 'text-blue-500 bg-blue-50' },
    { id: 2, type: 'email', text: 'Renewal reminder sent to your email', date: '5 days ago', icon: Calendar, color: 'text-indigo-500 bg-indigo-50' },
    { id: 3, type: 'settled', text: 'Claim #CLM-2024-001 settled — ₹28,000', date: '2 months ago', icon: CheckCircle2, color: 'text-green-500 bg-green-50' },
    { id: 4, type: 'issued', text: 'Policy issued for Swift Dzire', date: '10 months ago', icon: Award, color: 'text-amber-500 bg-amber-50' },
  ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* WELCOME BANNER CARD */}
      <div className="bg-gradient-to-r from-[#0A1F5C] via-[#1A3C8F] to-[#2563EB] text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 bottom-0 top-0 opacity-10 flex items-center justify-center p-4">
          <Clock className="w-56 h-56" />
        </div>
        <div className="relative z-10 space-y-3 max-w-xl">
          <span className="bg-blue-500/20 text-blue-200 border border-blue-400/20 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
            Customer Dashboard
          </span>
          <h2 className="text-2xl md:text-3xl font-black font-sans tracking-tight">
            Good morning, Rahul! ☀️
          </h2>
          <p className="text-sm text-blue-100 font-semibold leading-relaxed">
            You have {activeCount} active policies and {renewalDueCount} renewal due in 23 days. Your digital wallet covers all standard accident recovery assistance.
          </p>
        </div>
      </div>

      {/* EMERGENCY EXPIRING ALERT SECTION (ORANGE CARD) */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-2xl p-5 shadow-lg border border-orange-400/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-white/20 border border-white/10 flex items-center justify-center">
            <ShieldAlert className="w-6 h-6 text-yellow-200" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-orange-50 tracking-tight flex items-center gap-2">
              ⚠️ EXPIRATION REMINDER
            </h4>
            <p className="text-sm font-black text-white mt-0.5">
              Your Swift Dzire policy expires on 14 March 2025 — <span className="underline decoration-yellow-300 decoration-2">23 days left!</span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onTabChange('renewals')}
          className="px-5 py-2.5 bg-yellow-300 hover:bg-yellow-400 text-[#0A1F5C] font-black text-xs rounded-xl shadow-md transition-all self-end md:self-auto cursor-pointer"
        >
          Renew Now &rarr;
        </button>
      </div>

      {/* STATS CARDS ROW */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {([
          { 
            title: 'Active Policies', 
            val: activeCount, 
            caption: 'Fully protected assets', 
            icon: ShieldCheck, 
            color: 'text-indigo-600 bg-indigo-50 border-indigo-100' 
          },
          { 
            title: 'Upcoming Renewals', 
            val: renewalDueCount, 
            caption: 'Required action in <30d', 
            icon: RefreshCw, 
            color: 'text-amber-600 bg-amber-50 border-amber-100' 
          },
          { 
            title: 'Claims Settled', 
            val: settledClaimsCount, 
            caption: 'Cashless garage repairs', 
            icon: CheckCircle2, 
            color: 'text-emerald-600 bg-emerald-50 border-emerald-100' 
          },
          { 
            title: 'Total Premium Paid', 
            val: formatCurrency(totalPremiumPaid), 
            caption: 'Consolidated accounts', 
            icon: TrendingUp, 
            color: 'text-blue-600 bg-blue-50 border-blue-100' 
          }
        ]).map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="bg-white border border-slate-200 rounded-2xl p-4.5 hover:shadow-md transition-all">
              <div className="flex justify-between items-start">
                <div className="space-y-0.5 text-left">
                  <span className="block text-[10px] uppercase font-black text-slate-400 tracking-wider">
                    {card.title}
                  </span>
                  <span className="block text-xl md:text-2xl font-black text-[#0A1F5C] font-sans tracking-tight">
                    {card.val}
                  </span>
                </div>
                <div className={`p-2 rounded-xl border ${card.color}`}>
                  <Icon className="w-5 h-5 flex-shrink-0" />
                </div>
              </div>
              <span className="block text-[10px] font-semibold text-slate-400 mt-3 border-t border-slate-50 pt-2">
                {card.caption}
              </span>
            </div>
          );
        })}
      </div>

      {/* MAIN DOCK GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column (2/3 width): POLICY QUICK VIEW CARDS */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-extrabold text-base text-[#0A1F5C] tracking-tight">My Policies (Quick View)</h3>
            <button 
              onClick={() => onTabChange('policies')} 
              className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-0.5"
            >
              See All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {policies.map((p) => {
              const isSwift = p.makeModel.toLowerCase().includes('swift') || p.plateNumber === 'MH12AB1234';
              const isBike = p.vehicleType === '2wheeler';
              const isRenewDue = isSwift;

              return (
                <div 
                  key={p.id} 
                  className={`bg-white rounded-2xl border p-5 transition-all relative overflow-hidden ${
                    isSwift ? 'border-orange-200 ring-2 ring-orange-500/5' : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3.5 border-b border-slate-100 pb-3.5 mb-3.5">
                    <div className="space-y-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{isBike ? '🏍️' : '🚗'}</span>
                        <h4 className="font-extrabold text-slate-800 text-sm tracking-tight leading-snug">
                          {p.makeModel} | <span className="font-mono text-slate-500 font-bold">{p.plateNumber}</span>
                        </h4>
                      </div>
                      <p className="text-[10px] text-slate-400 font-bold">
                        PROVIDER: {isSwift ? 'HDFC Ergo' : 'Bajaj Allianz'} &bull; INSURANCE TYPE: {isSwift ? 'Comprehensive' : 'Third Party'}
                      </p>
                      <p className="text-[10px] text-slate-400 font-bold font-mono uppercase">
                        Policy Contract: {p.policyNo || `POL-AMIS-${p.id}`}
                      </p>
                    </div>

                    <div className="text-left sm:text-right flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1.5 bg-slate-50 sm:bg-transparent px-3 py-1 sm:p-0 rounded-xl w-full sm:w-auto">
                      <span className={`text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                        isRenewDue 
                          ? 'bg-orange-50 text-orange-600 border border-orange-100 animate-pulse' 
                          : 'bg-green-50 text-green-600 border border-green-100'
                      }`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        ACTIVE
                      </span>
                      <p className="text-[10px] text-slate-500 font-semibold font-mono">
                        Valid till: {p.endDate}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
                    <div className="flex gap-4">
                      <div>
                        <span className="block text-[8px] font-bold text-slate-400 uppercase">Insured Declared Value</span>
                        <strong className="block text-slate-600 mt-0.5">{formatCurrency(isSwift ? 485000 : 52000)}</strong>
                      </div>
                      <div>
                        <span className="block text-[8px] font-bold text-slate-400 uppercase">Annual Premium</span>
                        <strong className="block text-[#1A3C8F] mt-0.5">{formatCurrency(p.premiumPaid)} / yr</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto self-stretch sm:self-auto justify-end">
                      <button
                        onClick={() => alert(`Mock policy PDF brochure dispatched to your download cache for plate ${p.plateNumber}.`)}
                        className="p-1.5 hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-lg border border-slate-200"
                        title="Download Certificate File"
                        type="button"
                      >
                        <Download className="w-4 h-4" />
                      </button>

                      {isRenewDue && (
                        <button
                          onClick={() => onRenewPolicy(p.id)}
                          className="px-3.5 h-8 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg cursor-pointer text-[11px]"
                          type="button"
                        >
                          Renew &bull; 23d left
                        </button>
                      )}

                      <button
                        onClick={() => onFileClaimSelect(p)}
                        className="px-3.5 h-8 bg-blue-50 hover:bg-blue-100 text-[#1A3C8F] font-bold border border-blue-100 rounded-lg cursor-pointer text-[11px]"
                        type="button"
                      >
                        File Claim
                      </button>

                      <button
                        onClick={() => onViewPolicyDetails(p)}
                        className="px-3.5 h-8 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg cursor-pointer text-[11px]"
                        type="button"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column (1/3 width): RENEWAL TIMELINE & ACTIVITIES */}
        <div className="space-y-6">
          
          {/* RENEWAL TIMELINE CARD */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 text-left shadow-sm">
            <h4 className="font-extrabold text-sm text-[#0A1F5C] border-b border-slate-100 pb-2 mb-4 tracking-tight flex items-center gap-1.5">
              <Calendar className="w-4.5 h-4.5 text-blue-600" /> Account Renewal Timeline
            </h4>
            
            <div className="space-y-4 font-semibold text-xs text-slate-600 relative pl-4 border-l border-slate-100">
              {/* Swift Expiration */}
              <div className="relative space-y-1">
                <div className="absolute -left-[21px] top-0.5 w-2.5 h-2.5 rounded-full bg-red-500 ring-4 ring-red-100" />
                <div className="flex justify-between items-center">
                  <span className="font-extrabold text-slate-900">Swift Dzire (MH12AB1234)</span>
                  <span className="text-[9px] bg-red-50 text-red-600 px-1.5 py-0.5 rounded font-black uppercase">
                    RED &lt; 30d
                  </span>
                </div>
                <p className="text-[10px] text-slate-400">Expires: 14-Mar-2025 &bull; Comprehensive</p>
              </div>

              {/* Activa Expiration */}
              <div className="relative space-y-1">
                <div className="absolute -left-[21px] top-0.5 w-2.5 h-2.5 rounded-full bg-green-500 ring-4 ring-green-100" />
                <div className="flex justify-between items-center">
                  <span className="font-extrabold text-slate-900">Honda Activa (MH12XY5678)</span>
                  <span className="text-[9px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded font-black uppercase">
                    GREEN &gt; 60d
                  </span>
                </div>
                <p className="text-[10px] text-slate-400">Expires: 30-Jun-2025 &bull; Third Party</p>
              </div>
            </div>
          </div>

          {/* RECENT ACTIVITY CARD */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 text-left shadow-sm">
            <h4 className="font-extrabold text-sm text-[#0A1F5C] border-b border-slate-100 pb-2 mb-4 tracking-tight">
              Recent Account Activities
            </h4>
            
            <div className="space-y-4">
              {feedItems.map((item) => {
                const FeedIcon = item.icon;
                return (
                  <div key={item.id} className="flex gap-3 text-xs">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${item.color}`}>
                      <FeedIcon className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5 text-left">
                      <p className="font-bold text-slate-700 leading-snug">{item.text}</p>
                      <span className="text-[9px] font-extrabold text-slate-400 uppercase font-mono tracking-wider">{item.date}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
