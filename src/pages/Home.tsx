/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { MOCK_VAHAN_DB } from '../utils/constants';
import { SeoHelper } from '../components/common/SEOHelper';
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createServiceSchema,
  createWebPageSchema,
  organizationSchema,
  websiteSchema
} from '../utils/seo';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Star,
  CheckCircle,
  ArrowRight,
  Zap,
  Award,
  Search,
  Car,
  Bike,
  Truck,
  Sparkles,
  HelpCircle,
  FileText,
  Layers,
  ShieldCheck,
  RefreshCw,
  Lock,
  Clock,
  PhoneCall,
  Coins,
  ChevronDown,
  Camera,
  Wrench,
  Mail,
  QrCode,
  MessageSquare,
  Check
} from 'lucide-react';

const CountUp: React.FC<{ end: number; duration?: number; suffix?: string }> = ({ end, duration = 1.2, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let containerActive = true;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      if (containerActive) {
        setCount(Math.floor(progress * end));
      }
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
    return () => {
      containerActive = false;
    };
  }, [end, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
};

const CountUpFloat: React.FC<{ end: number; duration?: number; suffix?: string; decimals?: number }> = ({ end, duration = 1.2, suffix = '', decimals = 1 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let containerActive = true;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      if (containerActive) {
        setCount(progress * end);
      }
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
    return () => {
      containerActive = false;
    };
  }, [end, duration]);

  return <span>{count.toFixed(decimals)}{suffix}</span>;
};

