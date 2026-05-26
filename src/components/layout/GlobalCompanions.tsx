/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  MessageSquare, 
  ArrowUp, 
  Smartphone, 
  X, 
  ShieldCheck, 
  HeartHandshake, 
  PhoneCall, 
  ExternalLink,
  Loader,
  Clock,
  Sparkles,
  Award,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from '../../utils/toast';

export const GlobalCompanions: React.FC = () => {
  const location = useLocation();
  
  // 1. Splash Loader State
  const [showSplash, setShowSplash] = useState(false);
  const [splashProgress, setSplashProgress] = useState(0);

  // 2. Back To Top State
  const [showScrollTop, setShowScrollTop] = useState(false);

  // 3. WhatsApp Panel State
  const [whatsappOpen, setWhatsappOpen] = useState(false);

  // 4. Smart PWA Install Banner State
  const [showInstallBanner, setShowInstallBanner] = useState(false);

  useEffect(() => {
    // Determine if first application load in this browser session
    const hasVisitedThisSession = sessionStorage.getItem('amis_was_splash_loaded');
    if (!hasVisitedThisSession) {
      setShowSplash(true);
      sessionStorage.setItem('amis_was_splash_loaded', 'true');
      
      // Increment session progress bar with dynamic timing ticks
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += Math.floor(Math.random() * 8) + 4;
        if (currentProgress >= 100) {
          currentProgress = 100;
          clearInterval(interval);
          setTimeout(() => {
            setShowSplash(false);
            toast.info('Welcome to Aditya Motor Insurance Premium Portal 🚙');
          }, 400);
        }
        setSplashProgress(currentProgress);
      }, 70);

      return () => clearInterval(interval);
    }
  }, []);

  useEffect(() => {
    // Scroll event listener for Back-to-Top visibility
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Visit Counter logic for PWA installation promo
    const visitStr = localStorage.getItem('amis_visit_total');
    let visitCount = visitStr ? parseInt(visitStr, 10) : 0;
    
    // Only increment when changing page path to simulate healthy browse patterns
    visitCount += 1;
    localStorage.setItem('amis_visit_total', visitCount.toString());

    const isDismissed = localStorage.getItem('amis_install_prompt_dismissed') === 'true';
    if (visitCount >= 2 && !isDismissed) {
      const bannerTimer = setTimeout(() => {
        setShowInstallBanner(true);
      }, 5000); // Wait 5s for natural browsing focus
      return () => clearTimeout(bannerTimer);
    }
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleDismissInstall = () => {
    setShowInstallBanner(false);
    localStorage.setItem('amis_install_prompt_dismissed', 'true');
    toast.success('PWA notification dismissed. You can install anytime from browser address bar!');
  };

  const handleTriggerWhatsAppChat = (department: string) => {
    setWhatsappOpen(false);
    toast.success(`Opening secure WhatsApp chat portal for Aditya Motor ${department}...`);
    // Simulated WhatsApp API trigger
    setTimeout(() => {
      window.open('https://wa.me/919876543210?text=Hello%20Aditya%20Motor%20Insurance,%20I%20need%20assistance', '_blank', 'noopener,noreferrer');
    }, 600);
  };

  const handleSimulatedPWAInstall = () => {
    setShowInstallBanner(false);
    localStorage.setItem('amis_install_prompt_dismissed', 'true');
    toast.success('🎉 Installing Aditya Motor as a high-performance desktop application! Double click your home screen icon.');
  };

  return (
    <>
      {/* A. BRANDED FIRST APP LOAD SPLASH SCREEN */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 z-[100000] bg-[#0A1F5C] flex flex-col items-center justify-center font-sans px-6"
          >
            <div className="max-w-md w-full text-center space-y-8">
              
              {/* Spinning / Glowing Badge Logo */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="relative w-28 h-28 mx-auto bg-gradient-to-tr from-[#1A3C8F] to-[#2563EB] rounded-3xl flex items-center justify-center shadow-2xl border border-white/10"
              >
                <div className="absolute inset-0 bg-white/5 rounded-3xl blur-md animate-pulse" />
                <svg 
                  viewBox="0 0 100 100" 
                  className="w-16 h-16 text-white"
                  aria-hidden="true"
                >
                  <path d="M50 15 L80 32 L80 65 L50 90 L20 65 L20 32 Z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M35 50 L45 61 L65 39" fill="none" stroke="#FACC15" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.div>

              <div className="space-y-2">
                <h1 className="text-white font-black font-poppins text-2xl tracking-tight">
                  ADITYA MOTOR
                </h1>
                <p className="text-blue-200 text-xs tracking-widest uppercase font-extrabold">
                  Insurance Services Pvt. Ltd.
                </p>
                <div className="flex items-center justify-center gap-1.5 text-xxs font-mono text-yellow-300 bg-white/5 border border-white/10 w-fit mx-auto px-2.5 py-1 rounded-full">
                  <Award className="w-3.5 h-3.5" /> IRDAI Intermediate Broker Lic 892
                </div>
              </div>

              {/* Loader Slider bar */}
              <div className="space-y-2">
                <div className="w-48 h-1 bg-white/15 rounded-full overflow-hidden mx-auto border border-white/5">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-400" 
                    style={{ width: `${splashProgress}%` }}
                  />
                </div>
                <div className="text-[10px] text-gray-400 font-mono font-bold">
                  INITIALIZING SECURE VAHAN SERVERS ... {splashProgress}%
                </div>
              </div>

              {/* Secure certification stamp */}
              <div className="text-xxs text-gray-400 flex items-center justify-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> 
                <span>256-Bit SSL Encrypted Broker Tunnel</span>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* B. GO-TO-TOP BUTTON */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={handleScrollToTop}
            title="Return to top of page"
            className="fixed bottom-24 right-4 sm:bottom-28 sm:right-6 z-[9985] bg-white text-[#0A1F5C] hover:bg-[#FAFBFD] border border-gray-150 p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center justify-center"
          >
            <ArrowUp className="w-4.5 h-4.5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* C. WHATSAPP FLOATING BUTTON WITH EXPANDING UTILITY PANEL */}
      <div className="fixed bottom-6 right-4 sm:right-6 z-[9985] font-sans text-left">
        <AnimatePresence>
          {whatsappOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-2xl border border-gray-150 p-5 mb-4 w-72 xs:w-80 overflow-hidden flex flex-col space-y-4"
            >
              
              {/* WhatsApp Profile Banner Header */}
              <div className="flex items-center gap-3 bg-emerald-600 p-4 -mx-5 -mt-5 text-white">
                <div className="relative w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-lg font-bold shrink-0">
                  💬
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full ring-2 ring-emerald-600" />
                </div>
                <div>
                  <h4 className="font-bold font-poppins text-xs">Aditya Motor Help Desk</h4>
                  <p className="text-[10px] text-emerald-100 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-200" /> Available: Mon-Sat 9 AM - 8 PM
                  </p>
                </div>
              </div>

              {/* Dialogue Bubble */}
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xxs text-gray-600 leading-normal">
                Namaste! Welcome to our customer interface. Select a department desk below to trigger direct WhatsApp support loops instantly.
              </div>

              {/* Quick links to departments */}
              <div className="space-y-2">
                <button
                  onClick={() => handleTriggerWhatsAppChat('General Support')}
                  className="w-full flex items-center justify-between p-2.5 bg-emerald-50/50 hover:bg-emerald-50 border border-emerald-100/50 hover:border-emerald-200 hover:scale-101 rounded-xl text-left transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <HeartHandshake className="w-4 h-4 text-emerald-600" />
                    <div>
                      <span className="block font-bold text-slate-800 text-[11px]">General Cover Support</span>
                      <span className="block text-[8px] text-gray-400">Quotes assistance and policies downloads</span>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-500" />
                </button>

                <button
                  onClick={() => handleTriggerWhatsAppChat('Claims & Surveyor Desk')}
                  className="w-full flex items-center justify-between p-2.5 bg-blue-50/50 hover:bg-blue-50 border border-blue-100/50 hover:border-blue-200 hover:scale-101 rounded-xl text-left transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#1A3C8F]" />
                    <div>
                      <span className="block font-bold text-slate-800 text-[11px]">Accident Claims Desk</span>
                      <span className="block text-[8px] text-gray-400">Surveyor coordination and garage cashless</span>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-blue-500" />
                </button>
              </div>

              {/* Office Call fallback */}
              <a
                href="tel:+912067890123"
                className="w-full text-center py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold font-poppins text-[10px] uppercase rounded-lg border border-slate-200 transition-colors inline-block"
              >
                📞 Direct Baner Pune Office Landline
              </a>

            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Toggle Button */}
        <button
          onClick={() => setWhatsappOpen(prev => !prev)}
          className={`flex items-center gap-2 font-bold font-poppins text-xs px-4 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-104 cursor-pointer text-white ${
            whatsappOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-emerald-500 hover:bg-emerald-600'
          }`}
        >
          {whatsappOpen ? (
            <>
              <X className="w-4.5 h-4.5" />
              <span>Close Help Desk</span>
            </>
          ) : (
            <>
              <MessageSquare className="w-4.5 h-4.5 animate-bounce" />
              <span>💬 Chat with us</span>
            </>
          )}
        </button>
      </div>

      {/* D. SMART PWA INSTALL SMART PREVIEW BANNER */}
      <AnimatePresence>
        {showInstallBanner && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="fixed top-20 left-4 z-[9970] max-w-sm w-full bg-white border border-gray-150 p-4.5 rounded-2xl shadow-xl flex items-start gap-3.5 text-left font-sans"
          >
            <div className="p-2.5 bg-blue-50 text-[#1A3C8F] rounded-xl shrink-0 mt-0.5">
              <Smartphone className="w-4.5 h-4.5" />
            </div>

            <div className="space-y-2 flex-grow">
              <div className="space-y-0.5">
                <h5 className="font-extrabold font-poppins text-xs text-[#0A1F5C] flex items-center gap-1.5">
                  📱 Install Mobile App <span className="text-[8px] bg-emerald-50 text-emerald-700 px-1.5 py-0.25 rounded-sm font-bold tracking-wider uppercase">PWA Pervasive</span>
                </h5>
                <p className="text-gray-500 text-xxs leading-normal">
                  Add Aditya Motor portal to your home screen. File claims and get real-time renewal push warnings with zero download cost!
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1 font-poppins">
                <button
                  onClick={handleSimulatedPWAInstall}
                  className="bg-[#0A1F5C] hover:bg-[#2563EB] text-white font-black text-[10px] px-3.5 py-1.5 rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-1"
                >
                  Install Now <ExternalLink className="w-2.5 h-2.5" />
                </button>
                <button
                  onClick={handleDismissInstall}
                  className="p-1.5 hover:bg-slate-100 rounded-md text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
