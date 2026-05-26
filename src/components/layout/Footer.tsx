/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Shield, 
  Mail, 
  Phone, 
  MapPin, 
  Heart, 
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  MessageCircle,
  ExternalLink
} from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();

  const isAuthPage = ['/register', '/verify-email', '/login', '/forgot-password', '/auth'].includes(location.pathname);

  if (isAuthPage) {
    return (
      <footer className="bg-[#050F2E] text-slate-400 py-6 select-none font-semibold text-xs text-center border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-300">
            <span>🔒 256-bit SSL Encrypted</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] uppercase tracking-wide">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span className="text-white/15">|</span>
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
          <p>© {currentYear} Aditya Motor Insurance Services. All Rights Reserved.</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-[#0A1F5C] text-slate-300 font-sans border-t-4 border-[#2563EB]">
      
      {/* TOP FOOTER (4 columns, 2x2 on tablet, 1 col stacked on mobile) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* COLUMN 1 — BRAND */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#2563EB] rounded-2xl flex items-center justify-center text-white shadow-sm">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-lg font-black font-poppins text-white leading-none">
                Aditya Motor
              </span>
              <span className="block text-[9px] tracking-widest text-blue-400 font-black uppercase mt-0.5">
                Insurance Services
              </span>
            </div>
          </div>
          
          <p className="text-gray-300 text-xs sm:text-sm font-semibold leading-relaxed max-w-sm">
            Drive Safe. Stay Covered. Simple online motor comparison, instant renewals, 24-hr claim payouts.
          </p>

          <div className="space-y-2 text-xs text-slate-400 font-semibold font-mono">
            <p className="flex items-center gap-1">
              <span className="text-[#2563EB]">●</span> IRDAI Licensed Intermediary | Reg. No. 982
            </p>
            <p className="flex items-center gap-1">
              <span className="text-[#2563EB]">●</span> CIN: U66010MH2024PTC123456
            </p>
            <p className="flex items-center gap-1">
              <span className="text-[#2563EB]">●</span> GST: 27AAAAA1111A1Z1
            </p>
          </div>

          {/* Social Icons circle white, hover -> brand colors */}
          <div className="space-y-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-black">Follow Our Communities</p>
            <div className="flex flex-wrap gap-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center transition-all hover:bg-[#1877F2] hover:scale-105 active:scale-95"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center transition-all hover:bg-[#E1306C] hover:scale-105 active:scale-95"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center transition-all hover:bg-slate-950 hover:scale-105 active:scale-95"
                title="Twitter/X"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center transition-all hover:bg-[#0077B5] hover:scale-105 active:scale-95"
                title="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center transition-all hover:bg-[#FF0000] hover:scale-105 active:scale-95"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center transition-all hover:bg-[#25D366] hover:scale-105 active:scale-95"
                title="WhatsApp Support"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* COLUMN 2 — INSURANCE PRODUCTS */}
        <div className="space-y-4">
          <h4 className="text-white text-xs font-black uppercase tracking-widest border-b border-white/10 pb-2 font-poppins">
            Insurance Products
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm font-semibold">
            <li>
              <Link to="/quote?type=car" className="hover:text-white hover:underline transition-colors block">
                Car Insurance
              </Link>
            </li>
            <li>
              <Link to="/quote?type=2wheeler" className="hover:text-white hover:underline transition-colors block">
                Two Wheeler Insurance
              </Link>
            </li>
            <li>
              <Link to="/quote?type=commercial" className="hover:text-white hover:underline transition-colors block">
                Commercial Vehicle Insurance
              </Link>
            </li>
            <li>
              <Link to="/quote?type=car" className="hover:text-white hover:underline transition-colors block">
                Taxi Insurance
              </Link>
            </li>
            <li>
              <Link to="/quote?type=car" className="hover:text-white hover:underline transition-colors block">
                Electric Vehicle Insurance
              </Link>
            </li>
            <li>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="hover:text-white hover:underline transition-colors text-left block focus:outline-none cursor-pointer"
              >
                Renew Policy
              </button>
            </li>
          </ul>
        </div>

        {/* COLUMN 3 — QUICK LINKS */}
        <div className="space-y-4">
          <h4 className="text-white text-xs font-black uppercase tracking-widest border-b border-white/10 pb-2 font-poppins">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm font-semibold">
            <li>
              <Link to="/" className="hover:text-white hover:underline transition-colors block">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white hover:underline transition-colors block">
                About Us
              </Link>
            </li>
            <li>
              <button 
                onClick={() => {
                  const el = document.getElementById('how-it-works');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                  else window.scrollTo({ top: 800, behavior: 'smooth' });
                }}
                className="hover:text-white hover:underline transition-colors text-left block focus:outline-none cursor-pointer"
              >
                How It Works
              </button>
            </li>
            <li>
              <Link to="/dashboard" className="hover:text-white hover:underline transition-colors block">
                Claims Center
              </Link>
            </li>
            <li>
              <Link to="/vehicle-lookup" className="hover:text-white hover:underline transition-colors block">
                Track Your Policy
              </Link>
            </li>
            <li>
              <Link to="/quote" className="hover:text-white hover:underline transition-colors block">
                Compare Plans
              </Link>
            </li>
            <li>
              <Link to="/quote" className="hover:text-white hover:underline transition-colors block">
                EMI Calculator
              </Link>
            </li>
            <li>
              <Link to="/garage-locator" className="hover:text-white hover:underline transition-colors block">
                Garage Locator
              </Link>
            </li>
          </ul>
        </div>

        {/* COLUMN 4 — SUPPORT & LEGAL */}
        <div className="space-y-4">
          <h4 className="text-white text-xs font-black uppercase tracking-widest border-b border-white/10 pb-2 font-poppins">
            Support & Legal
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm font-semibold">
            <li>
              <Link to="/contact" className="hover:text-white hover:underline transition-colors block">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-white hover:underline transition-colors block">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-white hover:underline transition-colors block">
                Insurance Blog
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-white hover:underline transition-colors block">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-white hover:underline transition-colors block">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-white hover:underline transition-colors block">
                Cookie Policy
              </Link>
            </li>
            <li>
              <Link to="/sitemap" className="hover:text-white hover:underline transition-colors block">
                Sitemap
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white hover:underline transition-colors block">
                Grievance Redressal
              </Link>
            </li>
            <li>
              <a 
                href="https://policyholder.gov.in" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-white hover:underline transition-colors inline-flex items-center gap-1"
              >
                <span>IRDAI Consumer Portal</span>
                <ExternalLink className="w-3 h-3 text-blue-400" />
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* MIDDLE FOOTER: Insurer Partner Logos Strip */}
      <div className="bg-white/5 border-y border-white/10 select-none py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-between gap-4">
          <p className="text-[10px] uppercase font-black text-slate-400 tracking-wider">
            Consolidated Licensed Carrier Partners
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-black text-slate-400 font-mono tracking-widest">
            <span>HDFC ERGO</span>
            <span className="text-white/10">•</span>
            <span>ICICI LOMBARD</span>
            <span className="text-white/10">•</span>
            <span>TATA AIG</span>
            <span className="text-white/10">•</span>
            <span>BAJAJ ALLIANZ</span>
            <span className="text-white/10">•</span>
            <span>DIGIT</span>
            <span className="text-white/10">•</span>
            <span>ACKO</span>
            <span className="text-white/10">•</span>
            <span>NEW INDIA</span>
            <span className="text-white/10">•</span>
            <span>SBI GENERAL</span>
          </div>
        </div>
      </div>

      {/* BOTTOM FOOTER BAR */}
      <div className="bg-[#050F2E] text-slate-400 py-6 select-none font-semibold text-xs text-center border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p>© {currentYear} Aditya Motor Insurance Services. All Rights Reserved.</p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] uppercase tracking-wide">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <span className="text-white/15">|</span>
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
            <span className="text-white/15">|</span>
            <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
          
          <div className="flex items-center justify-center gap-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-[#EF4444] fill-current" />
            <span>in India 🇮🇳</span>
          </div>
        </div>
      </div>

      {/* FOOTER LEGAL DISCLAIMER */}
      <div className="bg-[#030A20] text-slate-500 py-6 select-none text-[10px] sm:text-xxs leading-relaxed font-semibold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-1 max-w-4xl font-sans">
          <p>
            Aditya Motor Insurance Services Pvt. Ltd. is behaving as a simulated high-precision insurance comparison broker model interface for demonstration and training. IRDAI licensed registry Reg. No. 982. Insurance is a subject matter of solicitation. Please read the policy terms and conditions, wordings, benefits, coverage definitions, and deductibles booklet carefully before making a purchase.
          </p>
          <p className="text-slate-600">
            Platform graphics, vector logos, simulated VAHAN government records, premium quotes, and checkout triggers are provided solely for visual experience simulation and evaluation.
          </p>
        </div>
      </div>

    </footer>
  );
};
