/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Shield, Eye, Settings, X, CheckSquare, Square, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);
  
  // Consent toggles
  const [prefs, setPrefs] = useState({
    essential: true, // Always locked true
    functional: true,
    analytics: true,
    marketing: false
  });

  useEffect(() => {
    const savedConsent = localStorage.getItem('amis_cookie_consent');
    if (!savedConsent) {
      // Show consent banner 1.5 seconds after page loads for excellent pacing
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      const savedPrefs = localStorage.getItem('amis_cookie_preferences');
      if (savedPrefs) {
        setPrefs(JSON.parse(savedPrefs));
      }
    }
  }, []);

  const handleAcceptAll = () => {
    const allOn = { essential: true, functional: true, analytics: true, marketing: true };
    setPrefs(allOn);
    localStorage.setItem('amis_cookie_consent', 'all');
    localStorage.setItem('amis_cookie_preferences', JSON.stringify(allOn));
    setIsVisible(false);
  };

  const handleRejectNonEssential = () => {
    const essentialOnly = { essential: true, functional: false, analytics: false, marketing: false };
    setPrefs(essentialOnly);
    localStorage.setItem('amis_cookie_consent', 'essential_only');
    localStorage.setItem('amis_cookie_preferences', JSON.stringify(essentialOnly));
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('amis_cookie_consent', 'custom');
    localStorage.setItem('amis_cookie_preferences', JSON.stringify(prefs));
    setShowPreferencesModal(false);
    setIsVisible(false);
  };

  const togglePreference = (key: keyof typeof prefs) => {
    if (key === 'essential') return; // Enforce lock
    setPrefs(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  if (!isVisible && !showPreferencesModal) return null;

  return (
    <>
      {/* 1. BOTTOM BANNER */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="fixed bottom-4 sm:bottom-6 left-4 right-4 md:left-[50%] md:right-auto md:w-[680px] md:translate-x-[-50%] z-[9990] bg-[#0A1F5C] text-white p-5 rounded-2xl md:rounded-3xl shadow-2xl border border-blue-900/30 font-sans"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 text-left">
              <div className="space-y-1 sm:max-w-[62%]">
                <span className="flex items-center gap-1.5 text-yellow-300 text-xs font-bold uppercase tracking-wider">
                  🍪 Cookie Shield Transparency
                </span>
                <p className="text-blue-100 text-xs font-medium leading-relaxed">
                  We use cookies and unified tracking lanes to optimize your motor estimates, prefill VAHAN checkups, and deliver relevant cashless garage options. Read our{' '}
                  <Link to="/privacy" className="text-yellow-300 underline font-semibold hover:text-yellow-400">
                    Cookie Policy
                  </Link>.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap sm:flex-col md:flex-row items-center gap-2 w-full sm:w-auto shrink-0">
                <button
                  onClick={handleAcceptAll}
                  className="flex-1 sm:flex-initial text-center bg-yellow-400 hover:bg-yellow-300 text-[#081F5C] hover:scale-102 transition-all font-black font-poppins text-xs px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Accept All
                </button>
                
                <button
                  onClick={() => setShowPreferencesModal(true)}
                  className="flex-1 sm:flex-initial text-center bg-white/10 hover:bg-white/20 hover:scale-102 transition-all text-white font-bold font-poppins text-xs px-4 py-2.5 rounded-xl border border-white/5 cursor-pointer"
                >
                  Configure
                </button>

                <button
                  onClick={handleRejectNonEssential}
                  className="w-full md:w-auto text-center bg-transparent hover:underline text-xs text-blue-200 mt-1 hover:text-white transition-colors"
                >
                  Reject Non-Essential
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. PREFERENCES MODAL */}
      <AnimatePresence>
        {showPreferencesModal && (
          <div className="fixed inset-0 z-[9995] flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs cursor-pointer"
              onClick={() => setShowPreferencesModal(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg bg-white rounded-3xl border border-gray-150 shadow-2xl p-6 md:p-8 flex flex-col font-sans"
            >
              
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-gray-100">
                <div className="space-y-1 text-left">
                  <h3 className="text-[#0A1F5C] font-black font-poppins text-lg md:text-xl flex items-center gap-2">
                    🛡️ Cookie Preferences
                  </h3>
                  <p className="text-gray-500 text-xs">
                    Choose what tracking technologies you authorize on Aditya Motor portal.
                  </p>
                </div>
                <button
                  onClick={() => setShowPreferencesModal(false)}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cookie lanes options list */}
              <div className="py-5 space-y-4 text-left overflow-y-auto max-h-[42vh]">
                
                {/* Lane A: Essential */}
                <div className="flex items-start gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <button className="mt-1 cursor-default text-[#1A3C8F] shrink-0" disabled>
                    <CheckSquare className="w-5 h-5" />
                  </button>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 font-bold font-poppins text-xs text-slate-800">
                      Essential Cookies <span className="text-[9px] bg-slate-200 text-slate-600 px-1.5 py-0.25 rounded-sm">Required</span>
                    </div>
                    <p className="text-[#64748B] text-xxs leading-relaxed">
                      Necessary for base routing, secure payments, login verification states, and VAHAN simulator parameters. They cannot be toggled off.
                    </p>
                  </div>
                </div>

                {/* Lane B: Functional */}
                <div 
                  onClick={() => togglePreference('functional')}
                  className="flex items-start gap-4 p-3 hover:bg-slate-50/50 rounded-xl cursor-pointer border border-[#E2E8F0] transition-colors"
                >
                  <button className="mt-1 text-blue-600 shrink-0">
                    {prefs.functional ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-gray-400" />}
                  </button>
                  <div className="space-y-0.5">
                    <div className="font-bold font-poppins text-xs text-slate-800 flex items-center gap-1.5">
                      Functional Cookies <span className="text-[10px] text-emerald-500 font-bold bg-emerald-50 px-1.5 py-0.25 rounded-sm">Recommended</span>
                    </div>
                    <p className="text-[#64748B] text-xxs leading-relaxed">
                      Allows persisting last calculated quotes, premium coverage customizations, and your vehicle registration fields so you skip repetitive entries.
                    </p>
                  </div>
                </div>

                {/* Lane C: Analytics */}
                <div 
                  onClick={() => togglePreference('analytics')}
                  className="flex items-start gap-4 p-3 hover:bg-slate-50/50 rounded-xl cursor-pointer border border-[#E2E8F0] transition-colors"
                >
                  <button className="mt-1 text-blue-600 shrink-0">
                    {prefs.analytics ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-gray-400" />}
                  </button>
                  <div className="space-y-0.5">
                    <div className="font-bold font-poppins text-xs text-slate-800">Analytics Monitoring</div>
                    <p className="text-[#64748B] text-xxs leading-relaxed">
                      Helps our engineering desk trace page load latency, hotjar heatmap layouts, and calculate statistics of customer journeys to make claims settlement interface fluid.
                    </p>
                  </div>
                </div>

                {/* Lane D: Marketing */}
                <div 
                  onClick={() => togglePreference('marketing')}
                  className="flex items-start gap-4 p-3 hover:bg-slate-50/50 rounded-xl cursor-pointer border border-[#E2E8F0] transition-colors"
                >
                  <button className="mt-1 text-blue-600 shrink-0">
                    {prefs.marketing ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-gray-400" />}
                  </button>
                  <div className="space-y-0.5">
                    <div className="font-bold font-poppins text-xs text-slate-800">Behavioral Marketing</div>
                    <p className="text-[#64748B] text-xxs leading-relaxed">
                      Used to display customized discount alerts, motor reminders for renewals via push, and premium offers matching Pune or Mumbai RTO brackets.
                    </p>
                  </div>
                </div>

              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3 font-poppins">
                <button
                  onClick={() => setShowPreferencesModal(false)}
                  className="text-gray-500 font-semibold hover:text-[#0A1F5C] text-xs px-4 py-2 rounded-xl transition-all hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSavePreferences}
                  className="bg-[#0A1F5C] hover:bg-[#2563EB] text-white font-black text-xs px-5 py-2.5 rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" /> Save Preferences
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
