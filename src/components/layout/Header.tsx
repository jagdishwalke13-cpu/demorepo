/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  PhoneCall,
  User,
  LogOut,
  FileText,
  Search,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  RefreshCw,
  PlusCircle,
  BarChart4,
  CheckSquare,
  ClipboardList,
  MessageCircle,
  Facebook,
  Instagram,
  ArrowRight
} from 'lucide-react';

export const Header: React.FC = () => {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  // State Management
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [insuranceDropdownOpen, setInsuranceDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileInsuranceOpen, setMobileInsuranceOpen] = useState(false);
  
  // Persistent announcement bar closed state
  const [showAnnouncement, setShowAnnouncement] = useState(() => {
    const saved = localStorage.getItem('amis_announcement_closed');
    return saved !== 'true';
  });

  // Track page scroll to activate glassmorphism styles
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 12) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on path transition
  useEffect(() => {
    setMobileMenuOpen(false);
    setInsuranceDropdownOpen(false);
    setUserDropdownOpen(false);
    setMobileInsuranceOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  const closeAnnouncement = () => {
    setShowAnnouncement(false);
    localStorage.setItem('amis_announcement_closed', 'true');
  };

  // Active state flags
  const isHomeActive = location.pathname === '/';
  const isRenewActive = location.pathname === '/quote' && location.search.includes('action=renew');
  const isClaimsActive = location.pathname === '/dashboard' && location.search.includes('tab=claims');
  const isTrackActive = location.pathname === '/vehicle-lookup';
  const isAboutActive = location.pathname === '/about';
  const isContactActive = location.pathname === '/contact';
  const isGarageActive = location.pathname === '/garage-locator';
  const isBlogActive = location.pathname === '/blog';

  const isAuthPage = ['/register', '/verify-email', '/login', '/forgot-password', '/auth'].includes(location.pathname);

  if (isAuthPage) {
    return (
      <header
        className="fixed top-0 left-0 right-0 z-[1000] bg-white border-b border-gray-100 flex items-center px-4 sm:px-6 lg:px-8"
        style={{ height: '72px' }}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center">
          <Link to="/" className="flex items-center gap-2.5 group select-none">
            <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-200">
              <Shield className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="block text-base sm:text-lg font-black font-poppins tracking-tight text-[#1A3C8F] group-hover:text-[#2563EB] transition-all">
                Aditya Motor
              </span>
              <span className="block text-[9px] font-extrabold tracking-wider text-gray-400 uppercase leading-none">
                Insurance Services
              </span>
            </div>
          </Link>
        </div>
      </header>
    );
  }

  return (
    <>
      {/* 1. ANNOUNCEMENT BAR */}
      <AnimatePresence>
        {showAnnouncement && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 36, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-full bg-gradient-to-r from-[#1A3C8F] via-[#2563EB] to-[#0A1F5C] text-white flex items-center justify-between px-4 text-xs font-semibold relative overflow-hidden z-[1001]"
          >
            {/* Infinite Marquee on Mobile / Desktop */}
            <div className="flex-1 flex justify-center items-center overflow-hidden">
              <div className="whitespace-nowrap flex gap-4 animate-[marquee_18s_linear_infinite] hover:pause-marquee">
                <span className="flex items-center gap-1.5">
                  🎉 Get <strong className="text-yellow-300">20% off</strong> on new car insurance this month! Use code: <strong className="font-mono bg-white/20 px-2 py-0.5 rounded text-white tracking-widest text-[10px]">ADITYA20</strong>
                </span>
                <span className="hidden md:inline-block text-white/40">|</span>
                <span className="hidden md:inline-flex items-center gap-1.5">
                  🛡️ Complete paperless policy renewal backed by VAHAN systems under 2 minutes
                </span>
              </div>
            </div>
            
            <button
              onClick={closeAnnouncement}
              aria-label="Close advertisement"
              className="p-1 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. FIXED NAVBAR STAGE */}
      <header
        className={`fixed left-0 right-0 z-[1000] transition-all duration-300 ${
          showAnnouncement ? 'top-[36px]' : 'top-0'
        } ${
          isScrolled
            ? 'bg-white/92 backdrop-blur-md shadow-[0_2px_20px_rgba(26,60,143,0.12)] border-b border-gray-100/50'
            : 'bg-white border-b border-gray-100'
        }`}
        style={{ height: '72px' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            
            {/* LEFT LOGO COLUMN */}
            <Link to="/" className="flex items-center gap-2.5 group select-none">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-200"
              >
                <Shield className="w-5.5 h-5.5" />
              </motion.div>
              <div>
                <span className="block text-base sm:text-lg font-black font-poppins tracking-tight text-[#1A3C8F] group-hover:text-[#2563EB] transition-all">
                  Aditya Motor
                </span>
                <span className="block text-[9px] font-extrabold tracking-wider text-gray-400 uppercase leading-none">
                  Insurance Services
                </span>
              </div>
            </Link>

            {/* CENTER DESKTOP NAV */}
            <nav className="hidden xl:flex items-center gap-6 h-full font-poppins text-xs font-bold tracking-wider select-none">
              {/* Home */}
              <Link
                to="/"
                className={`relative py-5 transition-colors text-[#0A1F5C] hover:text-[#2563EB] ${
                  isHomeActive ? 'text-[#2563EB] font-black' : 'font-semibold text-gray-500'
                }`}
              >
                HOME
                {isHomeActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2563EB] rounded-full"
                  />
                )}
              </Link>

              {/* Insurance Interactive Dropdown */}
              <div
                className="relative py-5 h-full flex items-center cursor-pointer"
                onMouseEnter={() => setInsuranceDropdownOpen(true)}
                onMouseLeave={() => setInsuranceDropdownOpen(false)}
              >
                <button
                  type="button"
                  className={`flex items-center gap-1 text-[#0A1F5C] hover:text-[#2563EB] transition-colors focus:outline-none ${
                    insuranceDropdownOpen ? 'text-[#2563EB] font-black' : 'font-semibold text-gray-500'
                  }`}
                >
                  INSURANCE
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${insuranceDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* MEGA DROPDOWN PANEL */}
                <AnimatePresence>
                  {insuranceDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="absolute left-1/2 -translate-x-1/2 top-full w-[540px] bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 p-6 flex flex-col gap-6"
                    >
                      <div className="grid grid-cols-2 gap-6">
                        
                        {/* Column Left: By Vehicle Type */}
                        <div className="space-y-3.5 text-left">
                          <p className="text-[10px] font-black tracking-widest text-[#1A3C8F] uppercase border-b border-gray-100 pb-1.5">
                            By Vehicle Type
                          </p>
                          <ul className="space-y-2 text-xs text-gray-600 font-semibold font-sans">
                            <li>
                              <Link 
                                to="/quote?type=car" 
                                className="flex items-center gap-2 p-1.5 hover:bg-[#F8FAFF] hover:text-[#1A3C8F] rounded-lg transition-all"
                              >
                                <span className="text-sm">🚗</span> Car Insurance
                              </Link>
                            </li>
                            <li>
                              <Link 
                                to="/quote?type=2wheeler" 
                                className="flex items-center gap-2 p-1.5 hover:bg-[#F8FAFF] hover:text-[#1A3C8F] rounded-lg transition-all"
                              >
                                <span className="text-sm">🏍️</span> Two Wheeler Insurance
                              </Link>
                            </li>
                            <li>
                              <Link 
                                to="/quote?type=commercial" 
                                className="flex items-center gap-2 p-1.5 hover:bg-[#F8FAFF] hover:text-[#1A3C8F] rounded-lg transition-all"
                              >
                                <span className="text-sm">🚛</span> Commercial Vehicle
                              </Link>
                            </li>
                            <li>
                              <Link 
                                to="/quote" 
                                className="flex items-center gap-2 p-1.5 hover:bg-[#F8FAFF] hover:text-[#1A3C8F] rounded-lg transition-all"
                              >
                                <span className="text-sm">🚕</span> Taxi/Cab Insurance
                              </Link>
                            </li>
                            <li>
                              <Link 
                                to="/quote" 
                                className="flex items-center gap-2 p-1.5 hover:bg-[#F8FAFF] hover:text-[#1A3C8F] rounded-lg transition-all"
                              >
                                <span className="text-sm">🚐</span> Bus Insurance
                              </Link>
                            </li>
                          </ul>
                        </div>

                        {/* Column Right: By Need */}
                        <div className="space-y-3.5 text-left">
                          <p className="text-[10px] font-black tracking-widest text-[#1A3C8F] uppercase border-b border-gray-100 pb-1.5">
                            By Need
                          </p>
                          <ul className="space-y-2 text-xs text-gray-600 font-semibold font-sans">
                            <li>
                              <Link 
                                to="/quote?action=renew" 
                                className="flex items-center gap-2 p-1.5 hover:bg-[#F8FAFF] hover:text-[#1A3C8F] rounded-lg transition-all"
                              >
                                <RefreshCw className="w-3.5 h-3.5 text-blue-500" /> Renew Existing Policy
                              </Link>
                            </li>
                            <li>
                              <Link 
                                to="/quote" 
                                className="flex items-center gap-2 p-1.5 hover:bg-[#F8FAFF] hover:text-[#1A3C8F] rounded-lg transition-all"
                              >
                                <PlusCircle className="w-3.5 h-3.5 text-emerald-500" /> Buy New Policy
                              </Link>
                            </li>
                            <li>
                              <Link 
                                to="/quote" 
                                className="flex items-center gap-2 p-1.5 hover:bg-[#F8FAFF] hover:text-[#1A3C8F] rounded-lg transition-all"
                              >
                                <BarChart4 className="w-3.5 h-3.5 text-purple-500" /> Compare Plans
                              </Link>
                            </li>
                            <li>
                              <Link 
                                to="/dashboard" 
                                className="flex items-center gap-2 p-1.5 hover:bg-[#F8FAFF] hover:text-[#1A3C8F] rounded-lg transition-all"
                              >
                                <CheckSquare className="w-3.5 h-3.5 text-amber-500" /> Check Policy Status
                              </Link>
                            </li>
                            <li>
                              <Link 
                                to="/vehicle-lookup" 
                                className="flex items-center gap-2 p-1.5 hover:bg-[#F8FAFF] hover:text-[#1A3C8F] rounded-lg transition-all"
                              >
                                <ClipboardList className="w-3.5 h-3.5 text-indigo-500" /> Policy by Number Plate
                              </Link>
                            </li>
                          </ul>
                        </div>

                      </div>

                      {/* BOTTOM BANNER inside Mega Dropdown */}
                      <div className="bg-[#F8FAFF] p-3 rounded-xl border border-blue-50 flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#0A1F5C]">
                          🎯 Get instant quote in 60s — No papers
                        </span>
                        <Link
                          to="/quote"
                          className="px-3.5 py-1.5 bg-[#1A3C8F] hover:bg-[#2563EB] text-white font-bold text-[10px] rounded-lg transition-colors flex items-center gap-1"
                        >
                          Get Quote Now <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Renew */}
              <Link
                to="/quote?action=renew"
                className={`relative py-5 transition-colors text-[#0A1F5C] hover:text-[#2563EB] ${
                  isRenewActive ? 'text-[#2563EB] font-black' : 'font-semibold text-gray-500'
                }`}
              >
                RENEW POLICY
                {isRenewActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2563EB] rounded-full"
                  />
                )}
              </Link>

              {/* Claims */}
              <Link
                to="/dashboard?tab=claims"
                className={`relative py-5 transition-colors text-[#0A1F5C] hover:text-[#2563EB] ${
                  isClaimsActive ? 'text-[#2563EB] font-black' : 'font-semibold text-gray-500'
                }`}
              >
                CLAIMS
                {isClaimsActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2563EB] rounded-full"
                  />
                )}
              </Link>

              {/* Track */}
              <Link
                to="/vehicle-lookup"
                className={`relative py-5 transition-colors text-[#0A1F5C] hover:text-[#2563EB] ${
                  isTrackActive ? 'text-[#2563EB] font-black' : 'font-semibold text-gray-500'
                }`}
              >
                TRACK VEHICLE
                {isTrackActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2563EB] rounded-full"
                  />
                )}
              </Link>

              {/* About */}
              <Link
                to="/about"
                className={`relative py-5 transition-colors text-[#0A1F5C] hover:text-[#2563EB] ${
                  isAboutActive ? 'text-[#2563EB] font-black' : 'font-semibold text-gray-500'
                }`}
              >
                ABOUT US
                {isAboutActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2563EB] rounded-full"
                  />
                )}
              </Link>

              {/* Contact */}
              <Link
                to="/contact"
                className={`relative py-5 transition-colors text-[#0A1F5C] hover:text-[#2563EB] ${
                  isContactActive ? 'text-[#2563EB] font-black' : 'font-semibold text-gray-500'
                }`}
              >
                CONTACT
                {isContactActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2563EB] rounded-full"
                  />
                )}
              </Link>

              {/* Garage Locator */}
              <Link
                to="/garage-locator"
                className={`relative py-5 transition-colors text-[#0A1F5C] hover:text-[#2563EB] ${
                  isGarageActive ? 'text-[#2563EB] font-black' : 'font-semibold text-gray-500'
                }`}
              >
                GARAGES
                {isGarageActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2563EB] rounded-full"
                  />
                )}
              </Link>

              {/* Blog */}
              <Link
                to="/blog"
                className={`relative py-5 transition-colors text-[#0A1F5C] hover:text-[#2563EB] ${
                  isBlogActive ? 'text-[#2563EB] font-black' : 'font-semibold text-gray-500'
                }`}
              >
                BLOG
                {isBlogActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2563EB] rounded-full"
                  />
                )}
              </Link>

            </nav>

            {/* RIGHT SIDE SECTION */}
            <div className="hidden xl:flex items-center gap-4">
              
              {/* Toll-free number */}
              <a 
                href="tel:18005552026" 
                className="flex items-center gap-2 group text-[#1A3C8F] hover:text-[#2563EB] transition-colors font-mono font-bold text-xs bg-blue-50/55 px-3.5 py-2 rounded-xl border border-blue-100/50"
              >
                <PhoneCall className="w-4 h-4 text-[#2563EB] group-hover:animate-bounce" />
                <span>1800-419-8888</span>
              </a>

              {/* User login / dashboard */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2.5 bg-[#F8FAFF] hover:bg-blue-50 px-3.5 py-1.5 border border-blue-100 rounded-xl transition-all cursor-pointer"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB]">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-left font-sans">
                      <span className="block text-[10px] text-gray-400 font-bold leading-none">Holder</span>
                      <span className="block text-xs font-black text-[#0A1F5C] truncate max-w-[100px] leading-tight flex items-center gap-0.5">
                        {user.name.split(' ')[0]}
                        <ChevronDown className="w-3 h-3 text-gray-400" />
                      </span>
                    </div>
                  </button>

                  <AnimatePresence>
                    {userDropdownOpen && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setUserDropdownOpen(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl py-2 z-50 border border-gray-100 text-left"
                        >
                          <div className="px-4 py-2.5 border-b border-gray-100 font-sans">
                            <p className="text-[10px] text-gray-400 font-black uppercase">Dashboard Access</p>
                            <p className="text-xs font-bold text-[#0A1F5C] truncate">{user.name}</p>
                            <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
                          </div>

                          <Link
                            to="/dashboard"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-[#F8FAFF] hover:text-[#1A3C8F] transition-colors"
                          >
                            <FileText className="w-3.5 h-3.5" /> My Safe Policies
                          </Link>

                          <Link
                            to="/vehicle-lookup"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-[#F8FAFF] hover:text-[#1A3C8F] transition-colors"
                          >
                            <Search className="w-3.5 h-3.5" /> VAHAN Fast Search
                          </Link>

                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 transition-colors border-t border-gray-50 mt-1 cursor-pointer"
                          >
                            <LogOut className="w-3.5 h-3.5" /> Log Out
                          </button>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-2 bg-white hover:bg-slate-50 text-[#1A3C8F] font-bold font-poppins text-xs px-4 py-2 rounded-xl border-2 border-slate-200 hover:border-[#1A3C8F] transition-all"
                >
                  <User className="w-3.5 h-3.5" /> Log In
                </Link>
              )}

              {/* Get Free Quote CTA */}
              <Link
                to="/quote"
                className="px-4 py-2.5 font-black font-poppins text-xs text-white premium-gradient hover:premium-gradient-hover rounded-xl shadow-lg hover:shadow-blue-300 transition-all flex items-center gap-1.5 focus:ring-2 focus:ring-[#1A3C8F]"
              >
                Get Free Quote <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
              </Link>

            </div>

            {/* MOBILE HAMBURGER BUTTON */}
            <div className="xl:hidden flex items-center gap-3 select-none">
              <a 
                href="tel:18005552026" 
                className="p-2 bg-blue-50 text-[#1A3C8F] rounded-xl hover:bg-blue-100 transition-colors"
                aria-label="Call Toll Free"
              >
                <PhoneCall className="w-4.5 h-4.5" />
              </a>

              <button
                id="mobile-nav-toggle"
                aria-label="Toggle menu"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* 3. MOBILE SLIDE-IN DRAWER */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 bg-black z-[1998]"
              />

              {/* Drawer Container */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                className="fixed top-0 right-0 bottom-0 w-[300px] sm:w-[340px] bg-white shadow-2xl z-[1999] flex flex-col h-full overflow-hidden"
              >
                {/* Header of Drawer */}
                <div className="p-5 flex items-center justify-between border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 premium-gradient rounded-lg flex items-center justify-center text-white">
                      <Shield className="w-4.5 h-4.5" />
                    </div>
                    <span className="font-bold font-poppins text-sm text-[#0A1F5C]">Aditya Motor Menu</span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-full cursor-pointer"
                    aria-label="Close drawer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Body Links of Drawer */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4 text-left">
                  
                  {/* Standard Menu Links */}
                  <div className="space-y-1">
                    <Link
                      to="/"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-800 hover:text-[#1A3C8F] font-bold font-poppins text-xs tracking-wider"
                    >
                      HOME <ChevronRight className="w-4 h-4 text-gray-400" />
                    </Link>

                    {/* Expandable Insurance Submenu */}
                    <div>
                      <button
                        onClick={() => setMobileInsuranceOpen(!mobileInsuranceOpen)}
                        className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-800 hover:text-[#1A3C8F] font-bold font-poppins text-xs tracking-wider text-left focus:outline-none"
                      >
                        INSURANCE PRODUCTS
                        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${mobileInsuranceOpen ? 'rotate-180' : ''}`} />
                      </button>

                      <AnimatePresence>
                        {mobileInsuranceOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4 pr-2 bg-slate-50 rounded-xl mt-1 py-1 space-y-1 text-xs font-semibold text-gray-600"
                          >
                            <Link
                              to="/quote?type=car"
                              onClick={() => setMobileMenuOpen(false)}
                              className="block p-2 hover:text-[#1A3C8F]"
                            >
                              🚗 Car Insurance
                            </Link>
                            <Link
                              to="/quote?type=2wheeler"
                              onClick={() => setMobileMenuOpen(false)}
                              className="block p-2 hover:text-[#1A3C8F]"
                            >
                              🏍️ Bike Insurance
                            </Link>
                            <Link
                              to="/quote?type=commercial"
                              onClick={() => setMobileMenuOpen(false)}
                              className="block p-2 hover:text-[#1A3C8F]"
                            >
                              🚛 Commercial Vehicle
                            </Link>
                            <Link
                              to="/quote?action=renew"
                              onClick={() => setMobileMenuOpen(false)}
                              className="block p-2 hover:text-[#1A3C8F] border-t border-slate-100 pt-2"
                            >
                              🔄 Renew Existing Policy
                            </Link>
                            <Link
                              to="/vehicle-lookup"
                              onClick={() => setMobileMenuOpen(false)}
                              className="block p-2 hover:text-[#1A3C8F]"
                            >
                              📋 VAHAN Lookup
                            </Link>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <Link
                      to="/quote?action=renew"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-800 hover:text-[#1A3C8F] font-bold font-poppins text-xs tracking-wider"
                    >
                      RENEW POLICY <ChevronRight className="w-4 h-4 text-gray-400" />
                    </Link>

                    <Link
                      to="/dashboard?tab=claims"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-800 hover:text-[#1A3C8F] font-bold font-poppins text-xs tracking-wider"
                    >
                      CLAIMS DESK <ChevronRight className="w-4 h-4 text-gray-400" />
                    </Link>

                    <Link
                      to="/vehicle-lookup"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-800 hover:text-[#1A3C8F] font-bold font-poppins text-xs tracking-wider"
                    >
                      TRACK VEHICLE <ChevronRight className="w-4 h-4 text-gray-400" />
                    </Link>

                    <Link
                      to="/about"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-800 hover:text-[#1A3C8F] font-bold font-poppins text-xs tracking-wider"
                    >
                      ABOUT US <ChevronRight className="w-4 h-4 text-gray-400" />
                    </Link>

                    <Link
                      to="/contact"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-800 hover:text-[#1A3C8F] font-bold font-poppins text-xs tracking-wider"
                    >
                      CONTACT US <ChevronRight className="w-4 h-4 text-gray-400" />
                    </Link>

                    <Link
                      to="/garage-locator"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-800 hover:text-[#1A3C8F] font-bold font-poppins text-xs tracking-wider"
                    >
                      CASHLESS GARAGES <ChevronRight className="w-4 h-4 text-gray-400" />
                    </Link>

                    <Link
                      to="/blog"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-800 hover:text-[#1A3C8F] font-bold font-poppins text-xs tracking-wider"
                    >
                      INSURANCE BLOG <ChevronRight className="w-4 h-4 text-gray-400" />
                    </Link>

                  </div>

                </div>

                {/* Footer and CTAs inside Drawer */}
                <div className="p-5 border-t border-gray-100 bg-[#F8FAFF] space-y-4">
                  {/* Account state action */}
                  {user ? (
                    <div className="space-y-3">
                      <div className="bg-white p-3 border border-slate-100 rounded-xl text-left">
                        <span className="block text-[10px] text-gray-400 font-bold uppercase">Authorized Holder</span>
                        <span className="block text-sm font-bold text-[#0A1F5C] truncate">{user.name}</span>
                        <span className="block text-xs text-gray-500 truncate font-mono">{user.phone}</span>
                      </div>
                      
                      <Link
                        to="/dashboard"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-center w-full py-2.5 text-xs font-bold bg-white text-[#1A3C8F] border border-blue-100 rounded-xl"
                      >
                        Open Policy Portal
                      </Link>

                      <button
                        onClick={() => {
                          handleLogout();
                          setMobileMenuOpen(false);
                        }}
                        className="block text-center w-full py-2.5 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl pointer-events-auto cursor-pointer"
                      >
                        Secure Log Out
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Link
                        to="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-center w-full py-3 text-xs font-bold bg-white border border-slate-200 text-[#0A1F5C] rounded-xl hover:border-[#1A3C8F]"
                      >
                        Client Portal Login
                      </Link>
                    </div>
                  )}

                  {/* Get quote fast button */}
                  <Link
                    to="/quote"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-center w-full py-3 text-xs font-black text-white premium-gradient rounded-xl shadow-md"
                  >
                    Get Free Quote (60s) 🏎️
                  </Link>

                  {/* Social Handles in Drawer */}
                  <div className="flex items-center justify-center gap-6 text-gray-400 pt-1">
                    <a href="https://wa.me/9118004198888" target="_blank" rel="noreferrer" className="hover:text-emerald-500 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors">
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-pink-500 transition-colors">
                      <Instagram className="w-5 h-5" />
                    </a>
                  </div>
                  
                  <p className="text-[9px] text-center text-gray-400 font-medium tracking-wide leading-none">
                    IRDAI Broker ID: DB-902/16 | Registered in India
                  </p>
                </div>

              </motion.div>
            </>
          )}
        </AnimatePresence>

      </header>
    </>
  );
};
