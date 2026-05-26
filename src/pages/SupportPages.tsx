/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle, 
  HelpCircle, 
  ChevronDown, 
  ShieldAlert, 
  Award,
  Linkedin,
  Clock,
  ArrowRight,
  Search,
  FileText,
  MessageCircle,
  FileCheck2,
  ThumbsUp,
  ThumbsDown,
  Sparkles,
  RefreshCw,
  Zap,
  Target,
  Eye,
  Shield,
  FileUp,
  Building,
  Check,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SeoHelper } from '../components/common/SEOHelper';
import { createBreadcrumbSchema, createFaqSchema, createWebPageSchema } from '../utils/seo';

/* ========================================================================= */
/*                          1. ABOUT US PAGE (/about)                        */
/* ========================================================================= */

export const AboutPage: React.FC = () => {
  // Numbers animation mock trigger
  const [hasAnimated, setHasAnimated] = useState(false);
  const [customers, setCustomers] = useState(0);
  const [claims, setClaims] = useState(0);
  const [partners, setPartners] = useState(0);
  const [cities, setCities] = useState(0);

  useEffect(() => {
    setHasAnimated(true);
    // Simulates an incremental counting tick up to actual specs
    const duration = 1200;
    const steps = 30;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setCustomers(Math.floor((50000 / steps) * step));
      setClaims(Math.floor((200 / steps) * step));
      setPartners(Math.floor((20 / steps) * step));
      setCities(Math.floor((500 / steps) * step));

      if (step >= steps) {
        clearInterval(timer);
        setCustomers(50000);
        setClaims(200);
        setPartners(20);
        setCities(500);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const team = [
    {
      name: 'Aditya Kumar',
      designation: 'Founder & CEO',
      bio: 'Ex-fintech consultant with 15+ years building low-friction digital insurance platforms.',
      avatar: '👨‍💼',
      linkedin: 'https://linkedin.com/'
    },
    {
      name: 'Priya Sharma',
      designation: 'Head of Operations',
      bio: 'Leading surveyor partnerships across 500+ Indian zones to claim settlement excellence.',
      avatar: '👩‍💼',
      linkedin: 'https://linkedin.com/'
    },
    {
      name: 'Rajesh Gupta',
      designation: 'Chief Technology Officer',
      bio: 'Pioneered API pipeline modules that automate Ministry of Road Transport VAHAN registry crawls.',
      avatar: '👨‍💻',
      linkedin: 'https://linkedin.com/'
    },
    {
      name: 'Meena Patel',
      designation: 'Head of Customer Relations',
      bio: 'Championing 4.8★ support rating desk standard loops, backing customer disputes 24/7/365.',
      avatar: '👩‍💻',
      linkedin: 'https://linkedin.com/'
    }
  ];

  return (
    <div className="bg-[#FAFBFD] min-h-screen">
      <SeoHelper
        title="About Aditya Motor Insurance Services"
        description="Learn about Aditya Motor Insurance Services, our digital insurance platform, partner network, and customer-first approach to motor coverage in India."
        canonicalPath="/about"
        schema={[
          createWebPageSchema({
            name: 'About Aditya Motor Insurance Services',
            path: '/about',
            description:
              'Learn about Aditya Motor Insurance Services, our digital insurance platform, and our customer-first approach to motor coverage.'
          }),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' }
          ])
        ]}
      />
      
      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-[#0A1F5C] via-[#1A3C8F] to-[#2563EB] text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center space-y-4 relative z-10 animate-fadeIn">
          <span className="inline-flex items-center gap-1.5 bg-white/15 text-yellow-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/10">
            <Award className="w-3.5 h-3.5" /> India’s Digital Motor Intermediary
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-poppins tracking-tight">
            About Aditya Motor Insurance Services
          </h1>
          <p className="text-blue-100 max-w-2xl mx-auto text-sm md:text-base font-semibold leading-relaxed">
            Founded with one mission — make motor insurance simple, transparent, and accessible for every Indian.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 space-y-20">
        
        {/* OUR STORY SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 text-left">
            <span className="bg-blue-50 text-[#1A3C8F] text-xs font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full">
              Our Journey
            </span>
            <h2 className="text-2xl md:text-3xl font-bold font-poppins text-[#0A1F5C]">
              Re-inventing Motor Coverage for the Digital Indian
            </h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed font-semibold">
              Started in 2019 in Pune, Aditya Motor Insurance Services was born out of frustration with complex insurance processes. Our founders — experienced in fintech and insurance — built a platform that puts the customer first. Today, we serve 50,000+ vehicle owners across India.
            </p>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              By working directory as a digital broker interface, we cut away paperwork, hidden surveyor delays, and high insurance agent markups. Our direct integration with unified VAHAN Vahan-Registry systems allows customers to skip typing the body class, IDV values, and details — generating fully compliant quotes in under 60 seconds.
            </p>
          </div>

          {/* Grid Box / Right Image Side */}
          <div className="lg:col-span-5 bg-gradient-to-tr from-[#1A3C8F]/10 to-[#2563EB]/10 border border-blue-50 p-6 sm:p-10 rounded-3xl flex flex-col justify-center relative">
            <div className="absolute top-4 right-4 text-xs font-bold text-blue-500 bg-white/70 px-2.5 py-1 rounded-full shadow-sm">
              HQ: Baner, Pune 📍
            </div>
            
            <div className="text-slate-800 space-y-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3 text-left">
                <div className="w-10 h-10 bg-emerald-50 text-[#16A34A] rounded-xl flex items-center justify-center font-bold">✓</div>
                <div>
                  <p className="text-xs font-black text-[#0A1F5C] uppercase">Paperless Registration</p>
                  <p className="text-xxs text-gray-400">100% digital verification on MH, DL, KA RTO registries.</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3 text-left">
                <div className="w-10 h-10 bg-blue-50 text-[#2563EB] rounded-xl flex items-center justify-center font-bold">✓</div>
                <div>
                  <p className="text-xs font-black text-[#0A1F5C] uppercase">Unified Claim Inspections</p>
                  <p className="text-xxs text-gray-400">Fast-tracked surveyor checks and cashless garage authorization.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MISSION & VISION */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="bg-white border border-gray-150 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow text-left space-y-4">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl shadow-sm">
              🎯
            </div>
            <h3 className="text-lg font-black font-poppins text-[#0A1F5C]">Our Mission</h3>
            <p className="text-gray-600 text-sm leading-relaxed font-semibold">
              "To make motor insurance transparent, instant, and accessible for every Indian vehicle owner."
            </p>
            <p className="text-gray-400 text-xxs sm:text-xs">
              We achieve this through automated calculators, 24/7 roadside surveyor assistance, stable premium calculations, and direct partner payouts.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white border border-gray-150 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow text-left space-y-4">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-2xl shadow-sm">
              👁️
            </div>
            <h3 className="text-lg font-black font-poppins text-[#0A1F5C]">Our Vision</h3>
            <p className="text-gray-600 text-sm leading-relaxed font-semibold">
              "A future where every vehicle on Indian roads is protected — seamlessly and affordably."
            </p>
            <p className="text-gray-400 text-xxs sm:text-xs">
              We aim to expand cashless network partnerships to 15,000 workshops, integrating clean claims processing across tire, battery, and EV sectors.
            </p>
          </div>
        </section>

        {/* OUR VALUES (4 values) */}
        <section className="space-y-8 text-center">
          <div className="space-y-2">
            <span className="bg-blue-50 text-[#1A3C8F] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">Core Pillars</span>
            <h2 className="text-2xl font-black font-poppins text-[#0A1F5C]">The Values We Drive By</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-5 border border-gray-150 rounded-2xl shadow-xs space-y-2.5 text-center">
              <div className="w-10 h-10 bg-sky-50 text-[#2563EB] rounded-xl flex items-center justify-center mx-auto text-lg">🤝</div>
              <p className="font-bold font-poppins text-[#0A1F5C] text-sm">Trust First</p>
              <p className="text-gray-500 text-xxs leading-relaxed">No masked deductible items or hidden terms in claims booklets.</p>
            </div>

            <div className="bg-white p-5 border border-gray-150 rounded-2xl shadow-xs space-y-2.5 text-center">
              <div className="w-10 h-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center mx-auto text-lg">⚡</div>
              <p className="font-bold font-poppins text-[#0A1F5C] text-sm">Speed Execution</p>
              <p className="text-gray-500 text-xxs leading-relaxed">Instant VAHAN crawler quotes in 60s and 24-hr claim clear.</p>
            </div>

            <div className="bg-white p-5 border border-gray-150 rounded-2xl shadow-xs space-y-2.5 text-center">
              <div className="w-10 h-10 bg-indigo-50 text-indigo-505 rounded-xl flex items-center justify-center mx-auto text-lg">🔍</div>
              <p className="font-bold font-poppins text-[#0A1F5C] text-sm">Transparency</p>
              <p className="text-gray-500 text-xxs leading-relaxed">View premium calculations and depreciation deductions side-by-side.</p>
            </div>

            <div className="bg-white p-5 border border-gray-150 rounded-2xl shadow-xs space-y-2.5 text-center">
              <div className="w-10 h-10 bg-red-50 text-red-550 rounded-xl flex items-center justify-center mx-auto text-lg font-bold">💙</div>
              <p className="font-bold font-poppins text-[#0A1F5C] text-sm">Customer First</p>
              <p className="text-gray-500 text-xxs leading-relaxed">We side with vehicle owners on disputes with surveyor adjusters.</p>
            </div>
          </div>
        </section>

        {/* OUR NUMBERS STATIC WITH LIVE TICK anim */}
        <section className="bg-white border border-gray-200 rounded-3xl p-8 sm:p-10 shadow-md">
          <div className="text-center mb-8">
            <h3 className="font-bold font-poppins text-[#0A1F5C] text-sm tracking-widest uppercase">
              Proven Across Indian Highways
            </h3>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 text-center select-none">
            <div className="p-4 border-r border-gray-100 last:border-0">
              <p className="text-2xl sm:text-3xl font-black text-[#2563EB] font-sans">
                {customers.toLocaleString()}+
              </p>
              <p className="text-xxs sm:text-xs text-gray-400 font-bold uppercase tracking-wider mt-1">Happy Customers</p>
            </div>

            <div className="p-4 border-r border-gray-100 last:border-0">
              <p className="text-2xl sm:text-3xl font-black text-[#2563EB] font-sans">
                ₹{claims} Crore+
              </p>
              <p className="text-xxs sm:text-xs text-gray-400 font-bold uppercase tracking-wider mt-1">Claims Settled</p>
            </div>

            <div className="p-4 border-r border-gray-100 last:border-0 col-span-2 lg:col-span-1 border-t lg:border-t-0 border-gray-100 pt-6 lg:pt-4">
              <p className="text-2xl sm:text-3xl font-black text-[#2563EB] font-sans">
                {partners}+
              </p>
              <p className="text-xxs sm:text-xs text-gray-400 font-bold uppercase tracking-wider mt-1">Insurance Partners</p>
            </div>

            <div className="p-4 border-r border-gray-100 last:border-0 border-t lg:border-t-0 border-gray-100 pt-6 lg:pt-4">
              <p className="text-2xl sm:text-3xl font-black text-[#2563EB] font-sans">
                {cities}+
              </p>
              <p className="text-xxs sm:text-xs text-gray-400 font-bold uppercase tracking-wider mt-1">Cities Covered</p>
            </div>

            <div className="p-4 border-t lg:border-t-0 border-gray-100 pt-6 lg:pt-4">
              <p className="text-2xl sm:text-3xl font-black text-amber-500 font-sans flex items-center justify-center gap-0.5">
                4.8★
              </p>
              <p className="text-xxs sm:text-xs text-gray-400 font-bold uppercase tracking-wider mt-1">Customer Rating</p>
            </div>
          </div>
        </section>

        {/* TEAM SECTION */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <span className="bg-blue-50 text-[#1A3C8F] text-xs font-bold uppercase px-3 py-1 rounded-full">Leadership</span>
            <h2 className="text-2xl md:text-3xl font-black font-poppins text-[#0A1F5C]">Meet Our Founders & Specialists</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-xs sm:text-sm">Driven by passion to replace antiquated claims files with digital VAHAN solutions.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div 
                key={i} 
                className="bg-white border border-gray-150 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow p-5 flex flex-col justify-between text-center relative group"
              >
                <div className="space-y-3">
                  {/* Avatar box */}
                  <div className="w-16 h-16 bg-[#F8FAFF] group-hover:bg-[#EBF1FF] rounded-2xl flex items-center justify-center text-4xl mx-auto shadow-inner transition-colors">
                    {member.avatar}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-[#0A1F5C] text-sm sm:text-base font-poppins">
                      {member.name}
                    </h4>
                    <p className="text-xxs sm:text-xs text-[#2563EB] font-bold mt-0.5 uppercase tracking-wider">
                      {member.designation}
                    </p>
                  </div>
                  <p className="text-[11px] leading-relaxed text-gray-500">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-4 border-t border-dashed border-gray-100 mt-4 flex items-center justify-center">
                  <a 
                    href={member.linkedin} 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-2 bg-slate-50 rounded-xl hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 fill-current" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AWARDS & RECOGNITIONS */}
        <section className="bg-[#FAFBFD] border border-gray-150 py-8 px-6 rounded-3xl select-none">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-[#0A1F5C] font-black text-xs uppercase tracking-widest font-mono text-center md:text-left">
              🎖️ Compliance Certifications
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-6 items-center justify-center text-xs text-slate-400 font-bold tracking-wider font-sans uppercase">
              <span className="bg-white px-3.5 py-1.5 rounded-lg border border-gray-200">IRDAI Licensed</span>
              <span>|</span>
              <span className="bg-white px-3.5 py-1.5 rounded-lg border border-gray-200">ISO 9001</span>
              <span>|</span>
              <span className="bg-white px-3.5 py-1.5 rounded-lg border border-gray-200">Startup India</span>
              <span>|</span>
              <span className="bg-white px-3.5 py-1.5 rounded-lg border border-gray-200">NASSCOM</span>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

/* ========================================================================= */
/*                         2. CONTACT US PAGE (/contact)                     */
/* ========================================================================= */

export const ContactPage: React.FC = () => {
  // States
  const [submitted, setSubmitted] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [isCaptchaloader, setIsCaptchaLoader] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    subject: 'New Policy Enquiry',
    vehicleNum: '',
    message: '',
    file: null as File | null
  });

  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
      }
      setFormData(prev => ({ ...prev, file: droppedFile }));
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
      }
      setFormData(prev => ({ ...prev, file: selectedFile }));
    }
  };

  const handleCaptchaAction = () => {
    if (isCaptchaVerified) return;
    setIsCaptchaLoader(true);
    setTimeout(() => {
      setIsCaptchaLoader(false);
      setIsCaptchaVerified(true);
    }, 900);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Core requirements
    if (!formData.name || !formData.mobile || !formData.email || !formData.message) {
      alert('Please fill in Name, Mobile, Email and Message.');
      return;
    }

    if (formData.message.trim().length < 20) {
      alert('Message must be at least 20 characters.');
      return;
    }

    if (!isCaptchaVerified) {
      alert('Please tick the reCAPTCHA box first.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-16">
      <SeoHelper
        title="Contact Aditya Motor Insurance Services"
        description="Contact Aditya Motor Insurance Services for policy support, claims help, renewals, and grievance assistance."
        canonicalPath="/contact"
        schema={[
          createWebPageSchema({
            name: 'Contact Aditya Motor Insurance Services',
            path: '/contact',
            description:
              'Reach Aditya Motor Insurance Services for policy support, claims help, renewals, and grievance assistance.'
          }),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' }
          ])
        ]}
      />
        
        {/* 1. HERO BANNER */}
      <div className="bg-gradient-to-r from-[#0E246C] via-[#1A3C8F] to-[#2563EB] text-white py-14 px-4 text-center select-none">
        <div className="max-w-4xl mx-auto space-y-2 animate-fadeIn">
          <span className="text-yellow-300 text-xs font-bold uppercase tracking-wider bg-white/10 px-3.5 py-1.5 rounded-full border border-white/5">
            ⏱️ 2-Hour SLA Response
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-poppins">We're Here to Help</h1>
          <p className="text-blue-100 max-w-xl mx-auto text-xs sm:text-sm font-medium leading-relaxed">
            Reach out via our digital ticketing desk, toll-free national customer care lines, or direct 24/7 WhatsApp emergency desks.
          </p>
        </div>
      </div>

      {/* 2. MAIN LAYOUT: TWO COLUMNS (Form left, Info right) */}
      <div className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* LEFT COLUMN: ACTIVE SUPPORT TICKET FORM (lg:col-span-7) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-150 p-6 sm:p-8 shadow-md">
          
          {submitted ? (
            // Success Card
            <div className="space-y-6 text-center py-10">
              <div className="w-16 h-16 bg-emerald-50 text-[#16A34A] rounded-full flex items-center justify-center mx-auto shadow-md">
                <Check className="w-9 h-9" />
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-[#0A1F5C] text-xl font-poppins">✅ Message Received!</h3>
                <p className="text-gray-600 text-sm font-bold leading-relaxed max-w-md mx-auto">
                  Our team will respond within 2 hours on business days. For urgent help, call: 1800-XXX-XXXX
                </p>
              </div>
              
              <div className="bg-[#F8FAFF] rounded-2xl border border-blue-100 p-4 max-w-md mx-auto text-xxs font-bold text-gray-500 font-mono tracking-wide">
                SUPPORT TICKET REFERENCE: AMIS-TK-{Math.floor(Math.random() * 900000) + 100000}
              </div>

              <p className="text-slate-400 text-xxs sm:text-xs">A copy of the support request has been logged and sent to {formData.email}.</p>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setIsCaptchaVerified(false);
                  setFormData({
                    name: '',
                    mobile: '',
                    email: '',
                    subject: 'New Policy Enquiry',
                    vehicleNum: '',
                    message: '',
                    file: null
                  });
                }}
                className="px-6 py-2.5 bg-[#0a1f5c] hover:bg-[#2563EB] text-white font-bold text-xs rounded-xl"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            // Ticket form
            <form onSubmit={handleFormSubmit} className="space-y-4 text-left">
              <div>
                <h3 className="font-bold font-poppins text-[#0A1F5C] text-lg leading-tight">Submit Help Ticket</h3>
                <p className="text-gray-400 text-xxs sm:text-xs mt-0.5">Please provide your details below and a desk surveyor will follow up.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-xxs font-black text-slate-705 uppercase tracking-wider mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Rahul Anand Sharma"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-250 rounded-xl focus:outline-none focus:border-[#2563EB] text-xs font-semibold"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>

                {/* Mobile */}
                <div>
                  <label className="block text-xxs font-black text-slate-705 uppercase tracking-wider mb-1">Mobile Contact *</label>
                  <input
                    type="tel"
                    required
                    placeholder="98765-XXXXX"
                    pattern="[0-9]{10}"
                    title="10 digit Indian Mobile number"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-250 rounded-xl focus:outline-none focus:border-[#2563EB] text-xs font-semibold font-mono"
                    value={formData.mobile}
                    onChange={(e) => setFormData(prev => ({ ...prev, mobile: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div>
                  <label className="block text-xxs font-black text-slate-705 uppercase tracking-wider mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="rahul@example.com"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-250 rounded-xl focus:outline-none focus:border-[#2563EB] text-xs font-semibold"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>

                {/* Subject dropdown */}
                <div>
                  <label className="block text-xxs font-black text-slate-705 uppercase tracking-wider mb-1">Inquiry Subject *</label>
                  <select
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-250 rounded-xl focus:outline-none focus:border-[#2563EB] text-xs font-bold text-[#0D246C]"
                    value={formData.subject}
                    onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                  >
                    <option value="New Policy Enquiry">New Policy Enquiry</option>
                    <option value="Renewal">Renewal</option>
                    <option value="Claim Support">Claim Support</option>
                    <option value="Technical Issue">Technical Issue</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Vehicle Number (optional) */}
              <div>
                <label className="block text-xxs font-black text-slate-705 uppercase tracking-wider mb-1">Vehicle License Number (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. MH-12-GP-1234"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-250 rounded-xl focus:outline-none focus:border-[#2563EB] text-xs font-bold font-mono uppercase"
                  value={formData.vehicleNum}
                  onChange={(e) => setFormData(prev => ({ ...prev, vehicleNum: e.target.value.toUpperCase() }))}
                />
              </div>

              {/* Message */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xxs font-black text-slate-705 uppercase tracking-wider">Describe Your Issue *</label>
                  <span className={`text-[10px] font-bold ${formData.message.length >= 20 ? 'text-[#16A34A]' : 'text-amber-500'}`}>
                    {formData.message.length}/20 chars min
                  </span>
                </div>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your vehicle model, previous insurer details, or repair status with surveyor ID..."
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-250 rounded-xl focus:outline-none focus:border-[#2563EB] text-xs font-semibold leading-relaxed"
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                />
              </div>

              {/* Attach File (Drag & Drop + Click) */}
              <div>
                <label className="block text-xxs font-black text-slate-750 uppercase tracking-wider mb-1">Upload Damaged RC / Copy (Optional)</label>
                
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer select-none transition-colors ${
                    dragActive ? 'border-[#2563EB] bg-blue-50/20' : 'border-gray-250 bg-gray-50 hover:bg-slate-100/50'
                  }`}
                >
                  <input
                    type="file"
                    id="file-upload-input"
                    className="hidden"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleFileInput}
                  />
                  <label htmlFor="file-upload-input" className="cursor-pointer space-y-1.5 block">
                    <FileUp className="w-7 h-7 text-gray-400 mx-auto" />
                    <p className="text-xs font-black text-[#0A1F5C]">
                      Drag and drop file here, or <span className="text-[#2563EB] hover:underline">Click to browse</span>
                    </p>
                    <p className="text-xxs text-gray-400">Supported: PDF, JPG, PNG (Max size: 5MB)</p>
                  </label>
                  
                  {formData.file && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-3 bg-blue-50 text-[#1A3C8F] border border-blue-100 p-2 rounded-xl text-xxs font-bold flex items-center justify-between"
                    >
                      <span className="flex items-center gap-1">📎 {formData.file.name}</span>
                      <button 
                        type="button" 
                        onClick={() => setFormData(prev => ({ ...prev, file: null }))}
                        className="p-1 hover:bg-blue-100 rounded text-red-500 font-black cursor-pointer"
                      >
                        Remove
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* reCAPTCHA check */}
              <div className="bg-gray-50 border border-gray-200 p-3.5 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCaptchaAction}
                    disabled={isCaptchaloader || isCaptchaVerified}
                    className={`w-6 h-6 rounded border border-gray-300 flex items-center justify-center transition-colors ${
                      isCaptchaVerified ? 'bg-emerald-500 border-emerald-600 text-white' : 'bg-white hover:bg-slate-100'
                    }`}
                  >
                    {isCaptchaloader && <div className="w-3 h-3 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />}
                    {isCaptchaVerified && '✓'}
                  </button>
                  <span className="text-xs font-bold text-slate-700">I am not a robot</span>
                </div>
                <div className="text-right">
                  <span className="block text-[8px] tracking-wider text-gray-400 font-extrabold uppercase">reCAPTCHA</span>
                  <span className="text-[7px] text-gray-400 block font-medium">Privacy • Terms</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 bg-[#0A1F5C] hover:bg-[#2563EB] text-white font-black font-poppins text-xs rounded-xl shadow-md transition-shadow cursor-pointer text-center flex items-center justify-center gap-1"
              >
                Send Message <ArrowRight className="w-4 h-4" />
              </button>

            </form>
          )}

        </div>

        {/* RIGHT COLUMN: CONTACT DIRECT CONTACT CARDS (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-5 text-left">
          
          {/* Toll Free Helpline */}
          <div className="bg-white rounded-2xl border border-gray-150 p-5 shadow-xs space-y-1.5 hover:shadow-sm transition-shadow">
            <h4 className="text-[#0A1F5C] font-black text-xs uppercase tracking-wider flex items-center gap-1.5 font-poppins">
              <Phone className="w-4 h-4 text-[#2563EB]" /> Call Us Direct
            </h4>
            <div className="space-y-1 pl-6">
              <p className="text-base font-black text-slate-800 font-mono tracking-wider">
                Toll Free: 1800-XXX-XXXX
              </p>
              <p className="text-xxs text-gray-400 font-bold">Hours: 9:00 AM – 9:00 PM (Monday–Saturday)</p>
              <p className="text-xxs text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-md inline-block font-semibold">Average wait time: 4 minutes</p>
            </div>
          </div>

          {/* Email Support */}
          <div className="bg-white rounded-2xl border border-gray-150 p-5 shadow-xs space-y-1.5 hover:shadow-sm transition-shadow">
            <h4 className="text-[#0A1F5C] font-black text-xs uppercase tracking-wider flex items-center gap-1.5 font-poppins">
              <Mail className="w-4 h-4 text-[#2563EB]" /> Email Us
            </h4>
            <div className="space-y-1 pl-6">
              <p className="text-sm font-bold text-slate-800 font-mono">support@adityamotor.in</p>
              <p className="text-sm font-bold text-slate-800 font-mono">claims@adityamotor.in</p>
              <p className="text-xxs text-gray-400 font-semibold">Our target SLA is support response within 2 business hours</p>
            </div>
          </div>

          {/* WhatsApp Direct Help */}
          <div className="bg-white rounded-2xl border border-gray-150 p-5 shadow-xs space-y-2.5 hover:shadow-sm transition-shadow">
            <h4 className="text-[#0A1F5C] font-black text-xs uppercase tracking-wider flex items-center gap-1.5 font-poppins">
              <MessageCircle className="w-4 h-4 text-[#25D366]" /> Chat on WhatsApp
            </h4>
            <div className="space-y-1 pl-6">
              <p className="text-sm font-bold text-slate-800 font-mono">+91-98765-XXXXX</p>
              <p className="text-xxs text-gray-400 font-medium">Quick tow bookings or roadside assistance coordinate pings.</p>
              <p className="text-xxs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md inline-block font-semibold">Usually replies in under 10 minutes</p>
            </div>
            <div className="pl-6 pt-1">
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#25D366] hover:bg-[#128C7E] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                <span>Chat on WhatsApp</span> <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Corporate Address */}
          <div className="bg-white rounded-2xl border border-gray-150 p-5 shadow-xs space-y-1.5 hover:shadow-sm transition-shadow">
            <h4 className="text-[#0A1F5C] font-black text-xs uppercase tracking-wider flex items-center gap-1.5 font-poppins">
              <MapPin className="w-4 h-4 text-red-500" /> Corporate Headquarters
            </h4>
            <div className="pl-6 space-y-2">
              <p className="text-xs text-gray-600 leading-relaxed font-semibold">
                Floor 3, TechPark Building, Baner Road, Pune – 411045, Maharashtra
              </p>
              <button
                onClick={() => {
                  const el = document.getElementById('maps-box');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-xs text-[#2563EB] hover:underline font-bold focus:outline-none"
              >
                [View Map Pin below ↓]
              </button>
            </div>
          </div>

          {/* Business Hours */}
          <div className="bg-white rounded-2xl border border-gray-150 p-5 shadow-xs space-y-1.5 hover:shadow-sm transition-shadow">
            <h4 className="text-[#0A1F5C] font-black text-xs uppercase tracking-wider flex items-center gap-1.5 font-poppins">
              <Clock className="w-4 h-4 text-[#1A3C8F]" /> Business Schedule
            </h4>
            <div className="pl-6 text-xxs sm:text-xs text-slate-600 space-y-1 font-semibold leading-relaxed">
              <p>🗓️ <strong>Mon–Sat:</strong> 9:00 AM – 9:00 PM</p>
              <p>🗓️ <strong>Sun:</strong> 10:00 AM – 6:00 PM</p>
              <p className="text-[#16A34A] text-xxs font-bold uppercase tracking-wider">🛠️ Emergency Claim support: 24/7 Enabled</p>
            </div>
          </div>

        </div>

      </div>

      {/* 3. GOOGLE MAP EMBED (FULL WIDTH 400px HEIGHT) */}
      <div id="maps-box" className="max-w-7xl mx-auto px-4 mt-12 select-none">
        <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-md">
          <div className="px-5 py-4 border-b border-gray-100 bg-[#F8FAFF] flex justify-between items-center">
            <span className="text-xs font-black text-[#0A1F5C] uppercase tracking-wider flex items-center gap-1 font-poppins">
              📍 Corporate HQ Map Locator
            </span>
            <span className="text-[10px] bg-red-50 text-red-650 font-bold px-2 py-0.5 rounded">
              Pune BIO-District
            </span>
          </div>
          
          <div className="h-[400px] w-full bg-[#E8ECE9]">
            {/* Embedded maps iframe pointing exactly to Baner Pune coordinates */}
            <iframe
              title="Aditya Motor Headquarters Baner Pune"
              src="https://maps.google.com/maps?q=Baner%20Road,%20Pune%20-%20411045&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              className="border-0"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

    </div>
  );
};

/* ========================================================================= */
/*                              3. FAQ PAGE (/faq)                           */
/* ========================================================================= */

// Structure representing FAQ questions
interface FAQItem {
  id: string;
  category: 'General' | 'New Policy' | 'Renewal' | 'Claims' | 'Documents' | 'Payments' | 'Technical';
  q: string;
  a: string;
}

const CONSTANT_FAQ_POOL: FAQItem[] = [
  // 1. GENERAL (3 questions minimum)
  {
    id: 'faq-01',
    category: 'General',
    q: 'What is Aditya Motor Insurance Services?',
    a: 'Aditya Motor Insurance Services serves as a digital intermediary platform empowering Indian vehicle owners to compare premium quotes, renew coverage, and track cashless claims. We integrate directly with partner insurance carriers representing HDFC Ergo, Bajaj Allianz, ICICI Lombard, and Tata AIG. Our portal simplifies motor insurance to save you lakhs on hidden deductibles.'
  },
  {
    id: 'faq-02',
    category: 'General',
    q: 'Is Aditya Motor Insurance IRDAI licensed?',
    a: 'Yes, Aditya Motor Insurance operates under IRDAI Registered Broker license intermediation. Our activities strictly comply with regulations issued by the Insurance Regulatory and Development Authority of India under broker registration code DB-902/16. All customer money and policies are secured directly on official carrier databases.'
  },
  {
    id: 'faq-03',
    category: 'General',
    q: 'Which insurers do you partner with?',
    a: 'We have licensed partnerships with India’s leading general insurance providers including HDFC Ergo, ICICI Lombard, Bajaj Allianz, Tata AIG, SBI General, Acko, Digit, and New India Assurance. This comprehensive panel lets you compare different quotes and add-on rates side-by-side to choose the absolute best premium structure.'
  },

  // 2. NEW POLICY (7 questions minimum)
  {
    id: 'faq-04',
    category: 'New Policy',
    q: 'How do I buy a new insurance policy?',
    a: 'Buying a new policy via Aditya is simple and paperless. Enter your registration plate number MH-12-GP-1234 on our homepage. Our system pulls live vahan RTO engine details instantly. Compare comprehensive, third-party, and zero-dep premium plans, configure your preferred riders, and pay instantly via UPI or Netbanking to receive the PDF copy within 60 seconds.'
  },
  {
    id: 'faq-05',
    category: 'New Policy',
    q: 'What documents do I need for a new policy?',
    a: 'Practically zero paper uploads are required for new policy generation! All we need is your vehicle Registration Number (such as RC digits) and prior policy details in case of transfer. In rarer cases involving non-vahan registries, our portal lets you upload a snapshot of your RC book into our Safe Document Vault.'
  },
  {
    id: 'faq-06',
    category: 'New Policy',
    q: 'What is IDV (Insured Declared Value)?',
    a: 'Insured Declared Value (IDV) is the maximum insured sum cap paid to the owner if the vehicle is stolen or completely totaled under collision crash circumstances. IDV is calculated based on vehicle age depreciation versus manufacturer retail list price. Setting your IDV correctly ensures comprehensive coverage under IRDAI guidelines.'
  },
  {
    id: 'faq-07',
    category: 'New Policy',
    q: 'What is No Claim Bonus (NCB)?',
    a: 'No Claim Bonus (NCB) is a cumulative premium discount reward awarded to the policyholder for claiming zero accident damages during preceding policy periods. This discount begins at 20% after the first claim-free year and can grow up to a massive 50% after five consecutive years, saving you thousands at renewal.'
  },
  {
    id: 'faq-08',
    category: 'New Policy',
    q: 'What is Zero Depreciation cover?',
    a: 'Zero Depreciation is an essential rider. If an accident occurs and parts require replacement, a standard policy deducts depreciation percentages (plastics 50%, glass 0%, metal 10-30%). Under Zero Depreciation cover, the insurer pays 100% of the replacement parts costs, and you only settle the minor file charge.'
  },
  {
    id: 'faq-09',
    category: 'New Policy',
    q: 'What is the difference between Comprehensive and Third Party?',
    a: 'A Third-Party policy only covers legal and physical liabilities caused to other vehicles or pedestrians in an accident—your own vehicle damages remain 100% uncovered. A Comprehensive policy protects both your vehicle (own damage, self fire, glass repairs, engine flood) and takes care of third-party public liabilities.'
  },
  {
    id: 'faq-10',
    category: 'New Policy',
    q: 'Can I buy insurance for an old vehicle?',
    a: 'Yes, absolutely. Aditya Motor provides comprehensive third-party coverage for second-hand and antique vehicles. For vehicles exceeding 15 years, a manual surveyor valuation inspection may be scheduled via our Pune support desk, though third-party only policies are issued instantly without inspection filters.'
  },

  // 3. RENEWAL (5 questions minimum)
  {
    id: 'faq-11',
    category: 'Renewal',
    q: 'How do I renew my existing policy?',
    a: 'To renew, enter your existing policy or RTO registration number on our "Renew Policy" panel. Our system pulls your prior year record automatically. If your prior policy was with another insurer, your NCB discounts transfer over seamlessly. Verify details, approve the revised quote, checkout, and download your instant policy.'
  },
  {
    id: 'faq-12',
    category: 'Renewal',
    q: 'Can I switch insurer at renewal?',
    a: 'Yes, switching insurer at renewal is safe, easy, and highly recommended to get the best prices. Your accumulated NCB discounts are entirely preserved and transferable. Enter your old policy broker details and select your new carrier on our comparison board, and your new policy is generated instantly.'
  },
  {
    id: 'faq-13',
    category: 'Renewal',
    q: 'What happens if my policy expires — is there an inspection needed?',
    a: 'If your motor insurance has expired for less than 90 days, you can renew directly with active NCB benefits. However, if comprehensive coverage expires for even a single day, an inspection is typically required. We simplify this with a Digital Self-Inspection form: take photos via your phone, upload them, and secure approval within 2 hours.'
  },
  {
    id: 'faq-14',
    category: 'Renewal',
    q: 'Will I lose my NCB if I don\'t renew on time?',
    a: 'You do not lose your accumulated No Claim Bonus (NCB) unless your policy expires beyond a 90-day grace period. If you do not renew within 90 days from the original expiry, your NCB percentage drops directly to zero, meaning you will pay a much higher premium. Always renew on time!'
  },
  {
    id: 'faq-15',
    category: 'Renewal',
    q: 'Can I renew from my phone?',
    a: 'Yes! Our entire Aditya portal is optimized desktop-first and mobile-responsive. You can easily complete the entire comparison, document upload, and netbanking checkout process on your phone, receiving digital PDF copies in under 2 minutes.'
  },

  // 4. CLAIMS (6 questions minimum)
  {
    id: 'faq-16',
    category: 'Claims',
    q: 'How do I file a claim?',
    a: 'Log into your Aditya Dashboard, select your active policy, and click "File a Claim". Upload basic photos showing vehicle damage, complete a quick narration, and click submit. Our Pune based support coordinators handle claims, dispatch tow vehicles, and contact surveyors for cashless repairs within 1 hour.'
  },
  {
    id: 'faq-17',
    category: 'Claims',
    q: 'What documents are needed for a claim?',
    a: 'To process a motor claim under cashless repairs, we only need three documents: (1) Your valid Indian Driving License, (2) Your vehicle Registration Certificate (RC Book), and (3) A copy of the FIR or Police complaints in cases involving severe collision, third-party injuries, or complete theft.'
  },
  {
    id: 'faq-18',
    category: 'Claims',
    q: 'How long does claim settlement take?',
    a: 'For minor accidental repairs completed at any of our authorized 5,000+ cashless partner workshops, approving the repair estimate takes less than 2 hours. Once repairs are done, surveyors complete final verification and settle the invoice with the garage in under 24 hours.'
  },
  {
    id: 'faq-19',
    category: 'Claims',
    q: 'What is cashless claim and how does it work?',
    a: 'Under cashless claims, you do not pay any repair bills out of your pocket. All labor, approved parts, and paint charges are paid by Aditya’s carrier partner directly to the network garage. Your only financial contribution is the mandatory file processing deductible (usually ₹1000 - ₹2000 in India).'
  },
  {
    id: 'faq-20',
    category: 'Claims',
    q: 'Can I use any garage for repair?',
    a: 'Yes, but cashless direct billing only functions at our 5,000+ authorized partner network garages. If you repair at a non-network garage, you must settle the bill with them yourself, then file a reimbursement claim on our dashboard by uploading all original bills, receipt vouchers, and physical surveyor clearances.'
  },
  {
    id: 'faq-21',
    category: 'Claims',
    q: 'What if my claim is rejected?',
    a: 'If a claim is rejected, our customer relations desk is here to support you. We will analyze the surveyor rejection letter side-by-side with your policy wording. If the decision appears unfair or incorrect, our grievance redressal team will escalate the case to the Insurance Ombudsman under IRDAI guidelines.'
  },

  // 5. PAYMENTS (5 questions minimum)
  {
    id: 'faq-22',
    category: 'Payments',
    q: 'What payment methods are accepted?',
    a: 'We accept a comprehensive range of 100% secure payment integrations, including major credit/debit cards (Visa, Mastercard, RuPay), UPI (Google Pay, PhonePe, Paytm), Netbanking across all Indian banks, and various digital wallet options.'
  },
  {
    id: 'faq-23',
    category: 'Payments',
    q: 'Is EMI available for insurance premium?',
    a: 'Yes, EMI (Equated Monthly Installment) plans are supported for comprehensive motor packages on credit cards from ICICI, HDFC, SBI, Axis, and Kotak. This spread-out billing makes protecting your luxury SUVs or cars highly affordable.'
  },
  {
    id: 'faq-24',
    category: 'Payments',
    q: 'Will I get a payment receipt?',
    a: 'Yes, absolutely. A digitally signed tax invoice and official payment receipt is generated instantly post transaction. These are emailed to your registered email address and saved permanently in your personal dashboard’s Document Vault.'
  },
  {
    id: 'faq-25',
    category: 'Payments',
    q: 'What is GST on insurance premium?',
    a: 'Under current Indian taxation rules, motor insurance premiums are subject to standard Goods & Services Tax (GST) at a flat slab rate of 18%. This tax is collected by us and directly paid to the government. Corporate policyholders can claim full GST input credits by providing their GSTIN.'
  },
  {
    id: 'faq-26',
    category: 'Payments',
    q: 'Can I pay by UPI?',
    a: 'Yes, UPI is our recommended payment channel for instant policy delivery. Simply double-click the UPI option during checkout to open a secure QR block or directly approve the payment request inside Google Pay, PhonePe, or BHIM apps.'
  }
];

export const FAQPage: React.FC = () => {
  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'General' | 'New Policy' | 'Renewal' | 'Claims' | 'Payments'>('All');
  const [openIndex, setOpenIndex] = useState<string | null>('faq-01');

  // Tracking helpful score react state
  const [feedback, setFeedback] = useState<Record<string, 'yes' | 'no'>>({});

  const categories = ['All', 'General', 'New Policy', 'Renewal', 'Claims', 'Payments'];

  // Handle accordion logic
  const handleToggle = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  const handleFeedback = (id: string, response: 'yes' | 'no') => {
    setFeedback(prev => ({
      ...prev,
      [id]: response
    }));
  };

  // 1. Text Filter plus Category Filter
  const filteredFaqs = useMemo(() => {
    return CONSTANT_FAQ_POOL.filter(faq => {
      // Category match
      if (selectedCategory !== 'All' && faq.category !== selectedCategory) {
        return false;
      }
      // Text match
      const query = searchQuery.toLowerCase().trim();
      if (query) {
        const matchesQ = faq.q.toLowerCase().includes(query);
        const matchesA = faq.a.toLowerCase().includes(query);
        if (!matchesQ && !matchesA) {
          return false;
        }
      }
      return true;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-16">
      <SeoHelper
        title="Motor Insurance FAQ"
        description="Get answers to common questions about motor insurance policies, renewals, claims, payments, and coverage."
        canonicalPath="/faq"
        schema={[
          createWebPageSchema({
            name: 'Motor Insurance FAQ',
            path: '/faq',
            description:
              'Answers to common questions about motor insurance policies, renewals, claims, payments, and coverage.'
          }),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/faq' }
          ]),
          createFaqSchema(CONSTANT_FAQ_POOL.map((faq) => ({
            question: faq.q,
            answer: faq.a
          })))
        ]}
      />
        
        {/* Search Header Hero */}
      <div className="bg-gradient-to-r from-[#0E246C] via-[#1A3C8F] to-[#2563EB] text-white py-14 px-4 text-center select-none relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <span className="inline-flex items-center gap-1.5 bg-white/10 text-yellow-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/5">
            <HelpCircle className="w-3.5 h-3.5" /> Direct Support Center
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-poppins text-white leading-tight">
            Motor Insurance Made Simple
          </h1>
          <p className="text-blue-105 text-xs sm:text-sm font-medium max-w-lg mx-auto">
            Get transparent answers to all your coverage, VAHAN, claims status, and cashless repair questions in real-time.
          </p>

          {/* Core FAQ Search Box */}
          <div className="relative max-w-xl mx-auto mt-6">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <Search className="w-4.5 h-4.5" />
            </span>
            <input
              id="faq-search-input"
              type="text"
              placeholder="Search your question (e.g. IDV, NCB, Comprehensive)..."
              className="w-full pl-11 pr-10 py-3.5 bg-white border border-transparent rounded-2xl focus:outline-none text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400 shadow-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold p-1 hover:bg-slate-100 rounded-full"
              >
                ✕
              </button>
            )}
          </div>

        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-8 space-y-6">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1.5 justify-center items-center select-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat as any)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat 
                  ? 'bg-[#2563EB] text-white shadow-md' 
                  : 'bg-white border border-gray-150 hover:bg-slate-50 text-[#0A1F5C] hover:text-[#2563EB]'
              }`}
            >
              {cat === 'All' ? '💡 All Questions' : cat}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center text-slate-500">
              <ShieldAlert className="w-10 h-10 text-slate-350 mx-auto mb-3" />
              <p className="font-bold text-[#0D246C]">No answer found for your search inquiry</p>
              <p className="text-xs mt-1">Please try standard words or check if you selected the right category above.</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="mt-4 px-4 py-2 bg-[#0a1f5c] hover:bg-[#2563EB] text-white text-xs font-bold rounded-xl"
              >
                View All FAQ
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openIndex === faq.id;
              const hasGivenFeedback = feedback[faq.id];

              return (
                <div 
                  key={faq.id}
                  className={`bg-white border rounded-2xl overflow-hidden transition-all duration-200 shadow-sm ${
                    isOpen ? 'border-[#2563EB] ring-1 ring-[#2563EB]/10' : 'border-gray-150'
                  }`}
                >
                  <button
                    onClick={() => handleToggle(faq.id)}
                    className="w-full flex justify-between items-start text-left p-5 font-extrabold text-[#051A4C] hover:bg-[#F8FAFF] transition-colors gap-4"
                  >
                    <span className="flex items-start gap-3">
                      <HelpCircle className="w-4.5 h-4.5 text-[#2563EB] shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold font-poppins">{faq.q}</span>
                    </span>
                    <ChevronDown className={`w-4 h-4 text-[#1A3C8F] shrink-0 mt-1 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-50 bg-slate-50/20">
                          {faq.a}

                          {/* Was this helpful ratings strip */}
                          <div className="border-t border-slate-100 pt-4 mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xxs font-bold text-gray-400 select-none">
                            <span>Was this question helpful?</span>
                            
                            {hasGivenFeedback ? (
                              <span className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md flex items-center gap-1 font-bold animate-fadeIn">
                                ✓ Thanks for your feedback!
                              </span>
                            ) : (
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleFeedback(faq.id, 'yes')}
                                  className="flex items-center gap-1 py-1 px-2.5 bg-white border border-gray-200 hover:bg-slate-50 rounded-lg text-slate-700 font-bold transition-all"
                                >
                                  <ThumbsUp className="w-3 h-3 text-[#16A34A]" /> Yes
                                </button>
                                <button
                                  onClick={() => handleFeedback(faq.id, 'no')}
                                  className="flex items-center gap-1 py-1 px-2.5 bg-white border border-gray-200 hover:bg-slate-50 rounded-lg text-slate-700 font-bold transition-all"
                                >
                                  <ThumbsDown className="w-3 h-3 text-[#EF4444]" /> No
                                </button>
                              </div>
                            )}
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })
          )}
        </div>

      </div>

    </div>
  );
};

/* ========================================================================= */
/*                          4. PRIVACY POLICY (/privacy)                     */
/* ========================================================================= */

export const PrivacyPage: React.FC = () => {
  const [activeAnchor, setActiveAnchor] = useState('introduction');

  const sections = [
    { id: 'introduction', label: '1. Introduction' },
    { id: 'information-collected', label: '2. Information We Collect' },
    { id: 'how-we-use', label: '3. How We Use Information' },
    { id: 'data-sharing', label: '4. Data Sharing Lanes' },
    { id: 'data-security', label: '5. Data Security Standards' },
    { id: 'cookies-policy', label: '6. Cookies Transparency' },
    { id: 'your-rights', label: '7. Your Statutory Rights' },
    { id: 'data-retention', label: '8. Data Retention Rules' },
    { id: 'third-party-links', label: '9. Third Party Web Links' },
    { id: 'children-privacy', label: '10. Children’s Privacy' },
    { id: 'changes-policy', label: '11. Changes to Policy' },
    { id: 'contact-officer', label: '12. Grievance Officer' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveAnchor(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 120,
        behavior: 'smooth'
      });
      setActiveAnchor(id);
    }
  };

  // Structured schema for GDPR/India Data protection policies
  const privacySchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    'name': 'Privacy Policy | Aditya Motor Insurance Services',
    'description': 'Aditya Motor Privacy Policy detailing data collection, regulatory IRDAI protection protocols, and secure Razorpay checkouts.',
    'publisher': {
      '@type': 'InsuranceAgency',
      'name': 'Aditya Motor Insurance Services Pvt. Ltd.',
      'url': 'https://adityamotor.in'
    }
  };

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      <SeoHelper 
        title="Privacy Policy" 
        description="Learn how Aditya Motor Insurance Services collects, encrypts, and handles your vehicle registrations and payment configurations."
        canonicalPath="/privacy"
        schema={privacySchema}
      />

      {/* TOP HEADER HEADER */}
      <div className="bg-gradient-to-r from-[#0A1F5C] to-[#1A3C8F] text-white py-14 px-4 text-center">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="text-xxs font-mono text-yellow-300 bg-white/15 px-3 py-1 rounded-full uppercase tracking-widest font-extrabold border border-white/10">
            Last updated: 01 January 2024
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold font-poppins tracking-tight">
            Privacy Policy & Data Security
          </h1>
          <p className="text-blue-100/90 max-w-xl mx-auto text-xs sm:text-sm font-medium">
            We are committed to securing your personal VAHAN queries, vehicle records, and checkout integrations.
          </p>
        </div>
      </div>

      {/* DYNAMIC TWO-COLUMN CONFIG */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* L. STICKY SIDEBAR (TOC) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28 bg-white p-6 border border-gray-150 rounded-2xl shadow-sm text-left">
            <h3 className="font-bold text-xs uppercase text-gray-400 tracking-widest border-b border-gray-100 pb-2.5 mb-4 font-poppins">
              Table of Contents
            </h3>
            <nav className="space-y-1.5 font-poppins">
              {sections.map(sec => (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={`w-full text-left text-xs font-bold py-2 px-3 rounded-lg transition-all flex items-center justify-between cursor-pointer ${
                    activeAnchor === sec.id 
                      ? 'bg-blue-50 text-[#1A3C8F] translate-x-1 border-l-2 border-[#1A3C8F]' 
                      : 'text-gray-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <span>{sec.label}</span>
                  {activeAnchor === sec.id && <div className="w-1.5 h-1.5 bg-[#1A3C8F] rounded-full" />}
                </button>
              ))}
            </nav>
            <div className="border-t border-slate-100 pt-4 mt-6 text-xxs text-gray-400 leading-normal font-sans">
              Need immediate digital privacy escalation? Send a certified helpdesk letter to: <span className="font-bold text-[#1A3C8F]">privacy@adityamotor.in</span>
            </div>
          </aside>

          {/* R. CONTENT SECTIONS */}
          <main className="col-span-12 lg:col-span-8 bg-white border border-gray-150 rounded-2xl md:rounded-3xl shadow-xs p-6 md:p-10 space-y-10 text-left">
            
            {/* Sec 1 */}
            <section id="introduction" className="space-y-3 scroll-mt-28">
              <h2 className="text-lg md:text-xl font-bold font-poppins text-[#0A1F5C] border-b border-gray-100 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full" /> 1. Introduction
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-semibold">
                Aditya Motor Insurance Services ("we", "our", "us") is committed to protecting the privacy of our users. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.
              </p>
              <p className="text-gray-500 text-xxs sm:text-xs leading-normal">
                As a registered IRDAI motor intermediary broker in India, we operate strictly within unified regulatory guidelines to calculate insurance quotes, issue mock covers during sandbox scenarios, and forward claim requests to designated surveyor channels.
              </p>
            </section>

            {/* Sec 2 */}
            <section id="information-collected" className="space-y-4 scroll-mt-28">
              <h2 className="text-lg md:text-xl font-bold font-poppins text-[#0A1F5C] border-b border-gray-100 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full" /> 2. Information We Collect
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                We capture your data through form entries, automated RTO lookups, and browser logs. Specifically:
              </p>
              
              <div className="space-y-3.5 pl-2 border-l-2 border-gray-100">
                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-xs text-slate-800">2.1 Personal Information:</h4>
                  <ul className="list-disc pl-5 text-xxs sm:text-xs text-gray-500 space-y-1.5 font-medium">
                    <li>Name, mobile phone number, email credentials.</li>
                    <li>Vehicle registration smartcard plate number, engine details, chassis string.</li>
                    <li>Date of birth (to compute statutory Personal Accident cover criteria).</li>
                    <li>Payment parameters (such as bank details or billing invoices. These are completely encrypted, and are not stored on our databases).</li>
                    <li>Billing address, state coordinates, and RTO city location.</li>
                  </ul>
                </div>

                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-xs text-slate-800">2.2 Automatically Collected:</h4>
                  <p className="text-xxs sm:text-xs text-gray-500 font-medium">
                    IP address block, browser type, device information metadata, clickable coordinates pattern, total minutes spent on estimators, cookies, and pixel trackers details.
                  </p>
                </div>

                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-xs text-slate-800">2.3 Third Party Sources:</h4>
                  <p className="text-xxs sm:text-xs text-gray-500 font-medium">
                    Ministry of Road Transport VAHAN unified API databases (to prefill RTO make, model, chassis, and body registration details) and partner insurance insurer APIs.
                  </p>
                </div>
              </div>
            </section>

            {/* Sec 3 */}
            <section id="how-we-use" className="space-y-3 scroll-mt-28">
              <h2 className="text-lg md:text-xl font-bold font-poppins text-[#0A1F5C] border-b border-gray-100 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full" /> 3. How We Use Your Information
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                All data channeled is deployed strictly to optimize motor insurance servicing. We utilize data:
              </p>
              <ul className="list-decimal pl-5 text-xxs sm:text-xs text-gray-500 space-y-2.5 font-medium">
                <li>To generate direct policy quotes, evaluate IDV values, and support instant online checkout.</li>
                <li>To verify applicant identity, validate RC credentials, and block insurance fraudulent patterns.</li>
                <li>To deliver PDF receipts, policy certificates, claim reminders, and legal IRDAI receipts.</li>
                <li>To assist our Pune Baner helpdesk and resolve claim disputes on cashless networks.</li>
                <li>To optimize algorithms, repair latency on the server, and improve sitemap navigations.</li>
                <li>To satisfy compliance directives bound by the IRDAI authority and government laws of India.</li>
              </ul>
            </section>

            {/* Sec 4 */}
            <section id="data-sharing" className="space-y-3 scroll-mt-28">
              <h2 className="text-lg md:text-xl font-bold font-poppins text-[#0A1F5C] border-b border-gray-100 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full" /> 4. Data Sharing
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                We share your data strictly on a need-to-know basis. Your records are forwarded solely to:
              </p>
              <ul className="list-disc pl-5 text-xxs sm:text-xs text-gray-500 space-y-1.5 font-medium">
                <li><span className="font-extrabold text-slate-700">Partner Insurers</span> (HDFC Ergo, Bajaj Allianz, Tata AIG, ICICI Lombard) to bind and generate underwriting covers.</li>
                <li><span className="font-extrabold text-slate-700">Payment Gateways</span> (Razorpay, Cashfree) using standard client SSL encryption tunnels.</li>
                <li><span className="font-extrabold text-slate-700">Regulatory Authorities</span> (IRDAI, judicial courts) when demanded by statutory audit commands.</li>
              </ul>
              <div className="bg-emerald-50 text-emerald-800 text-xxs font-extrabold px-3 py-2.5 rounded-lg border border-emerald-100/50">
                🔒 WE NEVER SELL, LEASE, OR TRANSACT YOUR PHONE NUMBER OR VEHICLE METADATA TO SPAM ADVERTISERS FOR THIRD-PARTY CAMPAIGNS.
              </div>
            </section>

            {/* Sec 5 */}
            <section id="data-security" className="space-y-3 scroll-mt-28">
              <h2 className="text-lg md:text-xl font-bold font-poppins text-[#0A1F5C] border-b border-gray-100 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full" /> 5. Data Security Standards
              </h2>
              <p className="text-gray-500 text-xxs sm:text-xs leading-relaxed">
                Aditya Motor utilizes enterprise-grade defensive infrastructures to guard records. This encompasses:
              </p>
              <ul className="list-disc pl-5 text-xxs sm:text-xs text-gray-500 space-y-1 font-medium">
                <li><span className="font-bold text-slate-700">256-bit SSL encryption</span> applied on all transmissions.</li>
                <li>Strict compliance with <span className="font-bold text-slate-700">PCI DSS</span> checkout operations rules.</li>
                <li>Data hosting localized inside <span className="font-bold text-slate-700">Indian server centers</span>.</li>
                <li>Employee credentials checks and security network pen-tests.</li>
              </ul>
            </section>

            {/* Sec 6 */}
            <section id="cookies-policy" className="space-y-3 scroll-mt-28">
              <h2 className="text-lg md:text-xl font-bold font-poppins text-[#0A1F5C] border-b border-gray-100 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full" /> 6. Cookies Policy
              </h2>
              <p className="text-gray-500 text-xxs sm:text-xs leading-normal">
                We distribute standard cookies categories:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xxs font-medium text-gray-600">
                <div className="p-3 bg-[#FAFBFD] border rounded-lg">
                  <span className="font-bold block text-slate-800">Essential (Enforced)</span>
                  Enables payment handshakes, authenticates dashboard user tokens, and controls CSRF locks.
                </div>
                <div className="p-3 bg-[#FAFBFD] border rounded-lg">
                  <span className="font-bold block text-slate-800">Functional (Recommended)</span>
                  Saves your plate chassis queries so you skip writing details on your next visit.
                </div>
                <div className="p-3 bg-[#FAFBFD] border rounded-lg">
                  <span className="font-bold block text-slate-800">Analytics (Audits)</span>
                  Helps our engineers assess click latency and checkout timeouts in Pune/Mumbai zones.
                </div>
                <div className="p-3 bg-[#FAFBFD] border rounded-lg">
                  <span className="font-bold block text-slate-800">Marketing (Offers)</span>
                  Displays discount banners or push notice prompts representing specific renewal margins.
                </div>
              </div>
            </section>

            {/* Sec 7 */}
            <section id="your-rights" className="space-y-3 scroll-mt-28">
              <h2 className="text-lg md:text-xl font-bold font-poppins text-[#0A1F5C] border-b border-gray-100 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full" /> 7. Your Statutory Rights
              </h2>
              <p className="text-gray-500 text-xxs sm:text-xs leading-relaxed font-sans">
                Under Digital Data Protection frameworks in India, you are authorized premium control options over your data. You may demand to:
              </p>
              <div className="flex flex-wrap gap-2 text-[10px] font-bold text-gray-600">
                <span className="px-3 py-1 bg-slate-100 border rounded-md">✓ Access Records</span>
                <span className="px-3 py-1 bg-slate-100 border rounded-md">✓ Correct Inaccuracies</span>
                <span className="px-3 py-1 bg-slate-100 border rounded-md">✓ File Erasure Requests</span>
                <span className="px-3 py-1 bg-slate-100 border rounded-md">✓ Port Policy Data</span>
                <span className="px-3 py-1 bg-slate-100 border rounded-md">✓ Withdraw Marketing consent</span>
              </div>
              <p className="text-[#1A3C8F] text-xxs font-semibold">
                To execute any of these statutory calls, compose a request to: <span className="underline">privacy@adityamotor.in</span>
              </p>
            </section>

            {/* Sec 8 */}
            <section id="data-retention" className="space-y-3 scroll-mt-28">
              <h2 className="text-lg md:text-xl font-bold font-poppins text-[#0A1F5C] border-b border-gray-100 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full" /> 8. Data Retention Rules
              </h2>
              <p className="text-gray-500 text-xxs sm:text-xs leading-relaxed">
                We archive information for the duration of active subscription accounts. Following termination, we are legally compelled by statutory IRDAI guidelines to store historic policies certificates and ledger transactional summaries for <span className="font-black text-slate-900">7 years</span> to satisfy anti-money laundering and corporate audit requirements.
              </p>
            </section>

            {/* Sec 9 */}
            <section id="third-party-links" className="space-y-3 scroll-mt-28">
              <h2 className="text-lg md:text-xl font-bold font-poppins text-[#0A1F5C] border-b border-gray-100 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full" /> 9. Third Party Web Links
              </h2>
              <p className="text-gray-500 text-xxs sm:text-xs leading-relaxed font-sans">
                Our pages contain options referencing external partners (e.g. payment Razorpay, partner garage websites). We hold zero liability for privacy security modules running on third-party links, and encourage checking their private frameworks once redirected.
              </p>
            </section>

            {/* Sec 10 */}
            <section id="children-privacy" className="space-y-3 scroll-mt-28">
              <h2 className="text-lg md:text-xl font-bold font-poppins text-[#0A1F5C] border-b border-gray-100 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full" /> 10. Children’s Privacy
              </h2>
              <p className="text-gray-500 text-xxs sm:text-xs leading-relaxed">
                "We do not knowingly collect data from users under 18." Registration, driving license entries, and quote calculations are designed for individuals holding valid motor operation authorizations.
              </p>
            </section>

            {/* Sec 11 */}
            <section id="changes-policy" className="space-y-3 scroll-mt-28">
              <h2 className="text-lg md:text-xl font-bold font-poppins text-[#0A1F5C] border-b border-gray-100 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full" /> 11. Changes to Policy
              </h2>
              <p className="text-gray-500 text-xxs sm:text-xs leading-relaxed">
                We hold authorizations to edit this privacy document. When security parameter shifts are implemented, we will update the version code at the header of this page, issuing notice banners inside your customer dashboard.
              </p>
            </section>

            {/* Sec 12 */}
            <section id="contact-officer" className="space-y-4 scroll-mt-28 bg-[#F8FAFF] p-6 rounded-2xl border border-blue-50">
              <h2 className="text-base font-extrabold font-poppins text-[#0A1F5C] flex items-center gap-2">
                👨‍💼 12. Contact — Privacy Grievance Officer
              </h2>
              <p className="text-gray-600 text-xs leading-relaxed">
                If you hold grievances or seek immediate resolution of specific private metadata, write to:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xxs sm:text-xs text-gray-500 font-semibold font-sans">
                <div className="space-y-1">
                  <span className="block text-slate-800 text-[10px] uppercase tracking-wider font-extrabold font-poppins text-slate-400">Officer Contact:</span>
                  <p className="font-extrabold text-[#0A1F5C] text-sm">Aditya Kumar</p>
                  <p>Designation: Chief Executive Officer</p>
                  <p>Email: privacy@adityamotor.in</p>
                </div>
                <div className="space-y-1">
                  <span className="block text-slate-800 text-[10px] uppercase tracking-wider font-extrabold font-poppins text-slate-400">Headquarters Office Address:</span>
                  <p className="text-[#0A1F5C] font-semibold">Aditya Motor Insurance Services Pvt. Ltd.</p>
                  <p>Reg No. 504, Fifth Floor, Baner Biz Bay,</p>
                  <p>Baner Main Rd, Baner, Pune, MH, 411045</p>
                </div>
              </div>

              <div className="border-t border-blue-100/50 pt-2 text-[10px] text-gray-400 leading-normal">
                Response Time assurance: We address privacy enquiries within <span className="font-bold text-[#1A3C8F]">30 days</span> in compliance with Indian IT Act directives.
              </div>
            </section>

          </main>

        </div>
      </div>
    </div>
  );
};

/* ========================================================================= */
/*                           5. TERMS & CONDITIONS (/terms)                  */
/* ========================================================================= */

export const TermsPage: React.FC = () => {
  const [activeAnchor, setActiveAnchor] = useState('acceptance');

  const terms = [
    { id: 'acceptance', label: '1. Acceptance of Terms' },
    { id: 'service-description', label: '2. Service Description' },
    { id: 'license-regulatory', label: '3. IRDAI Broker License' },
    { id: 'user-eligibility', label: '4. Eligibility Rules' },
    { id: 'account-security', label: '5. Account Security' },
    { id: 'purchase-terms', label: '6. Purchase Guidelines' },
    { id: 'premium-payment', label: '7. Payment Protocols' },
    { id: 'cancellation-refund', label: '8. Cancellation Refunds' },
    { id: 'claims-terms', label: '9. Claims Filing Terms' },
    { id: 'prohibited-activities', label: '10. Forbidden Actions' },
    { id: 'intellectual-property', label: '11. Intellectual Property' },
    { id: 'liability-limit', label: '12. Limitation of Liability' },
    { id: 'indemnification', label: '13. Indemnification Details' },
    { id: 'dispute-resolution', label: '14. Dispute Resolution' },
    { id: 'governing-law', label: '15. Governing Indian Law' },
    { id: 'contact-legal', label: '16. Contact For Legal queries' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const term of terms) {
        const el = document.getElementById(term.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveAnchor(term.id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTerm = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 120,
        behavior: 'smooth'
      });
      setActiveAnchor(id);
    }
  };

  const termsSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    'name': 'Terms & Conditions | Aditya Motor Insurance Services',
    'description': 'The official customer license and transaction code terms governing Aditya Motor India digital systems.'
  };

  return (
    <div className="bg-[#FAFBFD] min-h-screen pb-20">
      <SeoHelper 
        title="Terms & Conditions" 
        description="Review our plain-English terms & conditions. Understand your eligibility, license warranties, refund policy, and court jurisdiction."
        canonicalPath="/terms"
        schema={termsSchema}
      />

      {/* TOP HEADER HEADER */}
      <div className="bg-gradient-to-r from-[#051A4C] to-[#122A6E] text-white py-14 px-4 text-center">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="text-xxs font-mono text-yellow-300 bg-white/15 px-3 py-1 rounded-full uppercase tracking-widest font-extrabold border border-white/10">
            Plain English Customer Agreement
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold font-poppins tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-blue-100/90 max-w-xl mx-auto text-xs sm:text-sm font-semibold">
            No complex legalese. Clear boundaries with human "What this means for you" breakdowns of your rights.
          </p>
        </div>
      </div>

      {/* DYNAMIC TWO-COLUMN CONFIG */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* L. STICKY SIDEBAR (TOC) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28 bg-white p-5 border border-gray-150 rounded-2xl shadow-sm text-left max-h-[75vh] overflow-y-auto font-poppins">
            <h3 className="font-bold text-xs uppercase text-gray-400 tracking-widest border-b border-gray-100 pb-2 mb-3">
              Sections Index
            </h3>
            <nav className="space-y-1">
              {terms.map(t => (
                <button
                  key={t.id}
                  onClick={() => scrollToTerm(t.id)}
                  className={`w-full text-left text-xxs font-bold py-1.5 px-2.5 rounded-lg transition-all flex items-center justify-between cursor-pointer ${
                    activeAnchor === t.id 
                      ? 'bg-blue-50 text-[#1A3C8F] translate-x-1 font-bold' 
                      : 'text-gray-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <span>{t.label}</span>
                  {activeAnchor === t.id && <div className="w-1.5 h-1.5 bg-[#1A3C8F] rounded-full" />}
                </button>
              ))}
            </nav>
            <div className="border-t border-slate-100 pt-3 mt-4 text-[10px] text-gray-400">
              Juridical scope: Pune Courts, Maharashtra 🇮🇳
            </div>
          </aside>

          {/* R. CONTENT SECTIONS */}
          <main className="col-span-12 lg:col-span-8 bg-white border border-gray-150 rounded-3xl shadow-xs p-6 md:p-10 space-y-12 text-left text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
            
            <p className="font-semibold text-[#0A1F5C] text-sm">
              Welcome to Aditya Motor Insurance Services. These terms establish the relationship between you and Aditya Motor. Navigating our estimators, calculating RTO parameters, or testing demo policy binds your assent to these items in full.
            </p>

            {/* Sec 1 */}
            <section id="acceptance" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">1. Acceptance of Terms</h3>
              <p>
                By creating user records or buying simulators covers on our site, you verify that you have reached legal majority, completed necessary VAHAN checks, and accepted these guidelines.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> Using our digital tools means you agree to stick to his basic customer handbook. It holds legal weight.
              </div>
            </section>

            {/* Sec 2 */}
            <section id="service-description" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">2. Service Description</h3>
              <p>
                Aditya Motor of India provides dynamic aggregate search matching. We compile, filter, and structure quotes from HDFC, ICICI, Bajaj Allianz, and Tata AIG, permitting instantaneous comparison and direct claims booking requests.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> We act as a friendly broker bridge. We fetch quotes from multiple insurance companies to get you the absolute best rates.
              </div>
            </section>

            {/* Sec 3 */}
            <section id="license-regulatory" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">3. IRDAI License & Regulatory Compliance</h3>
              <p>
                We distribute products as an authorized digital insurance broker intermediate. This portal, calculations coefficients, and IDV deductibles strictly conform with IRDAI General Guidelines (Motor Insurance Code). Licensed Registered Intermediate Office Number 892.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> We are certified. We operate under direct audits of the government of India so your coverage is 100% legal.
              </div>
            </section>

            {/* Sec 4 */}
            <section id="user-eligibility" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">4. User Eligibility</h3>
              <p>
                To generate motor quotes or register policy accounts, you must: (A) Be at least 18 years of age. (B) Possess a valid Indian Driving License. (C) Hold legal ownership over the target automobile or hold standard power of attorney authorization certificates.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> You must be an adult holding valid driving cards to purchase insurance on behalf of the vehicle owner.
              </div>
            </section>

            {/* Sec 5 */}
            <section id="account-security" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">5. Account Registration & Security</h3>
              <p>
                When utilizing our dashboard for uploading damaged vehicle photos, you agree to secure your mobile verification loops. Any activity initiated under your verified email is assumed to be authorized by you.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> Keep your login code safe. Don't upload fake details or share your verification emails with strangers.
              </div>
            </section>

            {/* Sec 6 */}
            <section id="purchase-terms" className="space-y-3 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">6. Insurance Purchase Terms</h3>
              <p>
                Generated quotes remain active strictly for <span className="font-bold text-[#051A4C]">7 business days</span>. A policy calculations is legally issued only post successful validation by the underwriting insurer's VAHAN checking desk. Any false statement voids the policy cover block in full.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> Live rates fluctuate. Buying a plan requires correct vehicle engine metadata. Liars get their insurance cancelled without payouts.
              </div>
            </section>

            {/* Sec 7 */}
            <section id="premium-payment" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">7. Premium Payment Terms</h3>
              <p>
                Payments are processed instantly via Razorpay, utilizing secure PCI DSS tunnels. The actual cover becomes active only when the funds clear with the partner insurer group. All prices shown in the invoices are inclusive of Goods & Services Tax (GST) of 18%.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> Your payment is processed safely. A standard 18% GST of India is added to all motor premiums.
              </div>
            </section>

            {/* Sec 8 */}
            <section id="cancellation-refund" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">8. Policy Cancellation & Refund Policy</h3>
              <p>
                Under IRDAI standard terms, you may cancel your motor coverage within <span className="font-bold text-[#0A1F5C]">15 days</span> of generation. Refunds are processed and dispatched within 7 business days, provided no claims have been filed or registered during this period.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> Change of mind? Refund requests get filled within 15 days if you haven't raised claims on the car.
              </div>
            </section>

            {/* Sec 9 */}
            <section id="claims-terms" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">9. Claims Process Terms</h3>
              <p>
                Filing is subject to instant review by partner insurance surveyors. You must upload legal RC smartcards, neat panel collision images, and garage quote details. Cashless settlements are dispatched solely to partner workshops within our active network.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> We expedite claims. Give us correct collision images and a valid license so our network workshops start fixing it within 4 hours.
              </div>
            </section>

            {/* Sec 10 */}
            <section id="prohibited-activities" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">10. Prohibited Activities</h3>
              <p>
                You are forbidden from: (1) Deploying automated scrape scripts or scrapers to extract pricing data. (2) Injecting malicious code block segments. (3) Simulating multiple false accidents files. (4) Registering fake plate strings.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> Don't try to hack or bot-scrape our system parameters. We immediately lock accounts found abusing RTO lookup.
              </div>
            </section>

            {/* Sec 11 */}
            <section id="intellectual-property" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">11. Intellectual Property</h3>
              <p>
                The Aditya Motor trademarks, quote comparators matching modules, interactive vector road drawings, site metadata code, and brand logos are protected under Indian Copyright and Trademark Acts.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> Our custom software, SVGs, and text are proprietary. You can't repackage our system architecture.
              </div>
            </section>

            {/* Sec 12 */}
            <section id="liability-limit" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">12. Limitation of Liability</h3>
              <p>
                Aditya Motor acts as an intermediary. We are not responsible for underwriting rejections or survey adjustment delays triggered by partner insurer boards. Under no condition can our aggregate corporate liability hold weight greater than the transaction fee cleared.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> The actual coverage payout is determined by Bajaj, Tata, HDFC, or ICICI. We assist you, but aren't the ones paying out.
              </div>
            </section>

            {/* Sec 13 */}
            <section id="indemnification" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">13. Indemnification</h3>
              <p>
                You agree to defend and hold harmless Aditya Motor, its managers, surveyors, and developers from any third-party legal disputes or regulatory fines arising out of your fraudulent actions or driving breaches under influence.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> If you cheat or drink-drive, provoking lawsuits, you can't blame our broker support team.
              </div>
            </section>

            {/* Sec 14 */}
            <section id="dispute-resolution" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">14. Dispute Resolution</h3>
              <p>
                Any conflict, regulatory claim variance, or technical payment arbitration shall be referred to standard arbitration in compliance with the Indian Arbitration and Conciliation Act. The venue and place of dispute resolution is <span className="font-bold text-[#051A4C]">Pune, Maharashtra</span>.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> Friendly resolution first! Unresolved legal battles will take place in Pune courts.
              </div>
            </section>

            {/* Sec 15 */}
            <section id="governing-law" className="space-y-2 scroll-mt-28">
              <h3 className="font-bold font-poppins text-sm md:text-base text-[#0A1F5C] border-b border-gray-50 pb-1">15. Governing Law</h3>
              <p>
                This agreement and associated privacy terms are governed in accordance with Indian State Law, IT Acts, and general IRDAI compliance directives of Delhi and IRDAI rules of Hyderabad.
              </p>
              <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl text-xxs font-semibold border border-emerald-100/50">
                💡 <span className="font-extrabold uppercase">What this means for you:</span> This entire contract resides under standard Indian legal frameworks.
              </div>
            </section>

            {/* Sec 16 */}
            <section id="contact-legal" className="space-y-4 scroll-mt-28 bg-[#F8FAFF] p-6 rounded-2xl border border-blue-50">
              <h3 className="font-extrabold font-poppins text-sm md:text-base text-[#0A1F5C] flex items-center gap-2">
                ⚖️ 16. Contact for Legal Queries
              </h3>
              <p className="text-gray-600 text-xs leading-relaxed">
                For legal notifications, compliance requests, or arbitration filings, contact our legal desk:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xxs sm:text-xs text-gray-500 font-semibold font-sans">
                <div>
                  <span className="block text-slate-400 text-[9px] uppercase tracking-wider font-extrabold">Office Legal Counsel:</span>
                  <p className="font-extrabold text-[#051A4C]">Adv. S. K. Deshmukh &amp; Partners</p>
                  <p>Aditya Motor Corporate Desk</p>
                  <p>Email: legal@adityamotor.in</p>
                </div>
                <div>
                  <span className="block text-slate-400 text-[9px] uppercase tracking-wider font-extrabold">Registration Address:</span>
                  <p>Aditya Motor Insurance Services Pvt. Ltd.</p>
                  <p>Fifth Floor, Baner Biz Bay,</p>
                  <p>Baner, Pune, India - 411045</p>
                </div>
              </div>
            </section>

          </main>

        </div>
      </div>
    </div>
  );
};

/* ========================================================================= */
/*                            6. SITEMAP PAGE (/sitemap)                     */
/* ========================================================================= */

export const SitemapPage: React.FC = () => {
  const sitemapSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    'url': 'https://adityamotor.in',
    'name': 'Aditya Motor Insurance Services',
    'potentialAction': {
      '@type': 'SearchAction',
      'target': 'https://adityamotor.in/#/sitemap?search={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };

  const directory = [
    {
      category: '🏠 Home & Core',
      links: [
        { label: 'Home Page Landing', path: '/' },
        { label: 'Ministry VAHAN Query Starter', path: '/vehicle-lookup' }
      ]
    },
    {
      category: '🛡️ Motor Insurance',
      links: [
        { label: 'Car Insurance Plans', path: '/quote?type=car' },
        { label: 'Two Wheeler Shield', path: '/quote?type=two-wheeler' },
        { label: 'Commercial Truck Cover', path: '/quote?type=commercial' },
        { label: 'Electric Vehicle Plans', path: '/quote?type=ev' }
      ]
    },
    {
      category: '🧮 Digital Tools',
      links: [
        { label: 'Premium Comparison Engine', path: '/quote' },
        { label: 'Unified VAHAN Vehicle Search', path: '/vehicle-lookup' },
        { label: 'Cashless Garage Network Map', path: '/garage-locator' }
      ]
    },
    {
      category: '👨‍💼 Personal Account',
      links: [
        { label: 'Login Authentication', path: '/login' },
        { label: 'Register Sign Up', path: '/register' },
        { label: 'Customer Claims Vault', path: '/dashboard?tab=claims' },
        { label: 'Active Policy Certificates', path: '/dashboard?tab=policies' }
      ]
    },
    {
      category: '📄 Information & Trust',
      links: [
        { label: 'About Aditya Motor Company', path: '/about' },
        { label: 'Insurance Blog knowledge hub', path: '/blog' },
        { label: 'FAQ Motor Helpdesk Accordions', path: '/faq' },
        { label: 'Connect support options Form', path: '/contact' }
      ]
    },
    {
      category: '⚖️ Legal & Security',
      links: [
        { label: 'Privacy Policy Standards', path: '/privacy' },
        { label: 'Terms & Conditions Payouts', path: '/terms' },
        { label: 'XML Sitemap XML Index', path: '/sitemap.xml', external: true }
      ]
    }
  ];

  return (
    <div className="bg-[#FAFBFD] min-h-screen py-16 px-4">
      <SeoHelper 
        title="Sitemap Visual Directory" 
        description="Comprehensive visual HTML sitemap index. Easily search and explore core comparison tool, active customer dashboards, privacy statements, and cashless garage locations."
        canonicalPath="/sitemap"
        schema={sitemapSchema}
      />

      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 bg-blue-50 text-[#1A3C8F] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-blue-100">
            🌳 Site Index Guide
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold font-poppins text-[#0A1F5C] tracking-tight">
            Comprehensive Sitemap
          </h1>
          <p className="text-sm text-gray-500 max-w-xl mx-auto">
            Quickly locate any comparison calculator, digital dashboard, faq drawer, or regulatory statement on the Aditya Motor portal.
          </p>
        </div>

        {/* Visual Folder Tree Map Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {directory.map((cat, i) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              key={cat.category}
              className="bg-white p-6 border border-gray-150 rounded-2xl shadow-xs text-left select-none relative group hover:border-blue-200 hover:shadow-md transition-all"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-slate-100 group-hover:bg-[#1A3C8F] rounded-l-2xl transition-colors" />
              <div className="pl-2 space-y-4">
                <h3 className="font-extrabold font-poppins text-xs tracking-wider uppercase text-[#0A1F5C] flex items-center gap-2">
                  {cat.category}
                </h3>
                
                <ul className="space-y-3 pl-3 text-xs text-gray-500 relative border-l border-slate-100">
                  {cat.links.map(link => (
                    <li key={link.label} className="relative pl-4">
                      {/* Visual branch connector line */}
                      <span className="absolute left-0 top-2 w-2.5 h-0.5 bg-slate-100" />
                      
                      {link.external ? (
                        <a 
                          href={link.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#2563EB] font-bold hover:underline hover:text-[#0A1F5C] transition-colors inline-flex items-center gap-1 text-[11px]"
                        >
                          {link.label} <ExternalLink className="w-3 h-3 text-gray-400 shrink-0" />
                        </a>
                      ) : (
                        <Link
                          to={link.path}
                          className="text-[#2563EB] font-bold hover:underline hover:text-[#0A1F5C] transition-colors text-[11px]"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Search Callout */}
        <div className="bg-[#F8FAFF] p-6 rounded-2xl border border-blue-50/60 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div className="space-y-1">
            <h4 className="font-bold text-xs text-[#0A1F5C] font-poppins">Looking for a specific cashless repair address?</h4>
            <p className="text-xxs text-gray-500">Press <span className="bg-slate-200 px-1 py-0.5 rounded font-bold font-mono text-[10px]">Ctrl+K</span> or <span className="bg-slate-200 px-1 py-0.5 rounded font-bold font-mono text-[10px]">Cmd+K</span> anywhere to activate our real-time smart spotlight search.</p>
          </div>
          <button
            onClick={() => window.dispatchEvent(new Event('amis-open-search'))}
            className="bg-[#0A1F5C] hover:bg-[#2563EB] text-white text-xxs font-extrabold px-4 py-2 rounded-xl transition-all font-poppins cursor-pointer shrink-0"
          >
            🔍 Launcher search
          </button>
        </div>

      </div>
    </div>
  );
};
