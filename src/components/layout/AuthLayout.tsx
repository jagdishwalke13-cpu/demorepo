/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, ShieldCheck, Car, FileText, CheckCircle2, Star } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen pt-[72px] flex flex-col lg:flex-row bg-[#F8FAFF]">
      
      {/* LEFT PANEL: 55% Width (Desktop Only) */}
      <div className="hidden lg:flex w-[55%] bg-gradient-to-br from-[#0A1F5C] via-[#1A3C8F] to-[#2563EB] text-white p-12 flex-col justify-between relative overflow-hidden select-none">
        {/* Soft background glow circles */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        
        {/* Top: Large brand tagline */}
        <div className="space-y-3 z-10">
          <span className="inline-block bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md">
            Aditya Protection Engine
          </span>
          <h1 className="text-4xl font-black font-poppins tracking-tight leading-none text-white">
            Secure & Simple <br />
            <span className="text-blue-300">Motor Insurance.</span>
          </h1>
          <p className="text-slate-200 text-sm font-semibold max-w-sm">
            Instant digital checking, OTP-backed verification, and certified paperless motor protection.
          </p>
        </div>

        {/* Middle: Brand Illustration & Animated Bullets */}
        <div className="space-y-12 z-10 py-6">
          
          {/* Mock Dashboard / Illustration Panel */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md max-w-md shadow-xl relative"
          >
            {/* Visual Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-300">
                  <Car className="w-4.5 h-4.5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-300 leading-none">Vehicle Protection ID</p>
                  <p className="text-xs font-black font-mono mt-0.5 uppercase tracking-wide">MH-12-ED-2026</p>
                </div>
              </div>
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] font-black px-2 py-0.5 rounded uppercase font-mono">
                Active
              </span>
            </div>

            {/* Illustration content columns */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/40 p-3.5 rounded-xl border border-white/5 flex flex-col justify-between h-24">
                <ShieldCheck className="w-8 h-8 text-emerald-400" />
                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">Security Gate</p>
                  <p className="text-[11px] font-extrabold text-white">256-bit Encrypted</p>
                </div>
              </div>
              
              <div className="bg-slate-900/40 p-3.5 rounded-xl border border-white/5 flex flex-col justify-between h-24">
                <FileText className="w-8 h-8 text-blue-300" />
                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">Registry Feed</p>
                  <p className="text-[11px] font-extrabold text-white">VAHAN Audited</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Animated feature bullets */}
          <div className="space-y-4 max-w-md">
            {[
              "Secure 256-bit encrypted login",
              "OTP verified account — no password needed",
              "All your policies in one dashboard"
            ].map((bullet, idx) => (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
                key={idx}
                className="flex items-center gap-3 text-sm font-bold"
              >
                <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                <span className="text-slate-100">{bullet}</span>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Bottom: Client Testimonial Quote */}
        <div className="border-t border-white/10 pt-6 max-w-md z-10 space-y-3">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-4 h-4 text-yellow-300 fill-yellow-300" />
            ))}
          </div>
          <p className="text-xs text-slate-200 italic font-semibold leading-relaxed">
            "OTP verification on Aditya mobile works like magic. Payment via UPI is instantaneous and the policy reaches my email immediately. Absolutely seamless portal!"
          </p>
          <p className="text-[10px] font-black tracking-widest uppercase text-blue-300">
            — Rahul Sharma, Pune | Honda City
          </p>
        </div>

      </div>

      {/* RIGHT PANEL: 45% Width (Desktop & Mobile) */}
      <div className="flex-1 lg:w-[45%] flex items-center justify-center p-4 sm:p-8 lg:p-12 min-h-[calc(100vh-72px)] bg-white">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>

    </div>
  );
};
