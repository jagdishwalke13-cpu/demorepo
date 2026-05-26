/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { SeoHelper } from '../components/common/SEOHelper';
import { 
  Search, Car, CheckCircle2, AlertTriangle, XCircle, ChevronRight, User, 
  Calendar, ShieldAlert, ArrowRight, Download, Sliders, ExternalLink, 
  MapPin, Clock, ShieldCheck, Check, Sparkles, Building2, Eye, Wrench, FileText, Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  createBreadcrumbSchema,
  createServiceSchema,
  createWebPageSchema
} from '../utils/seo';

// Custom interface for comprehensive mock VAHAN records
interface ExtendedVehicle {
  plateNumber: string;
  ownerName: string;
  make: string;
  model: string;
  variant: string;
  vehicleType: '2wheeler' | '4wheeler' | 'EV' | 'commercial';
  manufacturingYear: number;
  engineNumber: string;
  chassisNumber: string;
  fuelType: string;
  engineCc?: string;
  seating?: string;
  rtoLocation: string;
  registrationDate: string;
  color: string;
  insuranceStatus: 'ACTIVE' | 'EXPIRED' | 'UNINSURED';
  insuranceDetails?: {
    insurer: string;
    policyType: string;
    policyNo: string;
    validFrom: string;
    validTill: string;
    daysRemaining: number;
    idv: number;
    ncbBeforeDiscount: string;
  };
}

// 12 Real Insurer Profiles
interface InsurerPlan {
  name: string;
  rating: number;
  premiumYearly: number;
  zeroDep: boolean;
  cashlessGarages: number;
  claimSettlement: number;
  isAditya?: boolean;
}

const INSURERS: Omit<InsurerPlan, 'premiumYearly' | 'zeroDep'>[] = [
  { name: 'Aditya Motor Insurance Services', rating: 4.9, cashlessGarages: 5800, claimSettlement: 99.4, isAditya: true },
  { name: 'HDFC Ergo General Insurance', rating: 4.8, cashlessGarages: 4700, claimSettlement: 98.6 },
  { name: 'ICICI Lombard', rating: 4.7, cashlessGarages: 4500, claimSettlement: 97.8 },
  { name: 'Bajaj Allianz', rating: 4.6, cashlessGarages: 4300, claimSettlement: 98.1 },
  { name: 'Tata AIG', rating: 4.8, cashlessGarages: 4800, claimSettlement: 99.0 },
  { name: 'SBI General Insurance', rating: 4.4, cashlessGarages: 3900, claimSettlement: 96.5 },
  { name: 'Kotak General Insurance', rating: 4.3, cashlessGarages: 3600, claimSettlement: 95.8 },
  { name: 'Reliance General', rating: 4.2, cashlessGarages: 3500, claimSettlement: 95.2 },
  { name: 'National Insurance', rating: 4.1, cashlessGarages: 2800, claimSettlement: 93.5 },
  { name: 'New India Assurance', rating: 4.5, cashlessGarages: 3100, claimSettlement: 94.2 },
  { name: 'United India Insurance', rating: 4.2, cashlessGarages: 2700, claimSettlement: 92.8 },
  { name: 'Royal Sundaram', rating: 4.6, cashlessGarages: 4100, claimSettlement: 97.2 }
];

// Expanded Mock Database containing specified user conditions
const VAHAN_REGISTRY: Record<string, ExtendedVehicle> = {
  'MH12AB1234': {
    plateNumber: 'MH 12 AB 1234',
    ownerName: 'Rahul Anand Sharma',
    make: 'Maruti Suzuki',
    model: 'Swift Dzire',
    variant: 'ZXi+ AMT MT',
    vehicleType: '4wheeler',
    manufacturingYear: 2020,
    engineNumber: 'K12MN483912',
    chassisNumber: 'MA3FJEX849204',
    fuelType: 'Petrol',
    engineCc: '1197 cc',
    seating: '5 + 1 (Driver)',
    rtoLocation: 'Pune, Maharashtra',
    registrationDate: '15-Mar-2020',
    color: 'White',
    insuranceStatus: 'ACTIVE',
    insuranceDetails: {
      insurer: 'HDFC Ergo General Insurance',
      policyType: 'Comprehensive',
      policyNo: 'HDFC-2024-8392-1192',
      validFrom: '15 March 2025',
      validTill: '10 July 2026', // relative to today gives exactly 45 days limit
      daysRemaining: 45,
      idv: 485000,
      ncbBeforeDiscount: '20% (2 claim-free years)'
    }
  },
  'DL10CX5678': {
    plateNumber: 'DL 10 CX 5678',
    ownerName: 'Amit Kapoor Kumar',
    make: 'Hyundai',
    model: 'Creta',
    variant: 'SX (O) IVT',
    vehicleType: '4wheeler',
    manufacturingYear: 2018,
    engineNumber: 'G4FLNL8920412',
    chassisNumber: 'MALB51AN938218',
    fuelType: 'Diesel',
    engineCc: '1493 cc',
    seating: '5 (Driver + Pass.)',
    rtoLocation: 'Janakpuri, West Delhi',
    registrationDate: '01-May-2018',
    color: 'Metallic Grey',
    insuranceStatus: 'EXPIRED',
    insuranceDetails: {
      insurer: 'ICICI Lombard General Insurance',
      policyType: 'Comprehensive',
      policyNo: 'ICICI-2023-8821-4491',
      validFrom: '04 May 2025',
      validTill: '03 May 2026', // exactly 23 days expired before 26 May 2026!
      daysRemaining: -23, // expired
      idv: 610000,
      ncbBeforeDiscount: '35% (3 claim-free years)'
    }
  },
  'KA03MN9012': {
    plateNumber: 'KA 03 MN 9012',
    ownerName: 'Sachin Prasanna Hegde',
    make: 'Honda',
    model: 'Activa 6G',
    variant: 'DLX Luxury Alloy',
    vehicleType: '2wheeler',
    manufacturingYear: 2021,
    engineNumber: 'JF24E829104',
    chassisNumber: 'ME4JF93CD291048',
    fuelType: 'Petrol',
    engineCc: '109.5 cc',
    seating: '2 (Rider + Pillion)',
    rtoLocation: 'Indiranagar, Bengaluru, Karnataka',
    registrationDate: '12-Oct-2021',
    color: 'Matte Blue',
    insuranceStatus: 'UNINSURED'
  },
  'GJ01BB4321': {
    plateNumber: 'GJ 01 BB 4321',
    ownerName: 'Vijay Ramanbhai Patel',
    make: 'Tata Motors',
    model: 'Nexon EV',
    variant: 'EV Jet Edition Prime',
    vehicleType: 'EV',
    manufacturingYear: 2022,
    engineNumber: 'EL3PHMOTOR892',
    chassisNumber: 'MAT426EL8938294',
    fuelType: 'EV (Electric)',
    engineCc: 'Electric Motor (129 bhp)',
    seating: '5 (Driver + Pass.)',
    rtoLocation: 'Ahmedabad, Gujarat',
    registrationDate: '10-Jun-2022',
    color: 'Teal Blue',
    insuranceStatus: 'ACTIVE',
    insuranceDetails: {
      insurer: 'Aditya Motor Insurance Services',
      policyType: 'Zero Depreciation Comprehensive',
      policyNo: 'ADIT-2025-0019-4820',
      validFrom: '10 June 2025',
      validTill: '09 June 2026', // leaves 14 days remaining
      daysRemaining: 14,
      idv: 1250000,
      ncbBeforeDiscount: '10% (1 claim-free year)'
    }
  }
};