export const HomePage: React.FC = () => {
  const { setQuoteDetails } = useApp();
  const navigate = useNavigate();

  // State Management
  const [selectedTab, setSelectedTab] = useState<'car' | '2wheeler' | 'commercial'>('car');
  const [plateNumber, setPlateNumber] = useState('');
  const [errorText, setErrorText] = useState('');

  // Testimonials Carousel, FAQ Accordion, Newsletter, and WhatsApp QR states
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [showWhatsAppQR, setShowWhatsAppQR] = useState(false);

  const homeSchema = [
    organizationSchema,
    websiteSchema,
    createWebPageSchema({
      name: 'Motor Insurance Comparison and Renewal',
      path: '/',
      description:
        'Compare motor insurance plans online, renew vehicle policies, and access claim support and cashless garages across India.'
    }),
    createBreadcrumbSchema([
      { name: 'Home', path: '/' }
    ]),
    createServiceSchema({
      name: 'Motor Insurance Comparison',
      path: '/',
      description:
        'Compare motor insurance quotes for cars, bikes, EVs, and commercial vehicles with renewal and claims assistance.'
    }),
    createFaqSchema([
      {
        question: 'What is the difference between Comprehensive and Third Party insurance?',
        answer:
          'Comprehensive covers both your vehicle damage and third-party liability. Third Party only covers damage to others and not your own vehicle.'
      },
      {
        question: 'Can I check my existing policy by vehicle number?',
        answer:
          'Yes. You can search by vehicle number to review policy status, expiry date, insurer information, and renewal options.'
      },
      {
        question: 'How long does it take to issue a new policy?',
        answer:
          'Most digital policies are issued within minutes after payment and delivered by email and WhatsApp.'
      },
      {
        question: 'What documents do I need for a claim?',
        answer:
          'Common claim documents include your driving licence, RC, policy copy, and an FIR for theft or major accidents.'
      },
      {
        question: 'Is Aditya Motor Insurance IRDAI licensed?',
        answer:
          'The site presents Aditya Motor Insurance Services as an IRDAI-licensed insurance intermediary working with multiple approved insurers.'
      }
    ])
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Interactive Mini Calculator States
  const [calcVehicleType, setCalcVehicleType] = useState<'car' | '2wheeler' | 'commercial'>('car');
  const [calcCity, setCalcCity] = useState<'metro' | 'non-metro' | 'rural'>('metro');
  const [calcAge, setCalcAge] = useState<'0-1' | '1-3' | '3-5' | '5+'>('0-1');
  const [calcCoverage, setCalcCoverage] = useState<'comprehensive' | 'thirdParty' | 'ownDamage'>('comprehensive');
  const [estimatedMinPremium, setEstimatedMinPremium] = useState<number | null>(null);
  const [estimatedMaxPremium, setEstimatedMaxPremium] = useState<number | null>(null);
  const [calcCalculated, setCalcCalculated] = useState(false);

  const handleCalculateTeaser = (e: React.FormEvent) => {
    e.preventDefault();
    let basePrice = 0;
    
    if (calcVehicleType === 'car') {
      basePrice = 7500;
    } else if (calcVehicleType === '2wheeler') {
      basePrice = 1800;
    } else {
      basePrice = 16500;
    }

    // Age multiplier
    let ageMultiplier = 1.0;
    if (calcAge === '0-1') ageMultiplier = 1.0;
    else if (calcAge === '1-3') ageMultiplier = 0.82;
    else if (calcAge === '3-5') ageMultiplier = 0.65;
    else ageMultiplier = 0.48;

    // Coverage multiplier
    let coverageMultiplier = 1.0;
    if (calcCoverage === 'comprehensive') coverageMultiplier = 1.0;
    else if (calcCoverage === 'thirdParty') coverageMultiplier = 0.42;
    else coverageMultiplier = 0.78;

    // City multiplier
    let cityMultiplier = 1.0;
    if (calcCity === 'metro') cityMultiplier = 1.15;
    else if (calcCity === 'non-metro') cityMultiplier = 0.95;
    else cityMultiplier = 0.8;

    const result = basePrice * ageMultiplier * coverageMultiplier * cityMultiplier;
    
    const minVal = Math.max(700, Math.floor(result * 0.9));
    const maxVal = Math.max(900, Math.floor(result * 1.1));

    setEstimatedMinPremium(minVal);
    setEstimatedMaxPremium(maxVal);
    setCalcCalculated(true);
  };

  // Sample plates based on active selected tab
  const getSuggestionsForTab = () => {
    switch (selectedTab) {
      case 'car':
        return [
          { plate: 'MH-12-GP-1234', desc: 'Tata Nexon (Pune)' },
          { plate: 'DL-03-CY-5678', desc: 'Hyundai Creta (Delhi)' },
          { plate: 'MH-02-EE-8888', desc: 'XUV700 (Mumbai)' }
        ];
      case '2wheeler':
        return [
          { plate: 'KA-03-MM-9999', desc: 'Activa 6G (Bengaluru)' },
          { plate: 'HR-26-BR-0011', desc: 'Classic 350 (Gurugram)' }
        ];
      case 'commercial':
        return [
          { plate: 'WB-02-TT-4040', desc: 'Yodha Pickup (Kolkata)' }
        ];
      default:
        return [];
    }
  };

  const handleSuggestionClick = (plate: string) => {
    setPlateNumber(plate);
    setErrorText('');
  };

  const productTypes = [
    {
      title: 'Car / 4-Wheeler',
      desc: 'Bumper-to-bumper Zero Depreciation protection for private passenger cars.',
      tag: 'Comprehensive Shield',
      path: '/quote?type=car',
      color: 'border-blue-100 hover:border-blue-400',
      actionText: 'Get Car Quote 🚗'
    },
    {
      title: 'Bike / Scooter',
      desc: 'Super-affordable comprehensive packages customized for Indian commuter bikes.',
      tag: 'Bumper Protection',
      path: '/quote?type=2wheeler',
      color: 'border-indigo-100 hover:border-indigo-400',
      actionText: 'Get Bike Quote 🏍️'
    },
    {
      title: 'Commercial Carrier',
      desc: 'Comprehensive payload and chassis insurance for transporters and goods vehicles.',
      tag: 'Transit Liability',
      path: '/quote?type=commercial',
      color: 'border-slate-100 hover:border-slate-400',
      actionText: 'Get Carrier Quote 🚛'
    }
  ];

  const testimonials = [
    {
      quote: "My Nexon bumper got dented last Tuesday at Bandra Curve. Filed claim with Aditya, cashless approval came within 40 minutes! Fully recommended.",
      author: "Vikram Malhotra",
      location: "Mumbai, Maharashtra",
      rating: 5
    },
    {
      quote: "Didn't have my RC during renewal. Just punched DL-03-CY-5678, app fetched VAHAN details instantly. Policy paid and active in 2 minutes!",
      author: "Sneha Gupte",
      location: "New Delhi, NCR",
      rating: 5
    }
  ];

  const handleFormLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    const cleanPlate = plateNumber.toUpperCase().trim().replace(/ /g, '-');
    if (!cleanPlate) {
      setErrorText('Please enter your license plate code.');
      return;
    }

    const matched = MOCK_VAHAN_DB[cleanPlate];
    if (matched) {
      // Validate Tab category alignment
      if (selectedTab !== matched.vehicleType) {
        // Automatically align state tab to correct matching VAHAN register, then move
        setSelectedTab(matched.vehicleType);
      }

      const initialQuote = {
        vehicleType: matched.vehicleType,
        plateNumber: matched.plateNumber,
        makeModel: `${matched.make} ${matched.model}`,
        manufacturingYear: matched.manufacturingYear,
        rtoLocation: matched.rtoLocation,
        ownerName: matched.ownerName,
        ownerEmail: `${matched.ownerName.toLowerCase().replace(/ /g, '.')}@example.com`,
        ownerPhone: '9876543210',
        prevPolicyExpired: false,
        coverages: {
          thirdParty: true,
          comprehensive: true,
          zeroDepreciation: true,
          engineProtection: false,
          roadsideAssistance: true,
          consumablesCover: false,
          personalAccidentCover: true
        }
      };

      import('../utils/constants').then(({ calculatePremiumForPlan }) => {
        const generated = calculatePremiumForPlan(
          matched.vehicleType,
          matched.manufacturingYear,
          matched.vehicleType === '2wheeler' ? 70000 : 850000,
          initialQuote.coverages
        );
        setQuoteDetails(initialQuote, generated);
        navigate(`/quote?type=${matched.vehicleType}`);
      });
    } else {
      setErrorText(`Registration code "${cleanPlate}" not found. Try choosing a Popular Suggestion below.`);
    }
  };

  return (
    <div className="space-y-16 pb-16 overflow-hidden">
      <SeoHelper
        title="Motor Insurance Compare, Renew and Claim Online"
        description="Compare car, bike, EV, and commercial vehicle insurance plans online. Renew in minutes, check policy details, and access cashless garages across India."
        keywords="motor insurance India, car insurance comparison, bike insurance renewal, commercial vehicle insurance, cashless garage network"
        canonicalPath="/"
        schema={homeSchema}
      />
      
      {/* 1. HIGH FIDELITY HERO SECTION */}
      <section className="relative min-h-[95vh] bg-white flex items-center justify-center pt-[90px] md:pt-[110px] pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-slate-50">
        
        {/* Dynamic Abstract Grid Dots, Blur Circles & Floating Blobs Background */}
        <div className="absolute inset-0 bg-[radial-gradient(#2563EB_0.6px,transparent_0.6px)] [background-size:16px_16px] opacity-[0.03] pointer-events-none" />
        
        {/* Blurred Decorative Gradients */}
        <div className="absolute -top-32 right-[-10%] w-[500px] h-[500px] bg-blue-300 rounded-full blur-3xl opacity-20 pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-10%] left-[-10%] w-[420px] h-[420px] bg-indigo-200 rounded-full blur-3xl opacity-15 pointer-events-none animate-pulse" style={{ animationDuration: '12s' }} />
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-20">
          
          {/* LEFT CONTENT COL (60%) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
            
            {/* Breadcrumb + Small Trust badge */}
            <motion.div 
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap items-center gap-2 text-xs font-semibold leading-none"
            >
              <span className="text-gray-400">Home</span>
              <span className="text-gray-300 font-mono">&gt;</span>
              <span className="text-[#1A3C8F]">Motor Insurance</span>
              <span className="h-4 w-px bg-slate-200 mx-2 hidden sm:inline" />
              <span className="inline-flex items-center gap-1 bg-[#F8FAFF] border border-blue-100/50 text-[#1A3C8F] px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                <Star className="w-3 h-3 text-[#F59E0B] fill-current" /> Trusted by 50,000+ Indians
              </span>
            </motion.div>

            {/* Core Display Typography */}
            <div className="space-y-3">
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-5.5xl font-black font-poppins text-[#0A1F5C] leading-tight tracking-tight capitalize"
              >
                India's Smartest Motor <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1A3C8F] to-[#2563EB] relative select-none animate-pulse">
                  Insurance Platform
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-slate-500 font-semibold text-xs sm:text-sm max-w-xl leading-relaxed"
              >
                Compare 20+ insurance plans, renew in 2 minutes, claim in 24 hours. 100% digital. Zero paperwork. Real protection. Supported by government RTO integrations.
              </motion.p>
            </div>

            {/* HERO SEARCH BAR CARD */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-[0_20px_45px_rgba(26,60,143,0.08)] border border-slate-100/70"
            >
              {/* Tab Switcher */}
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4 text-xs font-bold font-poppins tracking-wide">
                <button
                  onClick={() => {
                    setSelectedTab('car');
                    setPlateNumber('');
                    setErrorText('');
                  }}
                  className={`flex items-center gap-1.5 pb-2.5 px-2 relative transition-all focus:outline-none cursor-pointer ${
                    selectedTab === 'car' ? 'text-[#1A3C8F]' : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <Car className="w-4 h-4" /> Car Insurance
                  {selectedTab === 'car' && (
                    <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.75 bg-[#1A3C8F] rounded-full" />
                  )}
                </button>

                <button
                  onClick={() => {
                    setSelectedTab('2wheeler');
                    setPlateNumber('');
                    setErrorText('');
                  }}
                  className={`flex items-center gap-1.5 pb-2.5 px-2 relative transition-all focus:outline-none cursor-pointer ${
                    selectedTab === '2wheeler' ? 'text-[#1A3C8F]' : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <Bike className="w-4 h-4" /> Two Wheeler
                  {selectedTab === '2wheeler' && (
                    <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.75 bg-[#1A3C8F] rounded-full" />
                  )}
                </button>

                <button
                  onClick={() => {
                    setSelectedTab('commercial');
                    setPlateNumber('');
                    setErrorText('');
                  }}
                  className={`flex items-center gap-1.5 pb-2.5 px-2 relative transition-all focus:outline-none cursor-pointer ${
                    selectedTab === 'commercial' ? 'text-[#1A3C8F]' : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <Truck className="w-4 h-4" /> Commercial
                  {selectedTab === 'commercial' && (
                    <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.75 bg-[#1A3C8F] rounded-full" />
                  )}
                </button>
              </div>

              {/* Form Input Plate Number search */}
              <form onSubmit={handleFormLaunch} className="space-y-4">
                {errorText && (
                  <div className="bg-red-50 text-[#DC2626] border border-red-100/50 rounded-xl p-3 text-xs font-bold text-left flex items-center gap-2">
                    <span>⚠️</span> {errorText}
                  </div>
                )}

                <div className="relative flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 pointer-events-none">
                      {selectedTab === 'car' && <Car className="w-4 h-4 text-[#2563EB]" />}
                      {selectedTab === '2wheeler' && <Bike className="w-4 h-4 text-[#2563EB]" />}
                      {selectedTab === 'commercial' && <Truck className="w-4 h-4 text-[#2563EB]" />}
                    </span>
                    <input
                      type="text"
                      className="w-full bg-[#F8FAFF] text-sm font-extrabold uppercase tracking-widest pl-11 pr-4 py-3 border-2 border-slate-200 focus:outline-none focus:border-[#1A3C8F] rounded-2xl font-mono text-[#0A1F5C] placeholder:normal-case placeholder:tracking-normal placeholder:font-sans placeholder:font-semibold"
                      placeholder={
                        selectedTab === 'car' 
                          ? 'Enter Car Plate (e.g., MH12GP1234)' 
                          : selectedTab === '2wheeler' 
                            ? 'Enter Bike Plate (e.g., KA03MM9999)' 
                            : 'Enter Transporter Plate (e.g., WB02TT4040)'
                      }
                      value={plateNumber}
                      onChange={e => setPlateNumber(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="py-3 px-6 text-white font-bold font-poppins text-xs rounded-2xl premium-gradient hover:premium-gradient-hover shadow-lg hover:shadow-blue-300/50 transition-all flex items-center justify-center gap-1.5 cursor-pointer select-none"
                  >
                    Compare Plans <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <div className="h-px bg-slate-100 flex-1" />
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">OR</span>
                  <div className="h-px bg-slate-100 flex-1" />
                </div>

                <div className="text-center">
                  <Link
                    to="/quote"
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1A3C8F] hover:text-[#2563EB] transition-colors"
                  >
                    <span>New Vehicle? Get fresh customized quote</span>
                    <ArrowRight className="w-3 h-3 text-[#2563EB]" />
                  </Link>
                </div>

              </form>

              {/* Quick links & Tab specific Plate suggestions */}
              <div className="border-t border-slate-50 pt-3 text-left">
                <p className="text-[10px] text-gray-400 font-extrabold mb-2 uppercase tracking-wide">💡 Tap Quick-suggest (Matched register plates):</p>
                <div className="flex flex-wrap gap-1.5">
                  {getSuggestionsForTab().map((plateObj) => (
                    <button
                      key={plateObj.plate}
                      onClick={() => handleSuggestionClick(plateObj.plate)}
                      className={`text-[10px] font-bold font-mono py-1 px-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        plateNumber === plateObj.plate 
                          ? 'bg-blue-50 text-[#1A3C8F] border-blue-200 shadow-sm'
                          : 'bg-white hover:bg-slate-50 text-slate-500 border-slate-200'
                      }`}
                    >
                      {plateObj.plate}
                    </button>
                  ))}
                </div>
              </div>

            </motion.div>

            {/* COUNT UP STATS ROW INSIDE HERO (2x2 Mobile / 4 column Desktop) */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 md:max-w-2xl select-none"
            >
              <div className="bg-[#F8FAFF] p-3.5 border border-blue-50/50 rounded-2xl flex flex-col justify-center space-y-0.5">
                <span className="text-[#1A3C8F] font-poppins font-black text-lg md:text-xl block leading-none">
                  <CountUp end={50000} suffix="+" />
                </span>
                <span className="text-[10px] text-amber-900 font-black tracking-wide uppercase leading-tight">Policies Issued</span>
                <span className="text-[9px] text-gray-400 font-medium">Auto-locked VAHAN</span>
              </div>

              <div className="bg-[#F8FAFF] p-3.5 border border-blue-50/50 rounded-2xl flex flex-col justify-center space-y-0.5">
                <span className="text-[#1A3C8F] font-poppins font-black text-lg md:text-xl block leading-none">
                  <CountUp end={2} suffix=" Min" />
                </span>
                <span className="text-[10px] text-indigo-900 font-black tracking-wide uppercase leading-tight">Fast Renewal</span>
                <span className="text-[9px] text-gray-400 font-medium">Digital Verification</span>
              </div>

              <div className="bg-[#F8FAFF] p-3.5 border border-blue-50/50 rounded-2xl flex flex-col justify-center space-y-0.5">
                <span className="text-[#1A3C8F] font-poppins font-black text-lg md:text-xl block leading-none">
                  <CountUp end={98} suffix="%" />
                </span>
                <span className="text-[10px] text-emerald-950 font-black tracking-wide uppercase leading-tight">Claims Paid</span>
                <span className="text-[9px] text-gray-400 font-medium">Fastest in Industry</span>
              </div>

              <div className="bg-[#F8FAFF] p-3.5 border border-blue-50/50 rounded-2xl flex flex-col justify-center space-y-0.5">
                <span className="text-[#1A3C8F] font-poppins font-black text-lg md:text-xl block leading-none">
                  <CountUpFloat end={4.8} suffix="★" decimals={1} />
                </span>
                <span className="text-[10px] text-purple-950 font-black tracking-wide uppercase leading-tight">Trust Rating</span>
                <span className="text-[9px] text-gray-400 font-medium">Google Reviews</span>
              </div>
            </motion.div>

          </div>

          {/* RIGHT COL: LARGE ANIMATED SVG ILLUSTRATION (40%) */}
          <div className="hidden lg:col-span-12 xl:col-span-5 lg:flex items-center justify-center relative">
            <div className="w-full max-w-[420px] aspect-square relative select-none">
              
              {/* Backglow Blur Bubble on Dashboard */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] bg-gradient-to-tr from-[#2563EB]/10 to-indigo-500/10 rounded-full blur-2xl animate-pulse" />

              {/* Framer-motion Illustration wrapper */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="w-full h-full relative"
              >
                <svg
                  viewBox="0 0 500 500"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full drop-shadow-xl"
                >
                  {/* INDIA MAP LIGHT SILHOUETTE (SUBTLE BACKGROUND) */}
                  <g opacity="0.14" stroke="#2563EB" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    {/* Abstract Poly representation of India coastline / borders */}
                    <path d="M 230 110 L 250 150 L 285 160 L 305 140 L 330 180 L 320 230 L 290 280 L 255 350 L 250 380 L 246 395 L 242 380 L 210 320 L 190 300 L 180 270 L 140 250 L 130 220 L 155 190 L 175 185 L 182 160 Z" />
                    {/* Interactive pan-india locations */}
                    <circle cx="210" cy="180" r="3" fill="#1A3C8F" className="animate-ping" style={{ animationDuration: '3s' }} />
                    <circle cx="150" cy="230" r="3" fill="#1A3C8F" />
                    <circle cx="250" cy="350" r="3" fill="#1A3C8F" />
                    <circle cx="280" cy="220" r="3" fill="#1A3C8F" />
                    <circle cx="310" cy="165" r="3" fill="#1A3C8F" />
                  </g>

                  {/* MODERN ROAD AXIS STRIP */}
                  <path d="M 60 380 Q 250 350 440 380" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
                  <path d="M 80 380 Q 250 350 420 380" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="8 6" strokeLinecap="round" opacity="0.4" />

                  {/* PROTECTION AURA SHIELD GLOW (UPPER EMBRACING ARC) */}
                  <motion.path
                    d="M 120 320 C 130 170, 370 170, 380 320"
                    stroke="url(#shield-gradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    animate={{ opacity: [0.6, 0.95, 0.6] }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  />
                  <path d="M 120 320 C 130 170, 370 170, 380 320" stroke="#60A5FA" strokeWidth="1" strokeLinecap="round" opacity="0.3" />

                  {/* SLEEK INSURED CAR (Floating/Breathing in state) */}
                  <motion.g
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                  >
                    {/* Car Body Shadow under */}
                    <ellipse cx="250" cy="340" rx="90" ry="12" fill="#1E3A8A" opacity="0.08" />

                    {/* Car Chassis (Sleek dark blue base structure) */}
                    <path d="M 140 320 Q 140 300 160 295 L 340 295 Q 360 300 360 320 C 365 328, 360 338, 340 340 L 160 340 C 140 338, 135 328, 140 320 Z" fill="#1A3C8F" />
                    
                    {/* Cabin Glass Ceiling */}
                    <path d="M 180 295 Q 210 260 250 260 Q 290 260 320 295 Z" fill="#60A5FA" opacity="0.5" />
                    <path d="M 195 295 Q 215 268 250 268 Q 285 268 305 295 Z" fill="#93C5FD" opacity="0.9" />

                    {/* Wheel Arches & Spokes */}
                    <circle cx="180" cy="336" r="16" fill="#0A1F5C" />
                    <circle cx="180" cy="336" r="8" fill="#FFFFFF" />
                    <circle cx="320" cy="336" r="16" fill="#0A1F5C" />
                    <circle cx="320" cy="336" r="8" fill="#FFFFFF" />

                    {/* Headlights Glow */}
                    <polygon points="350,314 410,295 410,335 350,326" fill="url(#light-beam)" opacity="0.25" />
                    <circle cx="351" cy="316" r="5" fill="#FBBF24" />
                    
                    {/* Red Rear Brake Light */}
                    <rect x="138" y="312" width="4" height="10" rx="2" fill="#EF4444" />
                  </motion.g>

                  {/* FLOATING FROSTED CARD 1: "Policy Active √" */}
                  <motion.g
                    initial={{ x: 0 }}
                    animate={{ y: [0, -4, 0], x: [0, 2, 0] }}
                    transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                  >
                    {/* Shadow & Background rect */}
                    <rect x="290" y="160" width="130" height="52" rx="12" fill="#FFFFFF" filter="url(#drop-shadow)" />
                    <rect x="290" y="160" width="130" height="52" rx="12" fill="#2563EB" fillOpacity="0.03" stroke="#DBEAFE" strokeWidth="1" />
                    
                    {/* Active Tick sphere */}
                    <circle cx="316" cy="186" r="10" fill="#10B981" />
                    <path d="M 312 186 L 315 189 L 321 183" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    
                    {/* Label strings */}
                    <text x="336" y="182" fill="#0A1F5C" fontSize="10" fontWeight="bold" fontFamily="Poppins">Policy Active</text>
                    <text x="336" y="194" fill="#64748B" fontSize="8" fontFamily="sans-serif">MH-12 Register</text>
                  </motion.g>

                  {/* FLOATING FROSTED CARD 2: "Cashless Appr ✓" */}
                  <motion.g
                    initial={{ x: 0 }}
                    animate={{ y: [0, 5, 0], x: [0, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                  >
                    {/* Shadow & Background rect */}
                    <rect x="62" y="240" width="130" height="52" rx="12" fill="#FFFFFF" filter="url(#drop-shadow)" />
                    <rect x="62" y="240" width="130" height="52" rx="12" fill="#2563EB" fillOpacity="0.03" stroke="#DBEAFE" strokeWidth="1" />
                    
                    {/* Active Circle shield */}
                    <circle cx="88" cy="266" r="10" fill="#2563EB" />
                    <path d="M 85 264 L 88 261 L 91 264 M 88 261 L 88 271" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                    
                    {/* Label strings */}
                    <text x="106" y="262" fill="#0A1F5C" fontSize="10" fontWeight="bold" fontFamily="Poppins">Claims Desk</text>
                    <text x="106" y="274" fill="#3B82F6" fontSize="8" fontWeight="bold" fontFamily="sans-serif">40 Min Cashless</text>
                  </motion.g>

                  {/* FLOATING GLOWING PARTICLES / EXTRA CHECKMARKS */}
                  <motion.g animate={{ y: [0, -10, 0], opacity: [0.6, 1, 0.6] }} transition={{ repeat: Infinity, duration: 3, ease: 'easeOut' }}>
                    <circle cx="160" cy="150" r="4" fill="#3B82F6" />
                  </motion.g>
                  <motion.g animate={{ y: [0, 8, 0], opacity: [0.3, 0.8, 0.3] }} transition={{ repeat: Infinity, duration: 4.2, ease: 'easeOut' }}>
                    <polygon points="380,110 384,118 392,118 386,122 388,130 380,125 372,130 374,122 368,118 376,118" fill="#FBBF24" />
                  </motion.g>

                  {/* SPECIFICATION DEFINITIONS */}
                  <defs>
                    <linearGradient id="shield-gradient" x1="120" y1="200" x2="380" y2="200" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2" />
                      <stop offset="50%" stopColor="#60A5FA" stopOpacity="1" />
                      <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.2" />
                    </linearGradient>

                    <linearGradient id="light-beam" x1="350" y1="318" x2="410" y2="318" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
                    </linearGradient>

                    <filter id="drop-shadow" x="0" y="0" width="500" height="500" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                      <feDropShadow dx="2" dy="10" stdDeviation="15" floodOpacity="0.08" floodColor="#1A3C8F" />
                    </filter>
                  </defs>
                </svg>
              </motion.div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 1: TRUST BAR / PARTNER LOGOS */}
      <section className="bg-[#F1F5F9] border-y border-slate-200 select-none overflow-hidden h-[80px] flex items-center relative">
        <div className="max-w-7xl mx-auto w-full px-4 flex flex-col md:flex-row items-center justify-between gap-4 z-10 relative">
          <div className="whitespace-nowrap flex items-center gap-2 text-xs font-bold text-slate-600">
            <ShieldCheck className="w-4 h-4 text-[#1A3C8F]" />
            <span>Partnered with India's leading insurers:</span>
          </div>
          
          <div className="relative flex overflow-hidden flex-1 select-none">
            {/* Soft shadows overlay left and right to build high-fidelity blending fade gradient */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#F1F5F9] to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#F1F5F9] to-transparent z-10 pointer-events-none" />
            
            <motion.div
              className="flex items-center gap-6 whitespace-nowrap pl-4"
              animate={{ x: [0, -1400] }}
              transition={{ ease: "linear", duration: 32, repeat: Infinity }}
            >
              {[
                'HDFC Ergo', 'Bajaj Allianz', 'ICICI Lombard', 'New India Assurance',
                'Tata AIG', 'Oriental Insurance', 'United India', 'Reliance General',
                'SBI General', 'Digit Insurance', 'Acko', 'Go Digit',
                'HDFC Ergo', 'Bajaj Allianz', 'ICICI Lombard', 'New India Assurance',
                'Tata AIG', 'Oriental Insurance', 'United India', 'Reliance General',
                'SBI General', 'Digit Insurance', 'Acko', 'Go Digit'
              ].map((ins, index) => (
                <div key={index} className="bg-white/95 border border-slate-200/60 rounded-xl px-4 py-2 shadow-sm text-slate-700 font-extrabold text-xs tracking-wide flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  {ins}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HOW IT WORKS */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="bg-blue-50 text-[#1A3C8F] text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full select-none">
              Simple Process
            </span>
            <h2 className="text-3xl font-black font-poppins text-[#0A1F5C] tracking-tight">
              Get Insured in 3 Easy Steps
            </h2>
            <p className="text-slate-400 text-sm font-semibold">
              No agent. No office. 100% online.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pt-6">
            
            {/* Connector Arrows (Desktop Only) */}
            <div className="hidden md:block absolute top-[28%] left-[28%] w-[12%] h-[2px] border-t-2 border-dashed border-slate-200 pointer-events-none" />
            <div className="hidden md:block absolute top-[28%] left-[62%] w-[12%] h-[2px] border-t-2 border-dashed border-slate-200 pointer-events-none" />

            {/* STEP 1 */}
            <div className="flex flex-col items-center text-center space-y-4 group">
              <div className="relative">
                {/* Number Badge */}
                <div className="absolute -top-3 -left-3 bg-blue-50 text-[#1A3C8F] font-black text-xs font-mono w-10 h-10 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm">
                  01
                </div>
                {/* Magnifier over Car icon */}
                <div className="w-24 h-24 bg-[#F8FAFF] group-hover:bg-blue-50 border border-slate-100 rounded-3xl flex items-center justify-center transition-colors shadow-sm relative">
                  <div className="relative">
                    <Car className="w-12 h-12 text-[#1A3C8F]" />
                    <Search className="w-6 h-6 text-blue-500 absolute -bottom-1 -right-1 bg-white p-1 rounded-full border border-slate-200" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-1.5 max-w-xs">
                <h4 className="font-extrabold text-base text-[#0A1F5C] font-poppins">Search Your Vehicle</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  Type your number plate (e.g. MH12AB1234) and we instantly fetch all your vehicle details from VAHAN — RTO, model, year, existing policy status.
                </p>
              </div>
            </div>

            {/* STEP 2 */}
            <div className="flex flex-col items-center text-center space-y-4 group">
              <div className="relative">
                <div className="absolute -top-3 -left-3 bg-blue-50 text-[#1A3C8F] font-black text-xs font-mono w-10 h-10 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm">
                  02
                </div>
                <div className="w-24 h-24 bg-[#F8FAFF] group-hover:bg-blue-50 border border-slate-100 rounded-3xl flex items-center justify-center transition-colors shadow-sm relative">
                  <Layers className="w-12 h-12 text-[#1A3C8F]" />
                </div>
              </div>
              
              <div className="space-y-1.5 max-w-xs">
                <h4 className="font-extrabold text-base text-[#0A1F5C] font-poppins">Compare & Choose Plan</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  See real-time quotes from 20+ insurers side by side. Filter by premium, coverage, cashless garages, IDV value, and zero depreciation add-ons.
                </p>
              </div>
            </div>

            {/* STEP 3 */}
            <div className="flex flex-col items-center text-center space-y-4 group">
              <div className="relative">
                <div className="absolute -top-3 -left-3 bg-blue-50 text-[#1A3C8F] font-black text-xs font-mono w-10 h-10 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm">
                  03
                </div>
                <div className="w-24 h-24 bg-[#F8FAFF] group-hover:bg-blue-50 border border-slate-100 rounded-3xl flex items-center justify-center transition-colors shadow-sm relative">
                  <ShieldCheck className="w-12 h-12 text-emerald-500" />
                </div>
              </div>
              
              <div className="space-y-1.5 max-w-xs">
                <h4 className="font-extrabold text-base text-[#0A1F5C] font-poppins">Pay & Get Policy Instantly</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  Secure payment via UPI, Net Banking, Card, or EMI. Policy PDF sent to your email instantly. No physical documents needed.
                </p>
              </div>
            </div>

          </div>

          {/* CTA below */}
          <div className="text-center pt-6">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="py-3.5 px-8 text-white font-bold font-poppins text-xs rounded-2xl premium-gradient hover:premium-gradient-hover shadow-lg shadow-blue-300/50 hover:shadow-blue-300/80 transition-all inline-flex items-center gap-2 cursor-pointer select-none"
            >
              Start Now — It's Free <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 3: INSURANCE TYPES GRID */}
      <section className="bg-[#F8FAFF] py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="bg-blue-50 text-[#1A3C8F] text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full select-none">
              Our Products
            </span>
            <h2 className="text-3xl font-black font-poppins text-[#0A1F5C] tracking-tight">
              Insurance for Every Vehicle
            </h2>
            <p className="text-slate-400 text-sm font-semibold">
              Comprehensive. Third-Party. Own Damage. You choose.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1 — Car Insurance */}
            <div className="group relative bg-white rounded-3xl p-6 border border-slate-100 flex flex-col justify-between transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_22px_45px_rgba(37,99,235,0.12)] select-none">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div>
                {/* SVG Illustration */}
                <div className="relative mb-4 h-24 flex items-center justify-center bg-slate-50/50 rounded-2xl overflow-hidden">
                  <svg className="w-24 h-16 mx-auto" viewBox="0 0 120 60" fill="none">
                    <defs>
                      <linearGradient id="carGrad" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="100%" stopColor="#4F46E5" />
                      </linearGradient>
                    </defs>
                    <ellipse cx="30" cy="48" rx="10" ry="3" fill="#000" opacity="0.1" />
                    <ellipse cx="90" cy="48" rx="10" ry="3" fill="#000" opacity="0.1" />
                    <path d="M 10 36 C 10 28, 25 24, 40 24 L 80 24 C 95 24, 110 28, 110 36 C 112 40, 110 46, 100 46 L 20 46 C 10 46, 8 40, 10 36 Z" fill="url(#carGrad)" />
                    <path d="M 32 24 L 45 12 L 75 12 L 85 24 Z" fill="#93C5FD" opacity="0.7" />
                    <circle cx="30" cy="44" r="10" fill="#1E293B" />
                    <circle cx="30" cy="44" r="4" fill="#94A3B8" />
                    <circle cx="90" cy="44" r="10" fill="#1E293B" />
                    <circle cx="90" cy="44" r="4" fill="#94A3B8" />
                    <circle cx="106" cy="34" r="3" fill="#EF4444" />
                  </svg>
                </div>

                <h3 className="text-lg font-black font-poppins text-[#0A1F5C] mb-2">Car Insurance</h3>
                <p className="text-[11px] text-slate-500 font-bold mb-4 flex flex-wrap gap-1 items-center">
                  <span className="text-emerald-500 font-bold">✓</span> Cashless at 5000+ garages <span className="text-slate-200">|</span> 
                  <span className="text-emerald-500 font-bold">✓</span> Zero Depreciation <span className="text-slate-200">|</span> 
                  <span className="text-emerald-500 font-bold">✓</span> 24/7 Roadside
                </p>
              </div>

              <div className="border-t border-slate-50 pt-4 flex items-center justify-between mt-auto">
                <span className="text-xs font-black text-slate-700 tracking-wide">Starting ₹2,094/year</span>
                <Link
                  to="/quote?type=car"
                  className="py-2 px-4 bg-[#1A3C8F] hover:bg-[#2563EB] text-white font-black text-[11px] rounded-xl transition-colors select-none"
                >
                  Get Quote
                </Link>
              </div>
            </div>

            {/* Card 2 — Two Wheeler Insurance */}
            <div className="group relative bg-white rounded-3xl p-6 border border-slate-100 flex flex-col justify-between transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_22px_45px_rgba(37,99,235,0.12)] select-none">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div>
                {/* SVG Illustration */}
                <div className="relative mb-4 h-24 flex items-center justify-center bg-slate-50/50 rounded-2xl overflow-hidden">
                  <svg className="w-24 h-16 mx-auto" viewBox="0 0 120 60" fill="none">
                    <defs>
                      <linearGradient id="bikeGrad" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#4F46E5" />
                        <stop offset="100%" stopColor="#7C3AED" />
                      </linearGradient>
                    </defs>
                    <path d="M 10 48 L 110 48" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="30" cy="40" r="12" fill="#1E293B" stroke="url(#bikeGrad)" strokeWidth="2" />
                    <circle cx="30" cy="40" r="4" fill="#64748B" />
                    <circle cx="90" cy="40" r="12" fill="#1E293B" stroke="url(#bikeGrad)" strokeWidth="2" />
                    <circle cx="90" cy="40" r="4" fill="#64748B" />
                    <path d="M 30 40 L 52 24 L 78 24 L 90 40 M 52 24 L 62 10 M 78 24 L 62 34 L 30 40" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M 45 24 Q 60 18 78 24 L 72 32 Z" fill="url(#bikeGrad)" />
                    <path d="M 52 10 L 46 8" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                <h3 className="text-lg font-black font-poppins text-[#0A1F5C] mb-2">Two Wheeler Insurance</h3>
                <p className="text-[11px] text-slate-500 font-bold mb-4 flex flex-wrap gap-1 items-center">
                  <span className="text-emerald-500 font-bold">✓</span> Covers theft & damage <span className="text-slate-200">|</span> 
                  <span className="text-emerald-500 font-bold">✓</span> Personal accident cover <span className="text-slate-200">|</span> 
                  <span className="text-emerald-500 font-bold">✓</span> Instant renewal
                </p>
              </div>

              <div className="border-t border-slate-50 pt-4 flex items-center justify-between mt-auto">
                <span className="text-xs font-black text-slate-700 tracking-wide">Starting ₹714/year</span>
                <Link
                  to="/quote?type=2wheeler"
                  className="py-2 px-4 bg-[#1A3C8F] hover:bg-[#2563EB] text-white font-black text-[11px] rounded-xl transition-colors select-none"
                >
                  Get Quote
                </Link>
              </div>
            </div>

            {/* Card 3 — Commercial Vehicle */}
            <div className="group relative bg-white rounded-3xl p-6 border border-slate-100 flex flex-col justify-between transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_22px_45px_rgba(37,99,235,0.12)] select-none">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div>
                {/* SVG Illustration */}
                <div className="relative mb-4 h-24 flex items-center justify-center bg-slate-50/50 rounded-2xl overflow-hidden">
                  <svg className="w-24 h-16 mx-auto" viewBox="0 0 120 60" fill="none">
                    <defs>
                      <linearGradient id="truckGrad" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#0EA5E9" />
                        <stop offset="100%" stopColor="#2563EB" />
                      </linearGradient>
                    </defs>
                    <ellipse cx="60" cy="48" rx="50" ry="3" fill="#000" opacity="0.1" />
                    <rect x="15" y="14" width="60" height="28" rx="3" fill="url(#truckGrad)" />
                    <path d="M 75 22 L 95 22 L 105 32 L 105 42 L 75 42 Z" fill="#0F172A" />
                    <rect x="80" y="26" width="12" height="8" rx="1" fill="#93C5FD" />
                    <circle cx="30" cy="44" r="8" fill="#1E293B" />
                    <circle cx="30" cy="44" r="3" fill="#E2E8F0" />
                    <circle cx="48" cy="44" r="8" fill="#1E293B" />
                    <circle cx="48" cy="44" r="3" fill="#E2E8F0" />
                    <circle cx="90" cy="44" r="8" fill="#1E293B" />
                    <circle cx="90" cy="44" r="3" fill="#E2E8F0" />
                    <rect x="73" y="32" width="4" height="6" fill="#94A3B8" />
                  </svg>
                </div>

                <h3 className="text-lg font-black font-poppins text-[#0A1F5C] mb-2">Commercial Vehicle</h3>
                <p className="text-[11px] text-slate-500 font-bold mb-4 flex flex-wrap gap-1 items-center">
                  <span className="text-emerald-500 font-bold">✓</span> Goods & passengers <span className="text-slate-200">|</span> 
                  <span className="text-emerald-500 font-bold">✓</span> Driver cover <span className="text-slate-200">|</span> 
                  <span className="text-emerald-500 font-bold">✓</span> Nationwide
                </p>
              </div>

              <div className="border-t border-slate-50 pt-4 flex items-center justify-between mt-auto">
                <span className="text-xs font-black text-[#1A3C8F] bg-blue-50 px-2 py-1 rounded-lg">Get Custom Quote</span>
                <Link
                  to="/quote?type=commercial"
                  className="py-2 px-4 bg-[#1A3C8F] hover:bg-[#2563EB] text-white font-black text-[11px] rounded-xl transition-colors select-none"
                >
                  Get Quote
                </Link>
              </div>
            </div>

            {/* Card 4 — Taxi/Cab Insurance */}
            <div className="group relative bg-white rounded-3xl p-6 border border-slate-100 flex flex-col justify-between transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_22px_45px_rgba(37,99,235,0.12)] select-none">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div>
                {/* SVG Illustration */}
                <div className="relative mb-4 h-24 flex items-center justify-center bg-slate-50/50 rounded-2xl overflow-hidden">
                  <svg className="w-24 h-16 mx-auto" viewBox="0 0 120 60" fill="none">
                    <ellipse cx="30" cy="46" rx="9" ry="2.5" fill="#000" opacity="0.15" />
                    <ellipse cx="90" cy="46" rx="9" ry="2.5" fill="#000" opacity="0.15" />
                    <path d="M 12 34 C 12 28, 25 24, 40 24 L 80 24 C 95 24, 108 28, 108 34 C 110 38, 108 44, 98 44 L 22 44 C 12 44, 10 38, 12 34 Z" fill="#F59E0B" />
                    <path d="M 35 24 L 46 14 L 74 14 L 85 24 Z" fill="#1E293B" />
                    <path d="M 38 23 L 47 16 L 58 16 L 58 23 Z" fill="#E2E8F0" opacity="0.8" />
                    <path d="M 62 23 L 62 16 L 73 16 L 82 23 Z" fill="#E2E8F0" opacity="0.8" />
                    <rect x="35" y="30" width="8" height="4" fill="#1E293B" />
                    <rect x="43" y="30" width="8" height="4" fill="#FFFFFF" />
                    <rect x="51" y="30" width="8" height="4" fill="#1E293B" />
                    <rect x="59" y="30" width="8" height="4" fill="#FFFFFF" />
                    <rect x="67" y="30" width="8" height="4" fill="#1E293B" />
                    <rect x="75" y="30" width="8" height="4" fill="#FFFFFF" />
                    <polygon points="52,14 68,14 65,9 55,9" fill="#EF4444" />
                    <rect x="55" y="10" width="10" height="3" fill="#FFFFFF" />
                    <circle cx="30" cy="42" r="8" fill="#1E293B" stroke="#FBBF24" strokeWidth="1" />
                    <circle cx="30" cy="42" r="3" fill="#FFFFFF" />
                    <circle cx="90" cy="42" r="8" fill="#1E293B" />
                    <circle cx="90" cy="42" r="3" fill="#FFFFFF" />
                  </svg>
                </div>

                <h3 className="text-lg font-black font-poppins text-[#0A1F5C] mb-2">Taxi & Cab Insurance</h3>
                <p className="text-[11px] text-slate-500 font-bold mb-4 flex flex-wrap gap-1 items-center">
                  <span className="text-emerald-500 font-bold">✓</span> Ola/Uber aggregator cover <span className="text-slate-200">|</span> 
                  <span className="text-emerald-500 font-bold">✓</span> Passenger liability
                </p>
              </div>

              <div className="border-t border-slate-50 pt-4 flex items-center justify-between mt-auto">
                <span className="text-xs font-black text-slate-700 tracking-wide">Starting ₹4,200/year</span>
                <Link
                  to="/quote?type=car"
                  className="py-2 px-4 bg-[#1A3C8F] hover:bg-[#2563EB] text-white font-black text-[11px] rounded-xl transition-colors select-none"
                >
                  Get Quote
                </Link>
              </div>
            </div>

            {/* Card 5 — Electric Vehicle */}
            <div className="group relative bg-white rounded-3xl p-6 border border-slate-100 flex flex-col justify-between transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_22px_45px_rgba(37,99,235,0.12)] select-none">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              {/* Green New Badge */}
              <span className="absolute top-4 right-4 bg-emerald-100 text-[#047857] text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-md border border-emerald-200 shadow-sm">
                NEW
              </span>

              <div>
                {/* SVG Illustration */}
                <div className="relative mb-4 h-24 flex items-center justify-center bg-slate-50/50 rounded-2xl overflow-hidden">
                  <svg className="w-24 h-16 mx-auto" viewBox="0 0 120 60" fill="none">
                    <defs>
                      <linearGradient id="evGrad" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#10B981" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                    </defs>
                    <ellipse cx="60" cy="46" rx="40" ry="2" fill="#10B981" opacity="0.1" />
                    <path d="M 15 32 C 15 25, 28 22, 42 22 L 78 22 C 92 22, 105 25, 105 32 C 107 36, 105 42, 95 42 L 25 42 C 15 42, 13 36, 15 32 Z" fill="url(#evGrad)" />
                    <path d="M 35 22 L 48 10 L 72 10 L 85 22 Z" fill="#D1FAE5" opacity="0.8" />
                    <path d="M 56 6 L 64 6 L 58 12 L 64 12 L 54 20 L 58 13 L 52 13 Z" fill="#10B981" />
                    <circle cx="32" cy="40" r="9" fill="#1E293B" />
                    <circle cx="32" cy="40" r="4.5" fill="#34D399" />
                    <circle cx="88" cy="40" r="9" fill="#1E293B" />
                    <circle cx="88" cy="40" r="4.5" fill="#34D399" />
                    <path d="M 12 34 L 6 34 L 6 38" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="6" cy="38" r="2" fill="#10B981" />
                  </svg>
                </div>

                <h3 className="text-lg font-black font-poppins text-[#0A1F5C] mb-2">Electric Vehicle</h3>
                <p className="text-[11px] text-slate-500 font-bold mb-4 flex flex-wrap gap-1 items-center">
                  <span className="text-emerald-500 font-bold">✓</span> Battery protection <span className="text-slate-200">|</span> 
                  <span className="text-emerald-500 font-bold">✓</span> Charging station damage <span className="text-slate-200">|</span> 
                  <span className="text-emerald-500 font-bold">✓</span> EV specialist
                </p>
              </div>

              <div className="border-t border-slate-50 pt-4 flex items-center justify-between mt-auto">
                <span className="text-xs font-black text-slate-700 tracking-wide">Starting ₹3,100/year</span>
                <Link
                  to="/quote?type=car"
                  className="py-2 px-4 bg-[#1A3C8F] hover:bg-[#2563EB] text-white font-black text-[11px] rounded-xl transition-colors select-none"
                >
                  Get Quote
                </Link>
              </div>
            </div>

            {/* Card 6 — Renew Policy */}
            <div className="group relative bg-[#FFFBEB] rounded-3xl p-6 border border-amber-100 flex flex-col justify-between transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_22px_45px_rgba(245,158,11,0.12)] select-none">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-500 to-orange-500 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div>
                {/* SVG Illustration */}
                <div className="relative mb-4 h-24 flex items-center justify-center bg-white/80 rounded-2xl overflow-hidden shadow-inner">
                  <svg className="w-24 h-16 mx-auto" viewBox="0 0 120 60" fill="none">
                    <g>
                      <path d="M 35 30 A 25 25 0 1 1 85 30 A 25 25 0 1 1 35 30" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="12 8" fill="none" />
                      <polygon points="85,26 91,33 79,33" fill="#F59E0B" />
                      <polygon points="35,34 29,27 41,27" fill="#F59E0B" />
                    </g>
                    <rect x="50" y="20" width="20" height="20" rx="3" fill="#FFFFFF" stroke="#0A1F5C" strokeWidth="2" />
                    <line x1="50" y1="26" x2="70" y2="26" stroke="#0A1F5C" strokeWidth="2" />
                    <path d="M 56 32 L 59 35 L 64 29" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                <h3 className="text-lg font-black font-poppins text-amber-950 mb-2">Renew Existing Policy</h3>
                <p className="text-[11px] text-amber-900/80 font-bold mb-4 flex flex-wrap gap-1 items-center">
                  <span className="text-amber-500 font-bold">✓</span> No inspection needed <span className="text-amber-200">|</span> 
                  <span className="text-amber-500 font-bold">✓</span> Renew in 2 minutes <span className="text-amber-200">|</span> 
                  <span className="text-amber-500 font-bold">✓</span> Continue NCB
                </p>
              </div>

              <div className="border-t border-amber-100/50 pt-4 flex items-center justify-between mt-auto">
                <span className="text-xs font-black text-amber-950 tracking-wide">Continue 50% NCB bonus!</span>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="py-2 px-4 bg-amber-500 hover:bg-amber-600 text-white font-black text-[11px] rounded-xl transition-colors select-none cursor-pointer"
                >
                  Renew Now
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE US */}
      <section className="bg-gradient-to-r from-[#0A1F5C] to-[#1A3C8F] py-20 px-4 text-white">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block border border-white/30 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full select-none">
              Our Advantages
            </span>
            <h2 className="text-3xl md:text-4xl font-black font-poppins tracking-tight leading-tight">
              Why 50,000+ Indians Trust Aditya Motor Insurance
            </h2>
            <div className="h-1 w-16 bg-blue-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Advantage 1 */}
            <div className="group bg-white rounded-3xl p-6 text-slate-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#1A3C8F]/20 select-none flex flex-col justify-between min-h-[220px]">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-4 transition-colors group-hover:bg-[#1A3C8F]">
                  <Lock className="w-6 h-6 text-[#1A3C8F] group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-extrabold text-lg text-[#0A1F5C] font-poppins mb-1.5">100% Secure & Licensed</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  IRDAI licensed broker environment. Your payments and personal details are encrypted with military-grade 256-bit SHA SSL keys.
                </p>
              </div>
              <div className="border-t border-slate-100 pt-3 mt-4">
                <span className="text-xs font-black text-[#1A3C8F] uppercase tracking-wide">
                  <CountUp end={100} suffix="%" /> Secure Gateway
                </span>
              </div>
            </div>

            {/* Advantage 2 */}
            <div className="group bg-white rounded-3xl p-6 text-slate-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#1A3C8F]/20 select-none flex flex-col justify-between min-h-[220px]">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-4 transition-colors group-hover:bg-[#1A3C8F]">
                  <Clock className="w-6 h-6 text-[#1A3C8F] group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-extrabold text-lg text-[#0A1F5C] font-poppins mb-1.5">Instant Policy Issuance</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  Forget long physical queues. Your digital Policy PDF and official payment receipts are generated and sent to email in under 2 minutes.
                </p>
              </div>
              <div className="border-t border-slate-100 pt-3 mt-4">
                <span className="text-xs font-black text-[#1A3C8F] uppercase tracking-wide">
                  Issued under <CountUp end={2} suffix=" Min" />
                </span>
              </div>
            </div>

            {/* Advantage 3 */}
            <div className="group bg-white rounded-3xl p-6 text-slate-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#1A3C8F]/20 select-none flex flex-col justify-between min-h-[220px]">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-4 transition-colors group-hover:bg-[#1A3C8F]">
                  <Coins className="w-6 h-6 text-[#1A3C8F] group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-extrabold text-lg text-[#0A1F5C] font-poppins mb-1.5">Cashless Claims Network</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  Access 5,000+ vetted co-branded mechanic garages across India. Drive in, trigger digital survey, get instant authorization.
                </p>
              </div>
              <div className="border-t border-slate-100 pt-3 mt-4">
                <span className="text-xs font-black text-[#1A3C8F] uppercase tracking-wide">
                  Across <CountUp end={5000} suffix="+" /> Garages
                </span>
              </div>
            </div>

            {/* Advantage 4 */}
            <div className="group bg-white rounded-3xl p-6 text-slate-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#1A3C8F]/20 select-none flex flex-col justify-between min-h-[220px]">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-4 transition-colors group-hover:bg-[#1A3C8F]">
                  <PhoneCall className="w-6 h-6 text-[#1A3C8F] group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-extrabold text-lg text-[#0A1F5C] font-poppins mb-1.5">24/7 Expert Support</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  Claim assist experts available on call whenever you need, paired with round-the-clock help desks on WhatsApp and instant chat.
                </p>
              </div>
              <div className="border-t border-slate-100 pt-3 mt-4">
                <span className="text-xs font-black text-[#1A3C8F] uppercase tracking-wide">
                  Guaranteed Live response
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 5: PREMIUM CALCULATOR TEASER */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-3xl mx-auto space-y-8 text-center">
          
          <div className="space-y-2">
            <span className="bg-[#F8FAFF] border border-blue-100 text-[#1A3C8F] text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full select-none">
              Premium Teaser
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-poppins text-[#0A1F5C] tracking-tight">
              Calculate Your Premium Instantly
            </h2>
            <p className="text-slate-500 text-xs font-semibold">
              No personal details needed. Get an estimate in seconds.
            </p>
          </div>

          {/* Interactive Calculator Box */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 md:p-8 shadow-[0_15px_40px_rgba(10,31,92,0.06)] text-left max-w-xl mx-auto space-y-6">
            
            <form onSubmit={handleCalculateTeaser} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Vehicle Type */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase font-black tracking-wider text-slate-400">Select Vehicle Type</label>
                  <div className="relative">
                    <select
                      value={calcVehicleType}
                      onChange={e => {
                        setCalcVehicleType(e.target.value as any);
                        setCalcCalculated(false);
                      }}
                      className="w-full bg-[#F8FAFF] border border-slate-200 focus:outline-none focus:border-[#1A3C8F] rounded-xl px-4 py-2.5 text-xs text-slate-800 font-extrabold appearance-none cursor-pointer"
                    >
                      <option value="car">Car (4-Wheeler)</option>
                      <option value="2wheeler">Two Wheeler / Bike</option>
                      <option value="commercial">Commercial Carrier</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* City */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase font-black tracking-wider text-slate-400">Select Operating City</label>
                  <div className="relative">
                    <select
                      value={calcCity}
                      onChange={e => {
                        setCalcCity(e.target.value as any);
                        setCalcCalculated(false);
                      }}
                      className="w-full bg-[#F8FAFF] border border-slate-200 focus:outline-none focus:border-[#1A3C8F] rounded-xl px-4 py-2.5 text-xs text-slate-800 font-extrabold appearance-none cursor-pointer"
                    >
                      <option value="metro">Metro (Delhi / Mumbai / Bangalore)</option>
                      <option value="non-metro">Non-Metro (Tier 2 Cities)</option>
                      <option value="rural">Rural / Other Districts</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Vehicle Age */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase font-black tracking-wider text-slate-400">Vehicle Age</label>
                  <div className="relative">
                    <select
                      value={calcAge}
                      onChange={e => {
                        setCalcAge(e.target.value as any);
                        setCalcCalculated(false);
                      }}
                      className="w-full bg-[#F8FAFF] border border-slate-200 focus:outline-none focus:border-[#1A3C8F] rounded-xl px-4 py-2.5 text-xs text-slate-800 font-extrabold appearance-none cursor-pointer"
                    >
                      <option value="0-1">Brand New (0-1 year)</option>
                      <option value="1-3">Medium (1-3 years old)</option>
                      <option value="3-5">Older (3-5 years old)</option>
                      <option value="5+">Vintage (5+ years old)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Coverage Type - Radios */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] uppercase font-black tracking-wider text-slate-400">Coverage Type Required</label>
                  <div className="flex bg-[#F8FAFF] border border-slate-200 rounded-xl p-1 gap-1 h-[38px] items-center">
                    <button
                      type="button"
                      onClick={() => {
                        setCalcCoverage('comprehensive');
                        setCalcCalculated(false);
                      }}
                      className={`flex-1 text-[10px] font-black uppercase text-center py-1 rounded-lg transition-all cursor-pointer ${
                        calcCoverage === 'comprehensive' ? 'bg-[#1A3C8F] text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      Comp
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCalcCoverage('thirdParty');
                        setCalcCalculated(false);
                      }}
                      className={`flex-1 text-[10px] font-black uppercase text-center py-1 rounded-lg transition-all cursor-pointer ${
                        calcCoverage === 'thirdParty' ? 'bg-[#1A3C8F] text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      3rd Party
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCalcCoverage('ownDamage');
                        setCalcCalculated(false);
                      }}
                      className={`flex-1 text-[10px] font-black uppercase text-center py-1 rounded-lg transition-all cursor-pointer ${
                        calcCoverage === 'ownDamage' ? 'bg-[#1A3C8F] text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      OD Only
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 text-white font-extrabold text-xs tracking-wider uppercase font-poppins rounded-xl premium-gradient hover:premium-gradient-hover shadow-md hover:shadow-blue-300/40 transition-all cursor-pointer select-none"
              >
                Calculate Now ⚡
              </button>

            </form>

            {/* Results display */}
            <AnimatePresence>
              {calcCalculated && estimatedMinPremium && estimatedMaxPremium && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: 15 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: 15 }}
                  className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 space-y-3.5 text-center overflow-hidden"
                >
                  <div className="space-y-0.5">
                    <p className="text-[10px] uppercase font-black text-emerald-800 tracking-widest">Estimated Annual Premium</p>
                    <p className="text-2xl font-black font-poppins text-emerald-950">
                      ₹{estimatedMinPremium.toLocaleString()} – ₹{estimatedMaxPremium.toLocaleString()}/year
                    </p>
                  </div>
                  <p className="text-[10px] text-emerald-900/75 font-semibold">
                    Calculated from 20+ Insurer Plans | IRDAI regulatory estimates. Best price guaranteed.
                  </p>
                  <div className="pt-2">
                    <Link
                      to={`/quote?type=${calcVehicleType}`}
                      className="inline-flex items-center gap-1.5 text-xs font-black text-[#1A3C8F] hover:text-[#2563EB] transition-colors"
                    >
                      See Detailed Detailed Quotes <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </section>

      {/* SECTION 6: PARTNER INSURER GRID */}
      <section className="bg-slate-50/50 py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-3xl font-black font-poppins text-[#0A1F5C] tracking-tight">
              Plans from India's Top Insurers
            </h2>
            <p className="text-slate-400 text-sm font-semibold">
              Compare. Choose. Save.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { name: 'HDFC Ergo', rate: '4.9' },
              { name: 'Bajaj Allianz', rate: '4.8' },
              { name: 'ICICI Lombard', rate: '4.8' },
              { name: 'New India Assurance', rate: '4.7' },
              { name: 'Tata AIG', rate: '4.9' },
              { name: 'Oriental Insurance', rate: '4.6' },
              { name: 'United India', rate: '4.6' },
              { name: 'Reliance General', rate: '4.5' },
              { name: 'SBI General', rate: '4.7' },
              { name: 'Digit Insurance', rate: '4.8' },
              { name: 'Acko General', rate: '4.8' },
              { name: 'Go Digit', rate: '4.9' }
            ].map((partner) => (
              <div
                key={partner.name}
                className="bg-white border border-slate-100 rounded-3xl p-5 space-y-3 shadow-s hover:shadow-md transition-shadow relative text-center flex flex-col justify-between"
              >
                {/* IRDAI Approved badge */}
                <span className="absolute top-3 right-3 text-[8px] bg-slate-100 text-slate-500 font-extrabold tracking-wider uppercase px-1.5 py-0.5 rounded-md">
                  IRDAI Approved
                </span>

                <div className="pt-4 pb-2">
                  <p className="font-extrabold font-poppins text-sm text-[#0A1F5C]">
                    {partner.name}
                  </p>
                  <div className="flex items-center justify-center gap-1 mt-1 text-[#F59E0B]">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="text-xs font-black text-slate-600">{partner.rate}</span>
                  </div>
                </div>

                <div className="border-t border-slate-50 pt-3">
                  <Link
                    to="/quote"
                    className="text-xs font-black text-[#1A3C8F] hover:text-[#2563EB] transition-colors inline-flex items-center gap-1"
                  >
                    View Plans <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 7: REAL-TIME STATS COUNTER */}
      <section className="bg-[#051026] text-white py-16 px-4 select-none relative overflow-hidden">
        {/* Abstract grids */}
        <div className="absolute inset-0 bg-[radial-gradient(#2563EB_0.6px,transparent_0.6px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-blue-900/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 relative z-10 text-center">
          
          <div className="space-y-1">
            <span className="block text-3xl md:text-4xl font-black font-poppins text-blue-400">
              <CountUp end={50000} duration={2} suffix="+" />
            </span>
            <span className="text-xs text-slate-300 font-bold uppercase tracking-wider block">Policies Issued</span>
            <span className="text-[10px] text-slate-400 block">Auto-fetched via VAHAN</span>
          </div>

          <div className="space-y-1">
            <span className="block text-3xl md:text-4xl font-black font-poppins text-blue-400">
              ₹<CountUp end={200} duration={2} suffix=" Cr+" />
            </span>
            <span className="text-xs text-slate-300 font-bold uppercase tracking-wider block">Claims Settled</span>
            <span className="text-[10px] text-slate-400 block">Fast 24-hr disbursements</span>
          </div>

          <div className="space-y-1">
            <span className="block text-3xl md:text-4xl font-black font-poppins text-blue-400">
              <CountUp end={5000} duration={2} suffix="+" />
            </span>
            <span className="text-xs text-slate-300 font-bold uppercase tracking-wider block">Garages Available</span>
            <span className="text-[10px] text-slate-400 block">Cashless repair networks</span>
          </div>

          <div className="space-y-1">
            <span className="block text-3xl md:text-4xl font-black font-poppins text-amber-400">
              <CountUpFloat end={4.8} duration={2} suffix="★" decimals={1} />
            </span>
            <span className="text-xs text-slate-300 font-bold uppercase tracking-wider block">Average Rating</span>
            <span className="text-[10px] text-slate-400 block">5,000+ customer reviews</span>
          </div>

        </div>
      </section>

      {/* === SECTION 1: TESTIMONIALS / REVIEWS === */}
      <section className="bg-[#F8FAFF] py-20 px-4 select-none relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <span className="bg-blue-50 text-[#1A3C8F] text-[10px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full select-none border border-blue-100/50">
              Customer Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-black font-poppins text-[#0A1F5C] tracking-tight">
              Real People. Real Stories.
            </h2>
            <p className="text-slate-500 text-sm font-semibold max-w-xl mx-auto leading-relaxed">
              Join thousands of satisfied customers across India. Here is what they say about their lightning-fast experience with us.
            </p>
          </div>

          {/* Sliding Carousel Wrapper */}
          <div className="relative bg-white rounded-3xl p-6 sm:p-10 shadow-[0_15px_40px_rgba(26,60,143,0.05)] border border-slate-100">
            
            {/* Nav Arrows */}
            <div className="absolute top-1/2 -left-4 sm:-left-6 -translate-y-1/2 z-20">
              <button
                onClick={() => setActiveTestimonial((prev) => (prev - 1 + 4) % 4)}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-white hover:bg-slate-50 rounded-2xl border border-slate-200 shadow-md flex items-center justify-center text-[#1A3C8F] cursor-pointer transition-all active:scale-95"
                aria-label="Previous story"
              >
                <span className="text-lg font-bold">←</span>
              </button>
            </div>

            <div className="absolute top-1/2 -right-4 sm:-right-6 -translate-y-1/2 z-20">
              <button
                onClick={() => setActiveTestimonial((prev) => (prev + 1) % 4)}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-white hover:bg-slate-50 rounded-2xl border border-slate-200 shadow-md flex items-center justify-center text-[#1A3C8F] cursor-pointer transition-all active:scale-95"
                aria-label="Next story"
              >
                <span className="text-lg font-bold">→</span>
              </button>
            </div>

            {/* Testimonial Active Slide */}
            <div className="overflow-hidden min-h-[220px] flex items-center justify-center text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-6"
                >
                  {/* Rating Stars */}
                  <div className="flex justify-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote Paragraph */}
                  <blockquote className="text-sm sm:text-base text-[#0A1F5C] font-semibold italic max-w-2xl mx-auto leading-relaxed">
                    "{
                      [
                        "Got my car insured in literally 3 minutes! The number plate search automatically filled all my vehicle details. Claim process was super smooth. Got cashless repair at Pune workshop.",
                        "My two-wheeler policy was expiring and I renewed it at midnight on my phone! OTP verification, payment via UPI, policy in email — done in 90 seconds. Amazing service by Aditya team.",
                        "Had an accident in Delhi. Called Aditya support at 11PM. They arranged towing and guided me for cashless claim. Got my car repaired in 4 days. Zero rupees from pocket. Highly recommend!",
                        "Commercial truck ka insurance lena bahut mushkil tha pehle. Aditya ne sab easy kar diya. Quote mila, compare kiya, le liya. Ekdum sahi hai bhai!"
                      ][activeTestimonial]
                    }"
                  </blockquote>

                  {/* Author Meta Row */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-slate-50">
                    {/* Circle initials graphic */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-extrabold text-xs tracking-wider shadow-sm ${
                      ['bg-blue-600', 'bg-indigo-600', 'bg-purple-600', 'bg-teal-600'][activeTestimonial]
                    }`}>
                      {['RS', 'PD', 'AK', 'SY'][activeTestimonial]}
                    </div>
                    
                    <div className="text-center sm:text-left">
                      <p className="font-extrabold font-poppins text-xs text-[#0A1F5C] leading-none">
                        {
                          [
                            "Rahul Sharma",
                            "Priya Desai",
                            "Amit Khanna",
                            "Suresh Yadav"
                          ][activeTestimonial]
                        }
                        <span className="text-slate-400 font-semibold font-sans">, {["Pune", "Mumbai", "Delhi", "Jaipur"][activeTestimonial]}</span>
                      </p>
                      
                      <p className="text-[10px] text-slate-500 font-black tracking-wide uppercase mt-1 flex flex-wrap items-center justify-center sm:justify-start gap-1.5 font-mono">
                        <span>{["Honda City", "Activa 6G", "Swift Dzire", "Tata Truck"][activeTestimonial]}</span>
                        <span className="text-slate-300">|</span>
                        <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100/50">
                          {["Policy Active ✓", "Renewed ✓", "Claim Settled ✓", "Policy Active ✓"][activeTestimonial]}
                        </span>
                      </p>
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dots navigation indicator */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeTestimonial === idx ? 'w-6 bg-[#1A3C8F]' : 'w-2 bg-slate-200 hover:bg-slate-300'
                  }`}
                  aria-label={`Jump to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

          {/* Trustpilot Review Bar */}
          <div className="text-center border-t border-slate-200/55 pt-8 max-w-md mx-auto space-y-3">
            <p className="text-xs text-slate-500 font-black leading-none uppercase tracking-widest flex items-center justify-center gap-1">
              <span className="text-[#F59E0B]">★</span> 4.8/5 | 5,200+ verified reviews on Google
            </p>
            <div>
              <Link
                to="/faq"
                className="inline-flex items-center gap-1 text-xs font-black text-[#1A3C8F] hover:text-[#2563EB] transition-colors group"
              >
                <span>Read All Reviews</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* === SECTION 2: CLAIM PROCESS EXPLAINER === */}
      <section className="bg-white py-20 px-4 select-none relative">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <span className="bg-blue-50 text-[#1A3C8F] text-[10px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full select-none border border-blue-100/50">
              Fast Track settlements
            </span>
            <h2 className="text-3xl md:text-4xl font-black font-poppins text-[#0A1F5C] tracking-tight">
              Claims Made Simple
            </h2>
            <p className="text-slate-400 text-sm font-semibold max-w-md mx-auto">
              24-hour settlement. Zero hassle. Maximum support.
            </p>
          </div>

          {/* Timeline Process Group */}
          <div className="relative pt-6 max-w-5xl mx-auto">
            
            {/* Horizontal Line Connector (Desktop Only) */}
            <div className="hidden lg:block absolute top-[28%] left-[10%] right-[10%] h-[2px] bg-slate-100 pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              
              {/* STEP 1 */}
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 group">
                <div className="relative">
                  <div className="w-14 h-14 bg-[#F8FAFF] group-hover:bg-[#1A3C8F] group-hover:text-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-[#1A3C8F] transition-colors relative z-20">
                    <PhoneCall className="w-6 h-6" />
                  </div>
                  {/* Step counter */}
                  <span className="absolute -top-2.5 -right-2.5 text-[9px] font-black bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded-md text-[#1A3C8F] font-mono shadow-sm">STEP 1</span>
                </div>
                
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm text-[#0A1F5C] font-poppins">Report Incident</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold max-w-xs">
                    Call our 24/7 helpline or register claim online/app instantly
                  </p>
                </div>
              </div>

              {/* STEP 2 */}
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 group">
                <div className="relative">
                  <div className="w-14 h-14 bg-[#F8FAFF] group-hover:bg-[#1A3C8F] group-hover:text-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-[#1A3C8F] transition-colors relative z-20">
                    <Camera className="w-6 h-6" />
                  </div>
                  <span className="absolute -top-2.5 -right-2.5 text-[9px] font-black bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded-md text-[#1A3C8F] font-mono shadow-sm">STEP 2</span>
                </div>
                
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm text-[#0A1F5C] font-poppins">Survey & Inspection</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold max-w-xs">
                    Our surveyor reaches within 4 hours or video survey in 30 mins
                  </p>
                </div>
              </div>

              {/* STEP 3 */}
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 group">
                <div className="relative">
                  <div className="w-14 h-14 bg-[#F8FAFF] group-hover:bg-[#1A3C8F] group-hover:text-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-[#1A3C8F] transition-colors relative z-20">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <span className="absolute -top-2.5 -right-2.5 text-[9px] font-black bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded-md text-[#1A3C8F] font-mono shadow-sm">STEP 3</span>
                </div>
                
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm text-[#0A1F5C] font-poppins font-poppins">Garage Repair</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold max-w-xs">
                    Drive to any of our 5000+ cashless garages OR get reimbursement
                  </p>
                </div>
              </div>

              {/* STEP 4 */}
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 group">
                <div className="relative">
                  <div className="w-14 h-14 bg-emerald-50 group-hover:bg-emerald-600 group-hover:text-white rounded-2xl border border-emerald-100 shadow-sm flex items-center justify-center text-emerald-600 transition-colors relative z-20">
                    <Check className="w-6 h-6 stroke-[3px]" />
                  </div>
                  <span className="absolute -top-2.5 -right-2.5 text-[9px] font-black bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-md text-emerald-700 font-mono shadow-sm">STEP 4</span>
                </div>
                
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm text-[#0A1F5C] font-poppins">Claim Settlement</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold max-w-xs">
                    Claim approved. Direct payment to garage. Zero from your pocket.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Action Row */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Link
              to="/dashboard"
              className="w-full text-center py-3 px-6 text-white font-black text-xs rounded-2xl premium-gradient hover:premium-gradient-hover shadow-lg hover:shadow-blue-300/40 transition-all cursor-pointer select-none"
            >
              File a Claim →
            </Link>
            
            <Link
              to="/dashboard"
              className="w-full text-center py-3 px-6 bg-[#F8FAFF] hover:bg-slate-50 text-[#1A3C8F] border-2 border-slate-200/80 hover:border-blue-200 font-black text-xs rounded-2xl transition-all cursor-pointer select-none"
            >
              Track Claim Status →
            </Link>
          </div>

        </div>
      </section>

      {/* === SECTION 3: FAQ SNIPPET (Home Page) === */}
      <section className="bg-[#F8FAFF] py-20 px-4 select-none relative">
        <div className="max-w-3xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black font-poppins text-[#0A1F5C] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-sm font-semibold">
              Quick answers to what matters most.
            </p>
          </div>

          {/* Collapsible Accordion Grid */}
          <div className="space-y-4">
            {[
              {
                q: "What is the difference between Comprehensive and Third Party insurance?",
                a: "Comprehensive covers both your vehicle damage AND third-party liability (damage to others). Third Party only covers damage to others — it's mandatory by law but doesn't cover your own vehicle."
              },
              {
                q: "Can I check my existing policy by vehicle number?",
                a: "Yes! Enter your vehicle number (number plate) in our search bar above. We instantly fetch policy status, expiry date, insurer name, and renewal options from the VAHAN government database."
              },
              {
                q: "How long does it take to issue a new policy?",
                a: "Under 2 minutes! After payment, your policy PDF is emailed and WhatsApp'd instantly."
              },
              {
                q: "What documents do I need for a claim?",
                a: "Driver's License, RC (Registration Certificate), FIR (for theft/major accidents), Policy copy. For cashless — just walk into network garage."
              },
              {
                q: "Is Aditya Motor Insurance IRDAI licensed?",
                a: "We are an IRDAI-licensed insurance intermediary (broker), partnered with 20+ IRDAI-approved insurance companies."
              }
            ].map((faq, idx) => {
              const isOpen = activeFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm transition-all"
                >
                  {/* Accordion Trigger Header */}
                  <button
                    onClick={() => setActiveFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left py-4 px-6 flex items-center justify-between gap-4 font-bold text-[#0A1F5C] hover:text-[#1A3C8F] transition-colors focus:outline-none cursor-pointer"
                  >
                    <span className="text-sm font-extrabold font-poppins pr-2">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#1A3C8F] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Collapsible Answer Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden border-t border-slate-50"
                      >
                        <div className="p-6 bg-slate-50/50 text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* View All FAQ Link */}
          <div className="text-center pt-2">
            <Link
              to="/faq"
              className="inline-flex items-center gap-1.5 text-xs font-black text-[#1A3C8F] hover:text-[#2563EB] transition-colors group"
            >
              <span>View All FAQs</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

        </div>
      </section>

      {/* === SECTION 4: NEWSLETTER / WHATSAPP CTA === */}
      <section className="bg-gradient-to-br from-[#0A1F5C] via-[#0F172A] to-[#1E3A8A] text-white py-16 px-4 relative overflow-hidden">
        {/* Soft background glow bubbles */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch relative z-10">
          
          {/* LEFT: EMAIL NEWSLETTER CARD */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-10 flex flex-col justify-between space-y-8 backdrop-blur-sm">
            <div className="space-y-2.5">
              <span className="inline-block bg-white/10 border border-white/20 text-white text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-md">
                INBOX UPDATES
              </span>
              <h3 className="text-xl sm:text-2xl font-black font-poppins text-white tracking-tight">
                Get Insurance Tips in Your Inbox
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm font-semibold leading-relaxed max-w-md">
                Policy renewal reminders, claim tips, saving hacks, and exclusive early-access discount codes directly to you.
              </p>
            </div>

            {/* Newsletter Subscription Input Form */}
            <div className="space-y-4">
              {newsletterSubscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-2xl text-xs font-bold text-left flex items-center gap-3"
                >
                  <span className="text-base">✓</span> 
                  <div>
                    <p className="font-extrabold text-white">Subscribed Successfully!</p>
                    <p className="text-slate-300 font-semibold mt-0.5">We will send a validation code to your email soon.</p>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail.trim()) {
                      setNewsletterSubscribed(true);
                    }
                  }}
                  className="flex flex-col sm:flex-row gap-2"
                >
                  <div className="relative flex-1">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 pointer-events-none">
                      <Mail className="w-4 h-4 text-slate-400" />
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="w-full bg-white/5 border-2 border-white/10 focus:border-blue-400 focus:outline-none rounded-2xl p-3 pl-11 text-xs text-white placeholder:text-slate-400 font-semibold transition-all h-[44px]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="py-3 px-6 h-[44px] bg-[#2563EB] hover:bg-blue-600 text-white font-extrabold text-xs tracking-wider uppercase rounded-2xl transition-all select-none cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
              
              <p className="text-[11px] text-slate-400 font-extrabold tracking-wide">
                🔒 No spam. Unsubscribe anytime with 1 click.
              </p>
            </div>
          </div>

          {/* RIGHT: WHATSAPP COMMUNITY CARD */}
          <div className="bg-[#047857]/5 border border-emerald-500/15 rounded-3xl p-6 sm:p-10 flex flex-col justify-between space-y-8 backdrop-blur-sm relative overflow-hidden">
            {/* Soft Green background shine override */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />

            <div className="space-y-2.5">
              <span className="inline-block bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981] text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-md mb-1">
                MEMBERS CHANNEL
              </span>
              <h3 className="text-xl sm:text-2xl font-black font-poppins text-white tracking-tight">
                Join Our WhatsApp Channel
              </h3>
              <p className="text-emerald-100/80 text-xs sm:text-sm font-semibold leading-relaxed max-w-md">
                Join 50,000+ motor owners. Get real-time policy alerts, instant road emergency help, claim FAQs, and direct query assistance.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 items-center">
                {/* Custom WhatsApp green joint button */}
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-6 h-[44px] bg-[#10B981] hover:bg-[#059669] text-white font-black text-xs rounded-2xl transition-colors shadow-lg shadow-emerald-950/20 select-none"
                >
                  {/* Simple crisp vector WhatsApp logo */}
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.01 14.069.99 11.5 1c-5.441 0-9.87 4.372-9.874 9.802-.001 1.73.469 3.414 1.36 4.916l-.993 3.629 3.737-.978zm11.574-6.853c-.305-.152-1.798-.882-2.077-.983-.279-.101-.483-.152-.686.152-.202.304-.785.983-.961 1.185-.177.202-.354.227-.659.076-2.508-1.229-4.135-2.731-4.789-3.86-.177-.305-.019-.47.133-.621.137-.136.305-.354.457-.532.152-.177.202-.304.304-.506.101-.202.051-.38-.025-.532-.076-.152-.686-1.646-.94-2.254-.247-.591-.5-.51-.686-.519-.177-.009-.38-.013-.583-.013-.203 0-.533.076-.812.38-.279.304-1.066 1.039-1.066 2.533s1.091 2.938 1.243 3.141c.152.202 2.147 3.253 5.202 4.544.726.307 1.293.49 1.735.63.73.23 1.391.198 1.916.12.584-.087 1.798-.731 2.052-1.402.253-.671.253-1.242.177-1.353-.076-.111-.278-.18-.583-.341z" />
                  </svg>
                  <span>Join Now →</span>
                </a>

                {/* Simulated QR Trigger info button */}
                <button
                  onClick={() => setShowWhatsAppQR(!showWhatsAppQR)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-5 h-[44px] bg-white/10 hover:bg-white/15 text-white font-extrabold text-xs rounded-2xl border border-white/10 transition-colors cursor-pointer select-none"
                >
                  <QrCode className="w-4 h-4" />
                  <span>{showWhatsAppQR ? "Hide QR" : "Scan QR code"}</span>
                </button>
              </div>

              {/* Collapsible Vector QR Graphic Representation */}
              <AnimatePresence>
                {showWhatsAppQR && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-white/10 border border-white/15 rounded-2xl flex flex-col sm:flex-row items-center gap-4 mt-2 overflow-hidden"
                  >
                    {/* Simulated abstract scan vector block */}
                    <div className="w-24 h-24 bg-white p-2.5 rounded-xl shrink-0 border border-slate-200 shadow-sm flex items-center justify-center">
                      <svg className="w-full h-full text-[#0A1F5C]" viewBox="0 0 100 100">
                        {/* QR Grid block simulation */}
                        <rect x="0" y="0" width="25" height="25" fill="currentColor" />
                        <rect x="5" y="5" width="15" height="15" fill="#FFFFFF" />
                        <rect x="9" y="9" width="7" height="7" fill="currentColor" />
                        
                        <rect x="75" y="0" width="25" height="25" fill="currentColor" />
                        <rect x="80" y="5" width="15" height="15" fill="#FFFFFF" />
                        <rect x="84" y="9" width="7" height="7" fill="currentColor" />
                        
                        <rect x="0" y="75" width="25" height="25" fill="currentColor" />
                        <rect x="5" y="80" width="15" height="15" fill="#FFFFFF" />
                        <rect x="9" y="84" width="7" height="7" fill="currentColor" />

                        {/* Middle randomized matrix pixels */}
                        <rect x="35" y="5" width="10" height="10" fill="currentColor" />
                        <rect x="55" y="15" width="15" height="5" fill="currentColor" />
                        <rect x="35" y="30" width="5" height="25" fill="currentColor" />
                        <rect x="50" y="40" width="25" height="10" fill="currentColor" />
                        <rect x="85" y="45" width="10" height="20" fill="currentColor" />
                        <rect x="35" y="65" width="20" height="10" fill="currentColor" />
                        <rect x="15" y="45" width="15" height="10" fill="currentColor" />
                        <rect x="60" y="65" width="30" height="15" fill="currentColor" />
                        <rect x="60" y="85" width="10" height="10" fill="currentColor" />
                        <rect x="40" y="85" width="15" height="5" fill="currentColor" />
                        <rect x="52" y="82" width="5" height="5" fill="currentColor" />
                        <rect x="18" y="32" width="8" height="8" fill="currentColor" />
                      </svg>
                    </div>
                    
                    <div className="text-center sm:text-left space-y-1">
                      <p className="font-extrabold text-white text-xs">Direct Smartphone Joining</p>
                      <p className="text-slate-300 text-[11px] font-semibold leading-relaxed">
                        Open your smartphone camera app, scan this QR code, and click the pop-up notification link to auto-open WhatsApp and join instantly.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <span className="block text-[11px] text-emerald-100/60 font-black uppercase tracking-wider">
                ✓ Verified inter-broker forum | ADITYA COMPLIANCE #5021
              </span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