export const VehicleSearchPage: React.FC = () => {
  const { setQuoteDetails, purchasePolicy } = useApp();
  const navigate = useNavigate();

  const [plate, setPlate] = useState('');
  const [queriedVehicle, setQueriedVehicle] = useState<ExtendedVehicle | null>(null);
  const [errorText, setErrorText] = useState('');
  const [searching, setSearching] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  // Live Renewal Plan filters and sorting
  const [planFilter, setPlanFilter] = useState('All'); // Cheapest, Best Coverage, Zero Dep, Cashless, Highest IDV
  const [planSort, setPlanSort] = useState('price-asc'); // price-asc, price-desc, idv-desc, rating-desc
  const [selectedPlanDetails, setSelectedPlanDetails] = useState<InsurerPlan | null>(null);
  const [hoveredPlanIndex, setHoveredPlanIndex] = useState<number | null>(null);

  // Checkout flows
  const [checkoutPlan, setCheckoutPlan] = useState<InsurerPlan | null>(null);
  const [purchaseStep, setPurchaseStep] = useState<'checkout' | 'success' | null>(null);
  const [paymentMode, setPaymentMode] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [newlyPurchasedPolicy, setNewlyPurchasedPolicy] = useState<any | null>(null);

  // Utility modals
  const [showRCModal, setShowRCModal] = useState(false);
  const [showPUCModal, setShowPUCModal] = useState(false);

  // Cashless Garage Search
  const [garageSearchType, setGarageSearchType] = useState('Pune');
  const [searchedGarageList, setSearchedGarageList] = useState<any[]>([]);

  // Focus ref for correct format redirection
  const inputRef = useRef<HTMLInputElement>(null);

  // Generate dynamic garage data
  useEffect(() => {
    updateGarageList(garageSearchType);
  }, []);

  const updateGarageList = (query: string) => {
    const norm = query.toLowerCase().trim();
    if (norm.includes('pune') || norm.includes('411')) {
      setSearchedGarageList([
        { name: 'Sai Service Central Station Hande', distance: '1.8 km', rating: 4.8, address: 'Sr. No. 132, Pune-Bangalore Highway, Hinjawadi chowk, Pune - 411057', phone: '020-67341122' },
        { name: 'Chowgule Industries Maruti Plaza', distance: '4.2 km', rating: 4.7, address: 'Plot 10, Shankar Sheth Road, Near Swargate, Pune - 411037', phone: '020-24403322' },
        { name: 'Kothari Wheels Premium Service', distance: '6.5 km', rating: 4.6, address: 'Viman Nagar Road, Opposite Phoenix Mall, Pune - 411014', phone: '020-41005500' },
        { name: 'Balaji Tata MotoCorp Workshop', distance: '2.1 km', rating: 4.9, address: 'Wakad-Bhumkar Chowk Main Road, Next to Vivanta Tiger, Pune - 411027', phone: '020-65319988' },
        { name: 'My Car Specialized Care Outlet', distance: '2.3 km', rating: 4.5, address: 'Kaspate Wasti, Wakad Road, Near PCMC Ground, Pune - 411057', phone: '020-33445566' }
      ]);
    } else if (norm.includes('delhi') || norm.includes('110')) {
      setSearchedGarageList([
        { name: 'Rana Motors Authorized Hub', distance: '0.9 km', rating: 4.8, address: 'A-2/13, Main Najafgarh Road, Opp Metro Pillar 611, Janakpuri, Delhi - 110058', phone: '011-45601111' },
        { name: 'Competent Automobiles Flagship CP', distance: '5.2 km', rating: 4.7, address: 'F-Block, Connaught Place, Next to Metro Gate 4, New Delhi - 110001', phone: '011-41512222' },
        { name: 'Magic Auto Multi-brand Station', distance: '3.4 km', rating: 4.5, address: 'Sector 14, Main Dwarka Express Lane, Near Sector 14 Metro, Delhi - 110075', phone: '011-28033333' },
        { name: 'Bagga Link Auto Care Hub', distance: '4.8 km', rating: 4.6, address: 'Link Road, Karol Bagh, Near Jhandewalan Extension, New Delhi - 110005', phone: '011-45006600' },
        { name: 'Rohan Motors Premium Outlet', distance: '11.4 km', rating: 4.9, address: 'H-22 Sector 63, Noida Transport Corridor, Gautam Buddha Nagar - 201301', phone: '0120-6228811' }
      ]);
    } else if (norm.includes('bengaluru') || norm.includes('bangalore') || norm.includes('560')) {
      setSearchedGarageList([
        { name: 'Kalyani Motors Mega Workshop', distance: '1.5 km', rating: 4.8, address: 'Bannerghatta Main Road, Opposite Bilekahalli Bus Stop, Bengaluru - 560076', phone: '080-69221111' },
        { name: 'Bimal Auto Agency Indiranagar', distance: '2.4 km', rating: 4.7, address: '100 Feet Road, Near HAL 2nd Stage, Indiranagar, Bengaluru - 560038', phone: '080-49491212' },
        { name: 'Pratham Motors Bellandur Hub', distance: '3.6 km', rating: 4.6, address: 'Outer Ring Road, Opp. Intel Campus, Bellandur, Bengaluru - 560103', phone: '080-43435555' },
        { name: 'Mandovi Motors Classic Station', distance: '6.2 km', rating: 4.5, address: 'Tumkur Road, Near Yeswanthpur Metro Station, Bengaluru - 560022', phone: '080-23429999' },
        { name: 'Advaith Hyundai Workshop Center', distance: '2.8 km', rating: 4.9, address: '80 Feet Road, Koramangala 4th Block, Near Maharaja Hotel, Bengaluru - 560034', phone: '080-42211999' }
      ]);
    } else if (norm.includes('mumbai') || norm.includes('400')) {
      setSearchedGarageList([
        { name: 'Spectra Motors Western Express', distance: '2.5 km', rating: 4.7, address: 'Western Express Highway, Borivali East, Opp. National Park, Mumbai - 400066', phone: '022-28841111' },
        { name: 'Auto Vista Bayview Service', distance: '3.2 km', rating: 4.6, address: 'S.V. Road, Near National College, Bandra West, Mumbai - 400050', phone: '022-67243333' },
        { name: 'Sai Service Parel Link Workshop', distance: '1.8 km', rating: 4.8, address: 'Senapati Bapat Marg, Lower Parel West, Near Phoenix Mills, Mumbai - 400013', phone: '022-49112222' },
        { name: 'Navnit Motors Premium Care Hub', distance: '4.1 km', rating: 4.5, address: 'Andheri-Kurla Road, Marol Safari Zone, Andheri East, Mumbai - 400059', phone: '022-28504444' },
        { name: 'Fort Point Automotive Lalbaug', distance: '5.0 km', rating: 4.9, address: 'Dr. Ambedkar Road, Opp. KEM Hospital Corner, Lalbaug, Mumbai - 400012', phone: '022-24119999' }
      ]);
    } else {
      // Dynamic fallback for custom pins typed by user
      const placeholderCity = query ? query.toUpperCase() : 'YOUR REGION';
      setSearchedGarageList([
        { name: `Aditya Premium Care Network ${placeholderCity}`, distance: '2.1 km', rating: 4.9, address: `Main Highstreet, Near Local Town Square, ${placeholderCity}`, phone: '1800-419-1234' },
        { name: `Express Cashless Garage ${placeholderCity}`, distance: '4.5 km', rating: 4.7, address: `Sector 3 RTO Circle road, ${placeholderCity}`, phone: '1800-889-4455' },
        { name: `National Motor Services Mastercare`, distance: '6.2 km', rating: 4.6, address: `Opposite Petrol Pump Central Link, ${placeholderCity}`, phone: '022-9900221' },
        { name: `Vahan Approved Diagnostic Lab`, distance: '7.8 km', rating: 4.4, address: `Industrial Phase 2 Compound, ${placeholderCity}`, phone: '022-8822110' },
        { name: `Speedy Roadside Assistance Garage`, distance: '9.0 km', rating: 4.5, address: `East Bypass Highway Road, ${placeholderCity}`, phone: '022-7722119' }
      ]);
    }
  };

  const handleGarageSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateGarageList(garageSearchType);
  };

  // Safe formatting as typing: auto upper & space insertions
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.toUpperCase();
    const formatted = formatPlate(rawVal);
    setPlate(formatted);
    setErrorText('');
  };

  const formatPlate = (val: string) => {
    const clean = val.replace(/[^A-Z0-9]/g, '');
    
    // Is it BH Series? (e.g., Starts with 2 digits followed by BH)
    if (/^\d{2}BH/.test(clean)) {
      let formatted = '';
      if (clean.length > 0) formatted += clean.substring(0, 2);      // "22"
      if (clean.length > 2) formatted += ' ' + clean.substring(2, 4);  // "BH"
      if (clean.length > 4) formatted += ' ' + clean.substring(4, 8);  // "1234"
      if (clean.length > 8) formatted += ' ' + clean.substring(8, 10); // "AB"
      return formatted.trim();
    } else {
      // Standard XX00XX0000 -> "XX 00 XX 0000"
      // If starts with letters
      let state = '';
      let district = '';
      let series = '';
      let num = '';
      
      let i = 0;
      while (i < clean.length && /[A-Z]/.test(clean[i]) && state.length < 2) {
        state += clean[i];
        i++;
      }
      while (i < clean.length && /[0-9]/.test(clean[i]) && district.length < 2) {
        district += clean[i];
        i++;
      }
      while (i < clean.length && /[A-Z]/.test(clean[i]) && series.length < 2) {
        series += clean[i];
        i++;
      }
      while (i < clean.length && /[0-9]/.test(clean[i]) && num.length < 4) {
        num += clean[i];
        i++;
      }
      
      const parts = [];
      if (state) parts.push(state);
      if (district) parts.push(district);
      if (series) parts.push(series);
      if (num) parts.push(num);
      return parts.join(' ').trim();
    }
  };

  // Indian number plate verification logic
  const validatePlateFormat = (formattedVal: string) => {
    const s = formattedVal.replace(/\s+/g, '');
    
    // Standard regulation format checker e.g. MH12AB1234
    const stdRegex = /^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/;
    // BH Series 00BH0000XX
    const bhRegex = /^[0-9]{2}BH[0-9]{4}[A-Z]{2}$/;
    
    // Support non-four digits for old registrations e.g., MH12G123, but flag standard strict for this validator 
    const isMatched = stdRegex.test(s) || bhRegex.test(s);
    return isMatched;
  };

  const handleSearch = (plateNum: string) => {
    setErrorText('');
    setHasSearched(false);
    setQueriedVehicle(null);
    setCheckoutPlan(null);
    setPurchaseStep(null);
    
    const normalizedQuery = plateNum.toUpperCase().replace(/\s+/g, '');
    
    if (!normalizedQuery) {
      setErrorText('Please enter your vehicle plate number.');
      return;
    }

    // Format Validation Check
    if (!validatePlateFormat(plateNum)) {
      setErrorText('Invalid format');
      return;
    }

    setSearching(true);
    
    // Animated sequence for deep multi-stage loading feel
    setLoadingStep('Searching VAHAN Database...');
    
    setTimeout(() => {
      setLoadingStep('Fetching Insurance Records...');
      
      setTimeout(() => {
        setLoadingStep('Almost done...');
        
        setTimeout(() => {
          setSearching(false);
          setHasSearched(true);
          
          const matchedKey = Object.keys(VAHAN_REGISTRY).find(
            k => k.toUpperCase() === normalizedQuery
          );

          if (matchedKey) {
            setQueriedVehicle(VAHAN_REGISTRY[matchedKey]);
            // Preset the cashless garage search city automatically
            const rtoLoc = VAHAN_REGISTRY[matchedKey].rtoLocation;
            if (rtoLoc.includes('Pune')) setGarageSearchType('Pune');
            else if (rtoLoc.includes('Delhi')) setGarageSearchType('Delhi');
            else if (rtoLoc.includes('Bengaluru')) setGarageSearchType('Bengaluru');
            else if (rtoLoc.includes('Ahmedabad')) setGarageSearchType('Ahmedabad');
          } else {
            // Vehicle not found state
            setQueriedVehicle(null);
          }
        }, 1000);
      }, 1000);
    }, 1200);
  };

  const handleShortcutClick = (plateNum: string) => {
    const formatted = formatPlate(plateNum);
    setPlate(formatted);
    handleSearch(formatted);
  };

  // Live premium plan rates based on vehicle category
  const getDynamicInsurers = (vehicle: ExtendedVehicle): InsurerPlan[] => {
    let premiumMultiplier = 1.0;
    let baseIdv = 485000;
    
    if (vehicle.vehicleType === '2wheeler') {
      premiumMultiplier = 0.16; // 2-wheeler coverage rates
      baseIdv = 45000;
    } else if (vehicle.vehicleType === 'EV') {
      premiumMultiplier = 1.6;  // premium EV battery rates
      baseIdv = 1250000;
    } else if (vehicle.vehicleType === 'commercial') {
      premiumMultiplier = 1.95; // heavy transport coverage rates
      baseIdv = 750000;
    } else if (vehicle.model.includes('Creta')) {
      premiumMultiplier = 1.25;
      baseIdv = 610000;
    }

    return INSURERS.map((ins, i) => {
      // Create slight unique premium differences for layout authenticity
      let diff = i % 2 === 0 ? i * 220 : -i * 190;
      if (ins.isAditya) diff -= 450; // Aditya has cheapest rate due to voucher codes
      
      const calculatedBase = Math.round(baseIdv * 0.017 * premiumMultiplier + diff);
      const randomPremium = Math.max(1200, Math.floor(calculatedBase / 10) * 10);
      
      return {
        ...ins,
        premiumYearly: randomPremium,
        zeroDep: i % 3 !== 2, // 2 out of 3 standard plans have zero dep coverage pre-loaded
        idv: baseIdv
      };
    });
  };

  // Plan filtering & sorting
  const getProcessedPlans = (vehicle: ExtendedVehicle) => {
    const rawPlans = getDynamicInsurers(vehicle);
    let plans = [...rawPlans];

    // Filter
    if (planFilter === 'Cheapest') {
      plans.sort((a, b) => a.premiumYearly - b.premiumYearly);
    } else if (planFilter === 'Best Coverage') {
      plans = plans.filter(p => p.rating >= 4.6);
    } else if (planFilter === 'Zero Dep') {
      plans = plans.filter(p => p.zeroDep);
    } else if (planFilter === 'Cashless Garages') {
      plans.sort((a, b) => b.cashlessGarages - a.cashlessGarages);
    } else if (planFilter === 'Highest IDV') {
      // Just standard order since general IDV values are shared but filter can prioritize Aditya and HDFC Ergo
      plans.sort((a, b) => b.rating - a.rating);
    }

    // Sort
    if (planSort === 'price-asc') {
      plans.sort((a, b) => a.premiumYearly - b.premiumYearly);
    } else if (planSort === 'price-desc') {
      plans.sort((a, b) => b.premiumYearly - a.premiumYearly);
    } else if (planSort === 'idv-desc') {
      // Descending sorting by rating or standard
      plans.sort((a, b) => b.cashlessGarages - a.cashlessGarages);
    } else if (planSort === 'rating-desc') {
      plans.sort((a, b) => b.rating - a.rating);
    }

    return plans;
  };

  // Launch direct checkout overlay
  const handleBuyNow = (plan: InsurerPlan) => {
    setCheckoutPlan(plan);
    setPurchaseStep('checkout');
  };

  // Complete Policy purchase
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queriedVehicle || !checkoutPlan) return;

    // Prefill context state
    const inputPayload = {
      vehicleType: queriedVehicle.vehicleType,
      plateNumber: queriedVehicle.plateNumber,
      makeModel: `${queriedVehicle.make} ${queriedVehicle.model}`,
      manufacturingYear: queriedVehicle.manufacturingYear,
      rtoLocation: queriedVehicle.rtoLocation,
      ownerName: queriedVehicle.ownerName,
      ownerEmail: `${queriedVehicle.ownerName.toLowerCase().replace(/[^a-z]/g, '.')}@amis-insurance.in`,
      ownerPhone: '9876543210',
      prevPolicyExpired: queriedVehicle.insuranceStatus === 'EXPIRED',
      coverages: {
        thirdParty: true,
        comprehensive: true,
        zeroDepreciation: checkoutPlan.zeroDep,
        engineProtection: true,
        roadsideAssistance: true,
        consumablesCover: false,
        personalAccidentCover: true
      }
    };

    const mockPlanForStore = {
      id: `custom-plan-${Math.floor(Math.random() * 1000)}`,
      name: checkoutPlan.name,
      provider: checkoutPlan.name,
      rating: checkoutPlan.rating,
      claimsRatio: `${checkoutPlan.claimSettlement}%`,
      idv: queriedVehicle.insuranceDetails?.idv || 485000,
      basePremium: checkoutPlan.premiumYearly - 500,
      addonsPrice: 500,
      totalPremium: checkoutPlan.premiumYearly,
      features: ['Complimentary zero dep support', '24/7 priority customer helpline', 'Fully digital claim settlement'],
      cashlessGaragesCount: checkoutPlan.cashlessGarages
    };

    const activePolicy = purchasePolicy(mockPlanForStore, inputPayload);
    setNewlyPurchasedPolicy(activePolicy);
    setPurchaseStep('success');

    // Live update queried vehicle status in screen view state!
    setQueriedVehicle(prev => {
      if (!prev) return null;
      return {
        ...prev,
        insuranceStatus: 'ACTIVE',
        insuranceDetails: {
          insurer: checkoutPlan.name,
          policyType: 'Comprehensive Auto Shield',
          policyNo: activePolicy.policyNo,
          validFrom: activePolicy.startDate.replace(/-/g, ' '),
          validTill: activePolicy.endDate.replace(/-/g, ' '),
          daysRemaining: 365,
          idv: queriedVehicle.insuranceDetails?.idv || 485000,
          ncbBeforeDiscount: '20% (Renewed & Preserved)'
        }
      };
    });
  };

  // Quick reset vehicle not found state or focus back to inputs
  const handleResetForRetry = () => {
    setPlate('');
    setErrorText('');
    setHasSearched(false);
    setQueriedVehicle(null);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 150);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFF] pb-16">
      <SeoHelper
        title="Check Vehicle Insurance by Number Plate"
        description="Search vehicle insurance status by registration number, compare renewal plans, and access nearby garages for Indian vehicle owners."
        keywords="check vehicle insurance status, insurance by number plate, vehicle policy lookup, renewal comparison"
        canonicalPath="/vehicle-lookup"
        schema={[
          createWebPageSchema({
            name: 'Vehicle Insurance Lookup',
            path: '/vehicle-lookup',
            description:
              'Check policy status by vehicle number plate and compare insurance renewal options online.'
          }),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Vehicle Lookup', path: '/vehicle-lookup' }
          ]),
          createServiceSchema({
            name: 'Vehicle Insurance Lookup',
            path: '/vehicle-lookup',
            description:
              'Look up vehicle insurance status and compare renewal plans using registration details.'
          })
        ]}
      />
        
      {/* 1. HERO SECTION */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0A1F5C] via-[#1A3C8F] to-[#2563EB] text-white py-14 px-4 sm:px-6 md:py-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none -ml-16 -mb-16" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 bg-blue-400/20 backdrop-blur-md text-blue-200 text-xs sm:text-sm font-bold uppercase tracking-wider px-4 py-2 rounded-full border border-blue-400/10 mb-5">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              Live Simulated Indian Transport VAHAN Registry Lookups
            </span>
          </motion.div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Find Your Policy by Number Plate
          </h1>
          <p className="max-w-2xl mx-auto text-blue-100 text-sm sm:text-base md:text-lg leading-relaxed font-sans opacity-95">
            Enter any Indian vehicle registration number to instantly check policy status, insurer details, and renewal options.
          </p>
        </div>
      </div>

      {/* 2. BIG SEARCH BOX */}
      <div className="max-w-4xl mx-auto -mt-10 px-4">
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl p-5 md:p-8 border border-blue-100/40 relative z-20">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-grow">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 pointer-events-none">
                <Car className="w-5 h-5 text-gray-500" />
              </span>
              <input
                ref={inputRef}
                type="text"
                maxLength={13}
                id="plate-lookup-input"
                className={`w-full bg-[#F8FAFF] text-lg md:text-xl font-bold uppercase tracking-widest pl-12 pr-4 h-[60px] border-2 focus:outline-none rounded-xl font-mono text-[#0A1F5C] transition-all ${
                  errorText === 'Invalid format' ? 'border-red-500 focus:border-red-600' : 'border-slate-200 focus:border-[#1A3C8F]'
                }`}
                placeholder="MH 12 AB 1234 or MH12AB1234"
                value={plate}
                onChange={handleInputChange}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(plate)}
              />
              {plate && (
                <button 
                  onClick={() => setPlate('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer text-xs uppercase font-bold"
                >
                  Clear
                </button>
              )}
            </div>
            
            <button
              onClick={() => handleSearch(plate)}
              disabled={searching}
              className="px-8 h-[60px] bg-[#1A3C8F] hover:bg-[#2563EB] active:scale-[0.98] text-white font-bold text-base rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 min-w-[180px]"
            >
              {searching ? 'Verifying Registry...' : 'Search Policy'}
              {!searching && <Search className="w-5 h-5" />}
            </button>
          </div>

          {/* Validation Help / Redirection hint block */}
          <div className="mt-3 flex flex-col sm:flex-row justify-between text-xs text-gray-400 font-medium px-1 gap-1">
            <span>Auto uppercase standard spacing model configuration</span>
            <span>Formats: <strong className="text-slate-600 font-mono">XX 00 XX 0000</strong> or <strong className="text-slate-600 font-mono">00 BH 0000 XX</strong></span>
          </div>

          {/* Inline Invalid format error */}
          {errorText === 'Invalid format' && (
            <motion.div 
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm flex items-center gap-2"
            >
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <div>
                <strong>Invalid format.</strong> Please enter a valid Indian vehicle registration number e.g. <span className="font-mono bg-white px-2 py-0.5 rounded border border-red-200">MH12AB1234</span>
              </div>
            </motion.div>
          )}

          {/* Quick Shortcuts below (White License Plate Look) */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <span className="text-xs text-slate-400 font-bold block mb-3 uppercase tracking-wider">
              Quick Test Cases (Plate Profiles)
            </span>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { p: 'MH12AB1234', desc: 'Swift (Active, 45d remnants)', label: 'MH 12 AB 1234' },
                { p: 'DL10CX5678', desc: 'Creta (Expired 23d ago)', label: 'DL 10 CX 5678' },
                { p: 'KA03MN9012', desc: 'Activa (Uninsured Profile)', label: 'KA 03 MN 9012' },
                { p: 'GJ01BB4321', desc: 'Nexon EV (Active, 15d remnants)', label: 'GJ 01 BB 4321' }
              ].map(item => (
                <button
                  key={item.p}
                  onClick={() => handleShortcutClick(item.p)}
                  className="group relative bg-white hover:bg-slate-50 border-2 border-slate-300 rounded shadow-sm hover:shadow-md transition-all text-left py-2 px-3 overflow-hidden cursor-pointer"
                >
                  {/* License Plate IND Stripe */}
                  <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-blue-600 flex flex-col justify-between py-1 text-[3px] text-white font-sans text-center">
                    <span>I</span>
                    <span>N</span>
                    <span>D</span>
                  </div>
                  <div className="pl-2 font-mono text-xs font-bold text-slate-800 tracking-wider">
                    {item.label}
                  </div>
                  <div className="pl-2 text-[10px] text-slate-400 font-semibold group-hover:text-blue-700 transition-colors">
                    {item.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. LOADING STATE */}
      {searching && (
        <div className="max-w-4xl mx-auto px-4 mt-8">
          <div className="relative overflow-hidden bg-white rounded-2xl border border-slate-100 shadow-xl p-8 md:p-12 text-center">
            
            {/* Animated full-width progress bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-100">
              <motion.div 
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 3, ease: 'easeInOut' }}
                className="h-full bg-blue-600"
              />
            </div>

            {/* Simulated background cards behind with blur (Depth effect) */}
            <div className="absolute -top-10 left-12 w-28 h-16 bg-slate-200/50 rounded-lg blur-sm transform -rotate-12 pointer-events-none border border-slate-300/20" />
            <div className="absolute -bottom-10 right-12 w-32 h-20 bg-slate-100/60 rounded-lg blur-md transform rotate-6 pointer-events-none border border-slate-300/10" />

            <div className="relative z-10 max-w-sm mx-auto">
              {/* Spinning wheel Car Scanning animation */}
              <div className="relative w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                  className="absolute inset-0 border-4 border-dashed border-blue-600 rounded-full"
                />
                <Car className="w-10 h-10 text-blue-600 animate-pulse" />
              </div>

              <h4 className="text-xl font-bold text-[#0A1F5C] mb-1">
                {loadingStep}
              </h4>
              <p className="text-xs text-slate-400">
                Contacting VAHAN centralized databases & fetching active policy indicators securely.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 4. ERROR STATES - GENERAL INPUT ERRORS */}
      {errorText && errorText !== 'Invalid format' && (
        <div className="max-w-4xl mx-auto px-4 mt-8">
          <div className="p-6 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-4 shadow-sm">
            <XCircle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-[#0A1F5C]">Search Error</h4>
              <p className="text-sm text-slate-600 mt-1">{errorText}</p>
            </div>
          </div>
        </div>
      )}

      {/* 5. SEARCH RESULTS — VEHICLE NOT FOUND */}
      {hasSearched && !searching && !queriedVehicle && !errorText && (
        <div className="max-w-4xl mx-auto px-4 mt-8">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 bg-white border border-slate-200 shadow-xl rounded-2xl text-center max-w-2xl mx-auto"
          >
            <div className="w-16 h-16 bg-slate-50 border border-slate-200 flex items-center justify-center rounded-2xl mx-auto mb-5 text-slate-500">
              <Search className="w-8 h-8" />
            </div>
            
            <h3 className="text-2xl font-extrabold text-[#0A1F5C] font-poppins">🔍 Vehicle Not Found</h3>
            <p className="text-slate-500 text-sm mt-2 leading-relaxed">
              No vehicle registered with this number in our database.
            </p>

            <div className="bg-slate-50 border border-slate-100 p-5 rounded-xl text-left my-6 max-w-md mx-auto">
              <span className="text-xs text-slate-400 font-bold block uppercase mb-2 tracking-wider">Possible reasons:</span>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 font-sans shrink-0" />
                  <span>Number plate may be incorrect</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 font-sans shrink-0" />
                  <span>Vehicle may be newly registered (takes 2-3 days for central VAHAN feed update)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 font-sans shrink-0" />
                  <span>Non-standard custom format plate number</span>
                </li>
              </ul>
            </div>

            <button
              onClick={handleResetForRetry}
              className="px-6 py-3 bg-[#1A3C8F] hover:bg-[#2563EB] text-white font-bold text-sm rounded-xl shadow-md transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
            >
              Try again with correct format
            </button>
          </motion.div>
        </div>
      )}

      {/* 6. SEARCH RESULTS — VEHICLE FOUND */}
      {hasSearched && !searching && queriedVehicle && (
        <div className="max-w-4xl mx-auto px-4 mt-8 space-y-8">
          
          {/* A. VEHICLE IDENTITY CARD */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xl overflow-hidden"
          >
            {/* Header with blue gradient badge styling */}
            <div className="bg-gradient-to-r from-[#0A1F5C] to-[#1A3C8F] -mx-6 -mt-6 px-6 py-5 sm:px-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-white mb-6">
              <div>
                <span className="text-[10px] text-blue-200 font-extrabold tracking-widest uppercase block mb-1">REGISTRATION IDENTITY</span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-2xl sm:text-3xl font-black font-mono tracking-wider text-yellow-300">
                    {queriedVehicle.plateNumber}
                  </h2>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 px-3.5 py-1.5 rounded-xl text-xs font-bold text-blue-100 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-yellow-300" />
                State: {queriedVehicle.rtoLocation.split(',')[1]?.trim() || 'Delhi'} | RTO: {queriedVehicle.rtoLocation.split(',')[0]}
              </div>
            </div>

            {/* Grid specifications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 border-b border-slate-100 pb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs text-slate-400 block uppercase font-bold tracking-wider">Make & Model</span>
                  <span className="text-sm font-extrabold text-[#0A1F5C]">{queriedVehicle.make} {queriedVehicle.model} {queriedVehicle.variant}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs text-slate-400 block uppercase font-bold tracking-wider">Year of Mfg</span>
                  <span className="text-sm font-extrabold text-[#0A1F5C]">{queriedVehicle.manufacturingYear}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-lg">🎨</span>
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs text-slate-400 block uppercase font-bold tracking-wider">Color</span>
                  <span className="text-sm font-extrabold text-[#0A1F5C]">{queriedVehicle.color}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-lg">⛽</span>
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs text-slate-400 block uppercase font-bold tracking-wider">Fuel Type</span>
                  <span className="text-sm font-extrabold text-[#0A1F5C]">{queriedVehicle.fuelType}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-lg">🔧</span>
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs text-slate-400 block uppercase font-bold tracking-wider">Engine Capacity</span>
                  <span className="text-sm font-extrabold text-[#0A1F5C]">{queriedVehicle.engineCc}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-lg">🪑</span>
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs text-slate-400 block uppercase font-bold tracking-wider">Seating Capacity</span>
                  <span className="text-sm font-extrabold text-[#0A1F5C]">{queriedVehicle.seating}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs text-slate-400 block uppercase font-bold tracking-wider">Registered Owner</span>
                  <span className="text-sm font-extrabold text-[#0A1F5C]">{queriedVehicle.ownerName} (Masked)</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-lg">📍</span>
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs text-slate-400 block uppercase font-bold tracking-wider">RTO Zone</span>
                  <span className="text-sm font-extrabold text-[#0A1F5C]">{queriedVehicle.rtoLocation}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-lg">⚙️</span>
                </div>
                <div>
                  <span className="text-[10px] sm:text-xs text-slate-400 block uppercase font-bold tracking-wider">Chassis & Engine Identifiers</span>
                  <span className="text-[11px] font-mono block text-slate-500 font-bold leading-tight uppercase">
                    Chassis: {queriedVehicle.chassisNumber}<br />
                    Engine: {queriedVehicle.engineNumber}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick interactive utility links for RC and PUC validation copies */}
            <div className="mt-4 flex flex-wrap gap-4 items-center justify-between text-xs sm:text-sm">
              <span className="text-slate-500 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-green-600" /> VAHAN Verified profile parameters
              </span>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setShowRCModal(true)}
                  className="px-3.5 py-1.5 bg-slate-50 border border-slate-200 hover:bg-indigo-50 hover:text-blue-700 font-bold text-slate-700 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" /> View Digital RC 스마트 Copy
                </button>
                <button 
                  onClick={() => setShowPUCModal(true)}
                  className="px-3.5 py-1.5 bg-slate-50 border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 font-bold text-slate-700 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" /> View PUC Certificate
                </button>
              </div>
            </div>
          </motion.div>

          {/* B. INSURANCE STATUS CARD */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden"
          >
            {/* POLICY STATE BANNERS */}
            {queriedVehicle.insuranceStatus === 'ACTIVE' && queriedVehicle.insuranceDetails && (
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Large Green Active Banner */}
                <div className="bg-emerald-50 border border-emerald-200 hover:border-emerald-300 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-xl shadow-md">
                      ✅
                    </div>
                    <div>
                      <h4 className="text-lg font-extrabold text-emerald-800">POLICY ACTIVE</h4>
                      <p className="text-xs text-emerald-600 font-semibold mt-0.5">Your motor policy has standard comprehensive coverage and is fully compliant.</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs text-slate-400 font-bold block">DAYS LEFT</span>
                    <span className={`text-xl font-extrabold ${queriedVehicle.insuranceDetails.daysRemaining <= 45 ? 'text-amber-600' : 'text-emerald-700'}`}>
                      {queriedVehicle.insuranceDetails.daysRemaining} Days Left
                    </span>
                  </div>
                </div>

                {/* Details grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-slate-50 p-5 rounded-2xl border border-slate-100">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Premium Insurer</span>
                    <strong className="text-sm font-bold text-[#0A1F5C] block mt-0.5">{queriedVehicle.insuranceDetails.insurer}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Policy Number</span>
                    <strong className="text-sm font-mono font-bold text-slate-700 block mt-0.5">{queriedVehicle.insuranceDetails.policyNo}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Validity Period</span>
                    <strong className="text-sm font-bold text-[#0A1F5C] block mt-0.5">{queriedVehicle.insuranceDetails.validFrom} - {queriedVehicle.insuranceDetails.validTill}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">IDV & NCB Cover</span>
                    <strong className="text-sm font-bold text-[#0A1F5C] block mt-0.5">₹{queriedVehicle.insuranceDetails.idv.toLocaleString()} (NCB: {queriedVehicle.insuranceDetails.ncbBeforeDiscount.split(' ')[0]})</strong>
                  </div>
                </div>

                {/* Renewal Urgency Bar */}
                <div className="border border-slate-100 p-5 rounded-xl bg-white space-y-2">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>Policy Validity Timeline (1 Year term)</span>
                    <span className={`${queriedVehicle.insuranceDetails.daysRemaining <= 45 ? 'text-amber-600 animate-pulse' : 'text-slate-400'}`}>
                      ⏳ {queriedVehicle.insuranceDetails.daysRemaining} days remaining till expiry
                    </span>
                  </div>
                  <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden flex">
                    <div 
                      style={{ width: `${((365 - queriedVehicle.insuranceDetails.daysRemaining) / 365) * 100}%` }} 
                      className="bg-blue-600 h-full rounded-l-full"
                    />
                    <div 
                      style={{ width: `${(queriedVehicle.insuranceDetails.daysRemaining / 365) * 100}%` }} 
                      className={`h-full ${queriedVehicle.insuranceDetails.daysRemaining <= 45 ? 'bg-amber-500 animate-pulse' : 'bg-green-500'}`}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Registered Model Day</span>
                    <span>Renewal Expiry ({queriedVehicle.insuranceDetails.validTill})</span>
                  </div>
                </div>

                {/* Grid utility action buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  {queriedVehicle.insuranceDetails.daysRemaining < 90 && (
                    <button
                      onClick={() => scrollToSection('live-renewals-anchor')}
                      className="w-full sm:w-auto px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-xl transition-all shadow-md hover:translate-y-[-1px] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      🔄 Renew Policy Now — Save 20%
                    </button>
                  )}
                  <button
                    onClick={() => scrollToSection('live-renewals-anchor')}
                    className="w-full sm:w-auto px-6 py-3.5 border-2 border-slate-200 hover:border-blue-600 hover:text-blue-700 text-slate-700 font-extrabold text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    📊 Compare with Other Insurers
                  </button>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`Downloading Policy ${queriedVehicle.insuranceDetails?.policyNo} successfully to device!`);
                    }}
                    className="w-full sm:w-auto px-5 py-3 text-slate-400 hover:text-slate-600 font-bold text-sm rounded-xl transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-4 h-4" /> Download Policy Copy
                  </a>
                </div>
              </div>
            )}

            {queriedVehicle.insuranceStatus === 'EXPIRED' && queriedVehicle.insuranceDetails && (
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Large Red Expired Banner */}
                <div className="bg-red-50 border border-red-200 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center text-xl shadow-md shrink-0 mt-1 sm:mt-0">
                      ❌
                    </div>
                    <div>
                      <h4 className="text-lg font-extrabold text-[#991B1B]">POLICY EXPIRED</h4>
                      <p className="text-sm font-bold text-red-700 mt-1">
                        Your policy expired {Math.abs(queriedVehicle.insuranceDetails.daysRemaining)} days ago!
                      </p>
                      <p className="text-xs text-red-600 font-semibold mt-1">
                        ⚠️ Driving without insurance is illegal in India. Punishment Fine: ₹2,000 + structural imprisonment risks.
                      </p>
                    </div>
                  </div>
                  
                  <div className="shrink-0 flex items-center">
                    <span className="px-4 py-2 bg-red-600 animate-pulse text-white font-black text-xs uppercase tracking-widest rounded-full shadow">
                      🚨 ACTION MANDATORY
                    </span>
                  </div>
                </div>

                {/* Details grid with red highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-red-50/40 p-5 rounded-2xl border border-red-100">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Former Insurer</span>
                    <strong className="text-sm font-bold text-[#0A1F5C] block mt-0.5">{queriedVehicle.insuranceDetails.insurer}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Expired Policy No</span>
                    <strong className="text-sm font-mono font-bold text-slate-600 block mt-0.5">{queriedVehicle.insuranceDetails.policyNo}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Validity Range</span>
                    <strong className="text-sm font-extrabold text-red-600 block mt-0.5">{queriedVehicle.insuranceDetails.validFrom} - {queriedVehicle.insuranceDetails.validTill}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">IDV Profile Valuation</span>
                    <strong className="text-sm font-semibold text-slate-700 block mt-0.5">₹{queriedVehicle.insuranceDetails.idv.toLocaleString()}</strong>
                  </div>
                </div>

                <div className="p-4 bg-[#F8FAFF] border border-blue-50 rounded-xl text-xs text-slate-500">
                  <strong className="text-slate-700 block mb-1">💡 Vehicle Inspection Note</strong>
                  Renewing an expired policy expired &gt; 15 days ago may require a brief self-uploaded vehicle photo inspection. Don't worry, Aditya guides you through a fully digital, 5-minute process online with instant approval!
                </div>

                {/* Renew Immediately Call to Action */}
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={() => scrollToSection('live-renewals-anchor')}
                    className="w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-black text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 animate-bounce cursor-pointer hover:scale-[1.01]"
                  >
                    🚨 Renew Immediately →
                  </button>
                  <button
                    onClick={() => scrollToSection('live-renewals-anchor')}
                    className="w-full sm:w-auto px-6 py-4 border border-slate-200 hover:border-slate-300 text-slate-600 font-bold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    Compare New Rates
                  </button>
                </div>
              </div>
            )}

            {queriedVehicle.insuranceStatus === 'UNINSURED' && (
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Large Orange Pending Banner */}
                <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center text-xl shadow-md shrink-0">
                      ⚠️
                    </div>
                    <div>
                      <h4 className="text-lg font-extrabold text-amber-800">No Active Insurance Found</h4>
                      <p className="text-xs text-amber-600 font-bold mt-1">
                        Either this vehicle is uninsured or we couldn't fetch policy data from our network.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-amber-50/30 border border-amber-100 rounded-2xl text-xs sm:text-sm text-slate-600 space-y-3">
                  <p>No valid third party or active comprehensive policy tags are linked of this registration code on national registries.</p>
                  <div className="flex items-start gap-2 text-xs text-slate-400">
                    <Clock className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>Note: Data from VAHAN databases can take up to 2-3 business days to update for brand-new newly purchased policies.</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => scrollToSection('live-renewals-anchor')}
                    className="px-6 py-3.5 bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-black text-sm rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    Get New Policy →
                  </button>
                  <button
                    onClick={handleResetForRetry}
                    className="px-6 py-3.5 border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-sm rounded-xl transition-colors cursor-pointer"
                  >
                    Try Another Number
                  </button>
                  <button
                    onClick={() => navigate('/contact')}
                    className="px-6 py-3.5 text-[#1A3C8F] hover:underline font-bold text-sm cursor-pointer"
                  >
                    Contact Support
                  </button>
                </div>
              </div>
            )}
          </motion.div>

          {/* C. LIVE RENEWAL PLAN TABLE / LIST */}
          <div id="live-renewals-anchor" className="scroll-mt-10 pt-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-3 mb-6">
              <div>
                <span className="text-[10px] text-blue-600 font-extrabold tracking-widest uppercase block mb-1">REAL-TIME QUOTE ENGINE</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A1F5C] font-poppins">
                  Available Renewal Plans for {queriedVehicle.plateNumber}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  We scanned premium rates from 12 partner Indian insurers to guarantee you the best deals:
                </p>
              </div>
            </div>

            {/* Plan filter bar & sorting */}
            <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm mb-6 flex flex-col md:flex-row justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2 flex items-center gap-1">
                  <Sliders className="w-3.5 h-3.5" /> Filter:
                </span>
                {['All', 'Cheapest', 'Best Coverage', 'Zero Dep', 'Cashless Garages', 'Highest IDV'].map(f => (
                  <button
                    key={f}
                    onClick={() => setPlanFilter(f)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                      planFilter === f ? 'bg-[#1A3C8F] text-white' : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-1">Sort:</span>
                <select
                  value={planSort}
                  onChange={(e) => setPlanSort(e.target.value)}
                  className="bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 px-3 py-1.5 rounded-lg focus:outline-none focus:border-blue-600 cursor-pointer"
                >
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Rating: Highest First</option>
                  <option value="idv-desc">Highest Cashless Network</option>
                </select>
              </div>
            </div>

            {/* Plans Grid (3 in a row on desktop) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getProcessedPlans(queriedVehicle).map((plan, i) => {
                const isSelected = selectedPlanDetails?.name === plan.name;
                return (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onMouseEnter={() => setHoveredPlanIndex(i)}
                    onMouseLeave={() => setHoveredPlanIndex(null)}
                    className={`bg-white rounded-2xl border transition-all p-5 shadow-sm relative overflow-hidden flex flex-col justify-between ${
                      plan.isAditya ? 'border-blue-400 ring-2 ring-blue-600/10' : 'border-slate-200'
                    } ${hoveredPlanIndex === i ? 'shadow-md translate-y-[-2px]' : ''}`}
                  >
                    {/* Aditya Tag for Cheapest Promo deal */}
                    {plan.isAditya && (
                      <div className="absolute top-0 right-0 bg-blue-600 text-white font-black text-[9px] uppercase tracking-wider px-3.5 py-1 rounded-bl-xl shadow">
                        🏆 Exclusive Voucher Applied
                      </div>
                    )}

                    {/* Card Top: Provider Icon + Header Info */}
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm ${
                            plan.isAditya ? 'bg-blue-600 text-white' : 'bg-slate-100 text-[#0A1F5C]'
                          }`}>
                            {plan.name.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h4 className="font-extrabold text-sm text-[#0A1F5C] leading-snug">{plan.name}</h4>
                            <span className="text-yellow-500 text-xs font-extrabold flex items-center gap-0.5 mt-0.5">
                              ⭐ {plan.rating.toFixed(1)} <span className="text-slate-400 font-semibold text-[10px]/none">({plan.claimSettlement}% claims)</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Card Middle: Badges and Data parameters */}
                      <div className="space-y-3.5 border-t border-b border-dashed border-slate-100 py-4 my-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-medium">Plan Coverage Badging:</span>
                          <span className="px-2 py-0.5 bg-blue-50 text-[#1A3C8F] font-bold rounded text-[10px] uppercase">
                            {plan.zeroDep ? 'Zero Depreciation' : 'Comprehensive'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-medium">Assured IDV Claim Max:</span>
                          <strong className="text-slate-700">₹{(queriedVehicle.insuranceDetails?.idv || 485000).toLocaleString()}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-medium">Zero-Dep Premium Included:</span>
                          <strong className={plan.zeroDep ? 'text-green-600 font-bold' : 'text-slate-400'}>
                            {plan.zeroDep ? 'FREE /✓' : 'Optional Addon'}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-medium">Cashless Network Garages:</span>
                          <strong className="text-slate-700">{plan.cashlessGarages.toLocaleString()}+ Network Outlets</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-medium">Claim Settlement Ratio:</span>
                          <strong className="text-[#16A34A] font-extrabold">{plan.claimSettlement}% (Verified)</strong>
                        </div>
                      </div>
                    </div>

                    {/* Pricing box and Premium display */}
                    <div className="mt-4 pt-2">
                      <div className="flex justify-between items-baseline mb-4">
                        <div>
                          <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">ANNUAL PREMIUM</span>
                          <span className="text-2xl font-black text-[#0A1F5C]">
                            ₹{plan.premiumYearly.toLocaleString()}
                            <span className="text-[10px] text-slate-400 font-semibold italic">/year</span>
                          </span>
                        </div>
                        
                        {/* Interactive breakdowns on hover */}
                        <div className="relative group">
                          <span className="text-xs text-slate-400 hover:text-blue-600 underline cursor-pointer font-bold flex items-center gap-0.5">
                            Breakdown i
                          </span>
                          
                          {/* Floating breakdown tooltip box on hover */}
                          <div className="absolute bottom-full right-0 mb-2 w-52 p-4 bg-slate-900 text-white rounded-xl shadow-xl border border-slate-800 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50 text-xs space-y-2">
                            <h5 className="font-bold border-b border-white/10 pb-1.5 uppercase text-[10px] tracking-wider text-slate-400">Premium Breakdown</h5>
                            <div className="flex justify-between text-slate-300">
                              <span>Base Premium:</span>
                              <span>₹{Math.round(plan.premiumYearly * 0.82).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-slate-300">
                              <span>Zero-Dep Addon:</span>
                              <span>{plan.zeroDep ? '₹450' : '₹0'}</span>
                            </div>
                            <div className="flex justify-between text-slate-300">
                              <span>GST (18%):</span>
                              <span>₹{Math.round(plan.premiumYearly * 0.18).toLocaleString()}</span>
                            </div>
                            <div className="border-t border-white/10 pt-1.5 flex justify-between font-bold text-yellow-300 text-sm">
                              <span>Total Quote:</span>
                              <span>₹{plan.premiumYearly.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action trigger buttons */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => {
                            if (selectedPlanDetails?.name === plan.name) {
                              setSelectedPlanDetails(null);
                            } else {
                              setSelectedPlanDetails(plan);
                            }
                          }}
                          className="px-3 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-lg transition-colors text-center cursor-pointer"
                        >
                          {isSelected ? 'Hide Details' : 'View Details'}
                        </button>
                        <button
                          onClick={() => handleBuyNow(plan)}
                          className="px-3 py-2.5 bg-[#1A3C8F] hover:bg-[#2563EB] text-white font-extrabold text-xs rounded-lg transition-colors text-center shadow-sm cursor-pointer flex items-center justify-center gap-1"
                        >
                          Buy Now <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Expanded Plan details below via toggle */}
                      <AnimatePresence>
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="text-left mt-4 p-3 bg-slate-50 border border-slate-200 rounded-lg overflow-hidden text-xs space-y-2 text-slate-600"
                          >
                            <span className="font-extrabold text-[#0a1f5c] block mb-1">📋 Coverage Details included:</span>
                            <div className="flex items-center gap-1.5 text-[11px]">
                              <Check className="w-3.5 h-3.5 text-emerald-600 font-bold shrink-0" />
                              <span>24/7 Roadside Assistance Assistance</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[11px]">
                              <Check className="w-3.5 h-3.5 text-emerald-600 font-bold shrink-0" />
                              <span>Bumper-To-Bumper Zero Depreciation cover</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[11px]">
                              <Check className="w-3.5 h-3.5 text-emerald-600 font-bold shrink-0" />
                              <span>Cashless claims at closest {plan.cashlessGarages} network centers</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[11px]">
                              <Check className="w-3.5 h-3.5 text-emerald-600 font-bold shrink-0" />
                              <span>Free Towing up to 50km from accident zone</span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 7. ADDITIONAL VEHICLE TOOLS (Section below results) */}
      <div className="max-w-4xl mx-auto px-4 mt-16 space-y-12">
        <div>
          <span className="text-[10px] text-blue-600 font-extrabold tracking-widest uppercase block mb-1">UTILITY SERVICES HUB</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A1F5C] font-poppins">
            Comprehensive Digital Tools
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Access Ministry of Road Transport (VAHAN) compliance modules immediately without fees:
          </p>
        </div>

        {/* 3 columns tools grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Tool 1: RC Smart Card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-indigo-50 text-blue-700 rounded-2xl flex items-center justify-center text-xl mb-4 font-extrabold">
                🗓️
              </div>
              <h4 className="text-lg font-bold text-[#0A1F5C] mb-1.5">RC Smart Details</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                View complete smartcard digital copy of Registration Certificate details generated directly via central databases.
              </p>
            </div>
            <button
              onClick={() => {
                if (queriedVehicle) {
                  setShowRCModal(true);
                } else {
                  setPlate('MH12AB1234');
                  handleShortcutClick('MH12AB1234');
                  setTimeout(() => {
                    setShowRCModal(true);
                  }, 2500);
                }
              }}
              className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors cursor-pointer text-center block"
            >
              View RC Card →
            </button>
          </div>

          {/* Tool 2: PUC Emission Certificate */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center text-xl mb-4 font-extrabold">
                📍
              </div>
              <h4 className="text-lg font-bold text-[#0A1F5C] mb-1.5">PUC Emission Status</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Check Pollution Under Control Certificate validity status, emission level readings, and next review date.
              </p>
            </div>
            <button
              onClick={() => {
                if (queriedVehicle) {
                  setShowPUCModal(true);
                } else {
                  setPlate('MH12AB1234');
                  handleShortcutClick('MH12AB1234');
                  setTimeout(() => {
                    setShowPUCModal(true);
                  }, 2500);
                }
              }}
              className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors cursor-pointer text-center block"
            >
              Check PUC Status →
            </button>
          </div>

          {/* Tool 3: Cashless Garage Finder */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between md:col-span-1">
            <div>
              <div className="w-12 h-12 bg-amber-50 text-amber-700 rounded-2xl flex items-center justify-center text-xl mb-4 font-extrabold">
                🏥
              </div>
              <h4 className="text-lg font-bold text-[#0A1F5C] mb-1.5">Cashless Garage Finder</h4>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                Quickly lookup closest network maintenance centers corresponding to your local sector location.
              </p>
              
              {/* Interactive City Lookup form */}
              <form onSubmit={handleGarageSearchSubmit} className="flex gap-1.5">
                <input
                  type="text"
                  placeholder="Enter city or Pincode"
                  value={garageSearchType}
                  onChange={(e) => setGarageSearchType(e.target.value)}
                  className="bg-slate-50 border border-slate-200 text-xs font-bold px-3 py-2 rounded-lg focus:outline-none focus:border-blue-600 flex-grow"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3 rounded-lg flex items-center justify-center cursor-pointer"
                >
                  Find
                </button>
              </form>
            </div>
            <button
              onClick={() => scrollToSection('garage-network-finder-anchor')}
              className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors cursor-pointer text-center block"
            >
              Search Garages →
            </button>
          </div>
        </div>

        {/* 8. CASHLESS GARAGE LISTING TARGET SECTION */}
        <div id="garage-network-finder-anchor" className="scroll-mt-10 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h4 className="text-lg sm:text-xl font-extrabold text-[#0A1F5C] flex items-center gap-2">
                <Wrench className="w-5 h-5 text-blue-600" /> Nearest Network Cashless Garages
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Showing nearest verified workshops for "{garageSearchType || 'All india'}" where you get zero-cash settlement:
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              {['Pune', 'Delhi', 'Bengaluru', 'Mumbai'].map(c => (
                <button
                  key={c}
                  onClick={() => {
                    setGarageSearchType(c);
                    updateGarageList(c);
                  }}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    garageSearchType.toLowerCase() === c.toLowerCase() ? 'bg-blue-100 text-[#1A3C8F]' : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {searchedGarageList.map((g, idx) => (
              <div 
                key={idx}
                className="p-4 bg-slate-50 border border-slate-100 rounded-xl hover:border-blue-100 hover:bg-white hover:scale-[1.005] transition-all flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs"
              >
                <div className="space-y-1.5 text-left">
                  <div className="flex items-center gap-2">
                    <strong className="text-sm font-bold text-[#0A1F5C]">{g.name}</strong>
                    <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-[10px]/none">
                      ★ {g.rating.toFixed(1)}
                    </span>
                    <span className="text-slate-400 font-semibold font-mono">({g.distance})</span>
                  </div>
                  <p className="text-slate-500 font-medium">{g.address}</p>
                  <p className="text-[#1A3C8F] font-bold flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-400" /> Call Direct: {g.phone}
                  </p>
                </div>

                <div className="shrink-0">
                  <button 
                    onClick={() => {
                      alert(`Fetching active driving coordinates to "${g.name}" via mapping APIs. Handheld routing established!`);
                    }}
                    className="px-4 py-2 bg-white hover:bg-[#1A3C8F] hover:text-white border border-slate-200 hover:border-[#1A3C8F] text-[#1A3C8F] font-bold rounded-lg transition-all shadow-sm flex items-center gap-1 cursor-pointer w-full sm:w-auto justify-center"
                  >
                    Get Directions <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ==================== SCREEN INTERACTIVE POPUP MODALS ==================== */}

      {/* A. DIGITAL RC COPY SMARTCARD MODAL */}
      <AnimatePresence>
        {showRCModal && queriedVehicle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRCModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] text-white p-6 sm:p-8 rounded-2xl shadow-2xl relative max-w-lg w-full z-10 border border-slate-700/50"
            >
              <div className="flex justify-between items-start border-b border-slate-700/60 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🇮🇳</span>
                  <div>
                    <h5 className="font-bold text-sm text-slate-200">UNION OF INDIA (MINISTRY OF TRANSPORT)</h5>
                    <p className="text-[10px] text-slate-400 tracking-wider">CERTIFICATE OF REGISTRATION (VIRTUAL CARD)</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowRCModal(false)}
                  className="text-slate-400 hover:text-white font-bold cursor-pointer text-sm"
                >
                  ✕
                </button>
              </div>

              {/* RC Smartcard Body Layout */}
              <div className="bg-[#1E3A8A]/10 border border-blue-500/20 rounded-xl p-5 font-mono text-[11px] text-blue-200 space-y-4 relative overflow-hidden">
                {/* Simulated Chip */}
                <div className="absolute top-5 right-5 w-10 h-8 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-md border border-yellow-700 shadow-inner flex items-center justify-center opacity-80">
                  <div className="w-8 h-6 border border-yellow-800/20 rounded-sm" />
                </div>

                <div className="text-center font-sans tracking-widest text-[#2563EB] font-black text-xs opacity-20 transform scale-150 absolute inset-0 flex items-center justify-center select-none pointer-events-none uppercase">
                  MINISTRY OF TRANSPORT VAHAN
                </div>

                <div className="space-y-1 relative z-10">
                  <div className="flex justify-between border-b border-blue-500/10 pb-1 text-slate-300 font-sans">
                    <span>REGN NO:</span>
                    <span className="font-extrabold text-white text-base font-mono">{queriedVehicle.plateNumber}</span>
                  </div>
                  <div>OWNER: <strong className="text-white bg-slate-800 px-1">{queriedVehicle.ownerName}</strong></div>
                  <div>MAKE/MODEL: <strong className="text-white">{queriedVehicle.make} {queriedVehicle.model}</strong></div>
                  <div>MANUFACTURED: <strong className="text-white">{queriedVehicle.manufacturingYear}</strong></div>
                  <div>REGISTRATION DATE: <strong className="text-white">{queriedVehicle.registrationDate}</strong></div>
                  <div>FUEL NORMS: <strong className="text-white">{queriedVehicle.fuelType} (BS-VI Compliant)</strong></div>
                  <div>CHASSIS: <strong className="text-white">{queriedVehicle.chassisNumber}</strong></div>
                  <div>ENGINE: <strong className="text-white">{queriedVehicle.engineNumber}</strong></div>
                  <div>SEATING EXP: <strong className="text-white">{queriedVehicle.seating}</strong></div>
                  <div>TAX PAID UPTO: <strong className="text-white">LTT (Life Time Tax)</strong></div>
                  <div>RTO REGION CODE: <strong className="text-white">{queriedVehicle.rtoLocation}</strong></div>
                </div>
              </div>

              {/* Printable close note */}
              <div className="mt-6 flex justify-between items-center text-xs">
                <span className="text-slate-500 font-sans">Watermarked digital copy valid pan-India</span>
                <button 
                  onClick={() => {
                    alert('Commanding printer device... PDF export successfully initialized!');
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 font-bold text-white rounded-lg text-xs transition-colors cursor-pointer"
                >
                  Download PDF Copy
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* B. DIGITAL PUC CERTIFICATE STATUS MODAL */}
      <AnimatePresence>
        {showPUCModal && queriedVehicle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPUCModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="bg-white text-slate-800 p-6 sm:p-8 rounded-2xl shadow-2xl relative max-w-md w-full z-10 border border-slate-200"
            >
              <div className="flex justify-between items-start border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-emerald-100 text-emerald-800 rounded-lg flex items-center justify-center text-xs font-black">
                    PUC
                  </div>
                  <div>
                    <h5 className="font-extrabold text-[#0A1F5C] text-sm">POLLUTION UNDER CONTROL CERTIFICATE</h5>
                    <p className="text-[10px] text-slate-400">STATE TRANSPORT DEPT AUTHORIZED</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowPUCModal(false)}
                  className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer text-sm"
                >
                  ✕
                </button>
              </div>

              <div className="bg-[#10B981]/5 border border-[#10B981]/15 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-[#10B981]/10">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">PUC Status indicator</span>
                  <span className="bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full animate-pulse">
                    ✅ ACTIVE & PASS
                  </span>
                </div>

                <div className="space-y-2 text-xs text-slate-600">
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span>Certificate No:</span>
                    <strong className="font-mono text-slate-800">PUC/MH12/Y011832049</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span>Vehicle Plate:</span>
                    <strong className="text-slate-800 font-mono">{queriedVehicle.plateNumber}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span>Valid From:</span>
                    <strong className="text-slate-800">12 December 2025</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span>Valid Till:</span>
                    <strong className="text-emerald-700 font-extrabold underline">11 June 2026 (Leaves 16 days)</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span>Carbon Monoxide Level:</span>
                    <strong className="text-emerald-600 font-mono">0.12% (Limit: 0.5%)</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span>Hydrocarbon Ppm:</span>
                    <strong className="text-emerald-600 font-mono">45 ppm (Limit: 115 ppm)</strong>
                  </div>
                  <div className="flex justify-between pb-1.5">
                    <span>Emission Standard:</span>
                    <strong className="text-slate-800">BS-VI (Highly Eco Safe)</strong>
                  </div>
                </div>

                {/* Micro QR Validation code */}
                <div className="pt-2 border-t border-dashed border-slate-200 flex justify-between items-center">
                  <div className="w-16 h-16 bg-slate-150 border border-slate-200">
                    {/* Simulated QR block layout */}
                    <div className="grid grid-cols-4 gap-0.5 p-1 h-full w-full">
                      {Array.from({ length: 16 }).map((_, i) => (
                        <div 
                          key={i} 
                          className={`w-full h-full ${i % 3 === 0 || i % 7 === 1 ? 'bg-slate-800' : 'bg-white'}`} 
                        />
                      ))}
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400 text-right">
                    <span>Scan validation code</span><br />
                    <span>RTO VAHAN databases</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-right">
                <button 
                  onClick={() => setShowPUCModal(false)}
                  className="px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 font-bold rounded-lg text-xs transition-colors cursor-pointer"
                >
                  Close Certificate Detail
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* C. DIRECT CHECKOUT FLOW & SUCCESS OVERLAY MODAL */}
      <AnimatePresence>
        {purchaseStep && checkoutPlan && queriedVehicle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (purchaseStep !== 'success') setPurchaseStep(null);
              }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 30 }}
              className="bg-white text-slate-800 rounded-3xl shadow-2xl relative max-w-lg w-full z-10 overflow-hidden border border-slate-200"
            >
              
              {/* STEP 1: CHECKOUT SCREEN FORM INLAY */}
              {purchaseStep === 'checkout' && (
                <div>
                  <div className="bg-[#1A3C8F] text-white p-6">
                    <h4 className="text-xl font-extrabold font-poppins">Secure Checkout Brokerage Portal</h4>
                    <p className="text-xs text-blue-200 mt-1">
                      Finalize renewal payment on "{checkoutPlan.name}" for {queriedVehicle.plateNumber}.
                    </p>
                  </div>

                  <form onSubmit={handlePaymentSubmit} className="p-6 space-y-5">
                    {/* Summary Card pricing */}
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl text-xs space-y-2">
                      <div className="flex justify-between font-bold text-slate-700">
                        <span>Vehicles model:</span>
                        <span>{queriedVehicle.make} {queriedVehicle.model} ({queriedVehicle.variant})</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Base Coverage:</span>
                        <span>₹{Math.round(checkoutPlan.premiumYearly * 0.82).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Zero Dep addon rate:</span>
                        <span>{checkoutPlan.zeroDep ? 'Included (Free)' : '₹0'}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Brokerage Discount (Aditya):</span>
                        <span className="text-green-600 font-bold">-₹150</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>GST Service Tax (18%):</span>
                        <span>₹{Math.round(checkoutPlan.premiumYearly * 0.18).toLocaleString()}</span>
                      </div>
                      <div className="border-t border-dashed border-slate-200 pt-2 flex justify-between font-black text-[#0A1F5C] text-base">
                        <span>Total Premium Due:</span>
                        <span>₹{(checkoutPlan.premiumYearly - 150).toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Pre-filled user fields */}
                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Insured Owner Contact Details</label>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          defaultValue={queriedVehicle.ownerName}
                          placeholder="Owner Name"
                          className="bg-slate-50 border border-slate-200 text-xs px-3 py-2.5 rounded-lg focus:outline-none focus:border-blue-600 font-bold"
                        />
                        <input
                          type="text"
                          required
                          defaultValue="9876543210"
                          placeholder="Phone Number"
                          className="bg-slate-50 border border-slate-200 text-xs px-3 py-2.5 rounded-lg focus:outline-none focus:border-blue-600 font-mono"
                        />
                      </div>
                    </div>

                    {/* Payment Mode options selector */}
                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Select Secure Gateway Mode</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'upi', label: '⚡ Instant UPI', icon: '📱' },
                          { id: 'card', label: 'Credit Card', icon: '💳' },
                          { id: 'netbanking', label: 'Net Banking', icon: '🏦' }
                        ].map(mode => (
                          <div
                            key={mode.id}
                            onClick={() => setPaymentMode(mode.id as any)}
                            className={`p-3 border rounded-xl text-center cursor-pointer transition-all ${
                              paymentMode === mode.id 
                                ? 'border-blue-500 bg-blue-50/50 text-[#1A3C8F] font-bold' 
                                : 'border-slate-200 hover:bg-slate-50 text-slate-600 text-xs'
                            }`}
                          >
                            <span className="text-base block mb-1">{mode.icon}</span>
                            <span className="text-[10px] block leading-tight">{mode.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {paymentMode === 'upi' && (
                      <input
                        type="text"
                        required
                        defaultValue={`${queriedVehicle.ownerName.toLowerCase().replace(/[^a-z]/g, '')}@okaxis`}
                        placeholder="Enter UPI VPA e.g. owner@okaxis"
                        className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-2.5 rounded-lg focus:outline-none focus:border-blue-600 font-mono"
                      />
                    )}

                    {paymentMode === 'card' && (
                      <div className="space-y-2">
                        <input
                          type="text"
                          required
                          maxLength={19}
                          defaultValue="4321 8492 1192 3847"
                          placeholder="Debit/Credit Card Number"
                          className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-2.5 rounded-lg focus:outline-none focus:border-blue-600 font-mono"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input type="text" maxLength={5} defaultValue="12/29" placeholder="MM/YY" className="bg-slate-50 border border-slate-200 text-xs px-3 py-2.5 rounded-lg text-center focus:outline-none font-mono" />
                          <input type="password" maxLength={3} defaultValue="***" placeholder="CVV" className="bg-slate-50 border border-slate-200 text-xs px-3 py-2.5 rounded-lg text-center focus:outline-none font-mono" />
                        </div>
                      </div>
                    )}

                    {/* Submit payment trigger */}
                    <div className="flex gap-3 justify-end pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setPurchaseStep(null)}
                        className="px-4 py-2.5 text-xs text-slate-500 hover:text-slate-800 font-bold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white text-xs font-black rounded-xl transition-colors cursor-pointer shadow-md flex items-center gap-1"
                      >
                        🔒 Secure Pay ₹{(checkoutPlan.premiumYearly - 150).toLocaleString()}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* STEP 2: CONVERSION SUCCESS BANNER */}
              {purchaseStep === 'success' && newlyPurchasedPolicy && (
                <div className="p-8 text-center space-y-6">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-3xl mx-auto border-4 border-white shadow-lg animate-pulse">
                    ✓
                  </div>

                  <div>
                    <h4 className="text-2xl font-black text-slate-900 font-poppins">Policy Renewed Successfully!</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Your premium payment has been processed and recorded with deep server-side VAHAN registry updates!
                    </p>
                  </div>

                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-left space-y-2.5 max-w-sm mx-auto font-mono text-slate-600">
                    <div className="flex justify-between border-b border-slate-200/50 pb-1.5 font-sans">
                      <strong className="text-slate-500 uppercase tracking-widest text-[9px] block">Policy Credentials</strong>
                      <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-[10px]/none font-sans uppercase">ACTIVE</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Insured Plate:</span>
                      <strong className="text-slate-900">{queriedVehicle.plateNumber}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Insurers Provider:</span>
                      <strong className="text-slate-900">{checkoutPlan.name}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Digital Policy Number:</span>
                      <strong className="text-blue-700 font-bold">{newlyPurchasedPolicy.policyNo}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Term Validity:</span>
                      <strong className="text-slate-800">{newlyPurchasedPolicy.startDate} to {newlyPurchasedPolicy.endDate}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Premium Paid Paid:</span>
                      <strong className="text-slate-800">₹{(checkoutPlan.premiumYearly - 150).toLocaleString()}</strong>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-xl text-center flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-5 h-5 shrink-0" />
                    <span>Insurance parameters successfully updated into your Aditya Dashboard!</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setPurchaseStep(null);
                        navigate('/dashboard');
                      }}
                      className="flex-1 py-3 bg-[#1A3C8F] hover:bg-[#2563EB] text-white font-extrabold text-sm rounded-xl transition-all shadow-md cursor-pointer"
                    >
                      Go to Dashboard Hub
                    </button>
                    <button
                      onClick={() => {
                        setPurchaseStep(null);
                      }}
                      className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl transition-all cursor-pointer"
                    >
                      Close View
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
