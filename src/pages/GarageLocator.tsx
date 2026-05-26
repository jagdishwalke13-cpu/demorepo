/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { SeoHelper } from '../components/common/SEOHelper';
import { 
  MapPin, 
  Search, 
  Navigation, 
  Star, 
  Phone, 
  Clock, 
  Wrench, 
  ShieldCheck, 
  Calendar, 
  X, 
  ChevronRight,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  createBreadcrumbSchema,
  createServiceSchema,
  createWebPageSchema
} from '../utils/seo';

// Interfaces
interface Garage {
  id: string;
  name: string;
  address: string;
  city: string;
  locality: string;
  pincode: string;
  rating: number;
  reviews: number;
  hours: string;
  isOpen247: boolean;
  isTwoWheeler: boolean;
  isCommercial: boolean;
  isEVSupported: boolean;
  insurers: string[];
  phone: string;
  lat: number; // For plotting on our interactive mock SVG map (percentage based)
  lng: number;
}

// Concrete data representing premium cashless partner garages across Indian hubs
const NETWORDS_GARAGES: Garage[] = [
  {
    id: 'gar-01',
    name: 'Aditya Premium Auto Care',
    address: 'Plot No. 12, Baner Road, opposite TechPark Building, Pune - 411045',
    city: 'Pune',
    locality: 'Baner',
    pincode: '411045',
    rating: 4.8,
    reviews: 312,
    hours: 'Mon-Sat 9:00 AM - 7:00 PM',
    isOpen247: false,
    isTwoWheeler: true,
    isCommercial: false,
    isEVSupported: true,
    insurers: ['HDFC Ergo', 'Bajaj Allianz', 'ICICI Lombard', 'Tata AIG'],
    phone: '+91 20 6789 0123',
    lat: 30,
    lng: 40
  },
  {
    id: 'gar-02',
    name: 'Sai Motor Works & Denting',
    address: 'Shop No. 5, Senapati Bapat Road, near Shivaji Nagar, Pune - 411016',
    city: 'Pune',
    locality: 'Shivaji Nagar',
    pincode: '411016',
    rating: 4.4,
    reviews: 248,
    hours: 'Mon-Sat 9:00 AM - 7:30 PM',
    isOpen247: false,
    isTwoWheeler: true,
    isCommercial: false,
    isEVSupported: false,
    insurers: ['ICICI Lombard', 'Acko', 'SBI General'],
    phone: '+91 20 5432 1098',
    lat: 45,
    lng: 35
  },
  {
    id: 'gar-03',
    name: 'Metro Speed 24/7 Collision Care',
    address: 'Sakinaka Junction, Andheri East, Metro Pillai-89, Mumbai - 400072',
    city: 'Mumbai',
    locality: 'Andheri',
    pincode: '400072',
    rating: 4.9,
    reviews: 504,
    hours: 'Open 24 hours (Claims Settlement 24/7)',
    isOpen247: true,
    isTwoWheeler: true,
    isCommercial: true,
    isEVSupported: true,
    insurers: ['HDFC Ergo', 'Bajaj Allianz', 'Acko', 'Tata AIG', 'SBI General'],
    phone: '+91 22 9876 5432',
    lat: 60,
    lng: 25
  },
  {
    id: 'gar-04',
    name: 'Deccan Cargo Carriage Workshop',
    address: 'Pimpri Chinchwad Link Highway Road, Sector 5, Pune - 411019',
    city: 'Pune',
    locality: 'Pimpri',
    pincode: '411019',
    rating: 4.2,
    reviews: 115,
    hours: 'Mon-Sat 8:30 AM - 7:00 PM',
    isOpen247: false,
    isTwoWheeler: false,
    isCommercial: true,
    isEVSupported: false,
    insurers: ['Bajaj Allianz', 'SBI General', 'Tata AIG'],
    phone: '+91 20 4455 6677',
    lat: 15,
    lng: 60
  },
  {
    id: 'gar-05',
    name: 'Apex Electra EV Lab & Repairs',
    address: 'Sector 18, Opp Metro Exit 2, Noida, Delhi NCR - 201301',
    city: 'Delhi',
    locality: 'Noida',
    pincode: '201301',
    rating: 4.7,
    reviews: 188,
    hours: 'Mon-Sat 9:00 AM - 8:00 PM',
    isOpen247: false,
    isTwoWheeler: true,
    isCommercial: false,
    isEVSupported: true,
    insurers: ['HDFC Ergo', 'Tata AIG', 'Acko'],
    phone: '+91 11 3344 5566',
    lat: 25,
    lng: 85
  },
  {
    id: 'gar-06',
    name: 'Royal Wheels Automated Garage',
    address: 'Residency Road, opposite Trinity Metro Station, Bangalore - 560001',
    city: 'Bangalore',
    locality: 'MG Road',
    pincode: '560001',
    rating: 4.6,
    reviews: 290,
    hours: 'Mon-Sat 8:00 AM - 8:00 PM',
    isOpen247: false,
    isTwoWheeler: true,
    isCommercial: false,
    isEVSupported: true,
    insurers: ['HDFC Ergo', 'ICICI Lombard', 'Acko', 'Bajaj Allianz'],
    phone: '+91 80 5678 1234',
    lat: 75,
    lng: 70
  },
  {
    id: 'gar-07',
    name: 'National Trucks & Heavy Fleet Hub',
    address: 'NH4 highway Bypass Road, near Industrial Area, Ambattur, Chennai - 600053',
    city: 'Chennai',
    locality: 'Ambattur',
    pincode: '600053',
    rating: 4.3,
    reviews: 142,
    hours: 'Open 24 Hours',
    isOpen247: true,
    isTwoWheeler: false,
    isCommercial: true,
    isEVSupported: false,
    insurers: ['SBI General', 'Tata AIG', 'Bajaj Allianz'],
    phone: '+91 44 2626 3737',
    lat: 85,
    lng: 50
  },
  {
    id: 'gar-08',
    name: 'Kalyani Smart Motors',
    address: 'Kalyani Nagar Road, behind Jogger Park, Pune - 411006',
    city: 'Pune',
    locality: 'Kalyani Nagar',
    pincode: '411006',
    rating: 4.5,
    reviews: 196,
    hours: 'Mon-Sat 9:00 AM - 7:00 PM',
    isOpen247: false,
    isTwoWheeler: true,
    isCommercial: false,
    isEVSupported: true,
    insurers: ['HDFC Ergo', 'ICICI Lombard', 'Acko'],
    phone: '+91 20 8989 3434',
    lat: 52,
    lng: 58
  }
];

export const GarageLocatorPage: React.FC = () => {
  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInsurer, setSelectedInsurer] = useState('All');
  
  // Specialty checks
  const [filter247, setFilter247] = useState(false);
  const [filterTwoWheeler, setFilterTwoWheeler] = useState(false);
  const [filterCommercial, setFilterCommercial] = useState(false);
  const [filterEV, setFilterEV] = useState(false);
  
  // Map interactive states
  const [activeGarage, setActiveGarage] = useState<Garage>(NETWORDS_GARAGES[0]);
  const [bookingGarage, setBookingGarage] = useState<Garage | null>(null);
  
  // Booking modal form states
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingVehicle, setBookingVehicle] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('10:00 AM');
  const [bookingService, setBookingService] = useState('Cashless Body Repair');
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null);

  // Triggering visual "User location search" simulation
  const [isSimulatingLocation, setIsSimulatingLocation] = useState(false);

  // Available Indian insurers for filter dropdown
  const insurerOptions = ['All', 'HDFC Ergo', 'Bajaj Allianz', 'ICICI Lombard', 'Tata AIG', 'Acko', 'SBI General'];

  const handleUseLocation = () => {
    setIsSimulatingLocation(true);
    setTimeout(() => {
      setSearchQuery('Pune, Maharashtra');
      setIsSimulatingLocation(false);
    }, 1200);
  };

  // Filtering dynamic garage results based on search input and checkboxes
  const filteredGarages = useMemo(() => {
    return NETWORDS_GARAGES.filter(garage => {
      // 1. Geography query
      const query = searchQuery.toLowerCase().trim();
      if (query) {
        const matchesCity = garage.city.toLowerCase().includes(query);
        const matchesLocality = garage.locality.toLowerCase().includes(query);
        const matchesPincode = garage.pincode.includes(query);
        const matchesName = garage.name.toLowerCase().includes(query);
        if (!matchesCity && !matchesLocality && !matchesPincode && !matchesName) {
          return false;
        }
      }

      // 2. Insurer selection
      if (selectedInsurer !== 'All') {
        const hasInsurer = garage.insurers.some(ins => ins.toLowerCase() === selectedInsurer.toLowerCase());
        if (!hasInsurer) return false;
      }

      // 3. Specialty checkboxes
      if (filter247 && !garage.isOpen247) return false;
      if (filterTwoWheeler && !garage.isTwoWheeler) return false;
      if (filterCommercial && !garage.isCommercial) return false;
      if (filterEV && !garage.isEVSupported) return false;

      return true;
    });
  }, [searchQuery, selectedInsurer, filter247, filterTwoWheeler, filterCommercial, filterEV]);

  // Handle appointment submission
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone || !bookingVehicle || !bookingDate) {
      alert('Please fill out all asterisk fields.');
      return;
    }
    // Simulate booking number creation
    const refNum = `AMIS-BK-${Math.floor(Math.random() * 900000) + 100000}`;
    setBookingSuccess(refNum);
  };

  const closeBookingModal = () => {
    setBookingGarage(null);
    setBookingSuccess(null);
    setBookingName('');
    setBookingPhone('');
    setBookingVehicle('');
    setBookingDate('');
  };

  return (
    <div className="bg-[#F4F7FC] min-h-screen pb-16">
      <SeoHelper
        title="Cashless Garage Locator"
        description="Find cashless garages, workshops, and partner repair centers by city, locality, pincode, or insurer across India."
        keywords="cashless garage locator, motor insurance garage network, partner workshop finder, car repair insurance"
        canonicalPath="/garage-locator"
        schema={[
          createWebPageSchema({
            name: 'Cashless Garage Locator',
            path: '/garage-locator',
            description:
              'Locate partner workshops and cashless garages for motor insurance repairs across Indian cities.'
          }),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Garage Locator', path: '/garage-locator' }
          ]),
          createServiceSchema({
            name: 'Cashless Garage Network',
            path: '/garage-locator',
            description:
              'Search approved cashless motor insurance garages, workshops, and repair partners near you.'
          })
        ]}
      />
      
      {/* 1. HERO HEADER AREA */}
      <div className="bg-gradient-to-r from-[#0A1F5C] via-[#1A3C8F] to-[#2563EB] text-white py-14 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/10 rounded-full blur-2xl -ml-20 -mb-20 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-yellow-300 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-white/10">
            <Sparkles className="w-3.5 h-3.5" /> Direct Cashless Settlements
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-poppins tracking-tight">
            Find Cashless Garages Near You
          </h1>
          <p className="text-blue-100 max-w-2xl mx-auto text-sm md:text-base font-medium">
            Over 5,000+ certified partner workshops with automated claim inspections and paperwork filing across 500+ Indian jurisdictions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-white p-5 md:p-6 rounded-3xl shadow-xl border border-gray-100 flex flex-col gap-5">
          
          {/* SEARCH CONTROLS */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search input field */}
            <div className="relative md:col-span-6">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <Search className="w-5 h-5" />
              </span>
              <input
                id="garage-search-input"
                type="text"
                placeholder="Search City, locality, or pincode (e.g. Pune, Baner, 411045)..."
                className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] text-sm text-gray-800 placeholder-gray-400 transition-colors font-medium font-sans"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Insurer dropdown */}
            <div className="md:col-span-3">
              <select
                id="insurer-filter-select"
                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-bold text-[#0A1F5C] focus:outline-none focus:border-[#2563EB]"
                value={selectedInsurer}
                onChange={(e) => setSelectedInsurer(e.target.value)}
              >
                {insurerOptions.map((ins) => (
                  <option key={ins} value={ins}>
                    {ins === 'All' ? '🛡️ All Partners Accepted' : `Partner: ${ins}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Search trigger and Use My Location */}
            <div className="md:col-span-3 flex gap-2">
              <button
                id="use-my-location-btn"
                onClick={handleUseLocation}
                disabled={isSimulatingLocation}
                className="flex-1 py-3.5 px-3 bg-blue-50 hover:bg-blue-100 hover:text-[#1A3C8F] text-[#2563EB] font-bold text-xs rounded-xl border border-blue-200 transition-all flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <Navigation className={`w-3.5 h-3.5 ${isSimulatingLocation ? 'animate-spin' : ''}`} />
                {isSimulatingLocation ? 'Locating...' : 'Use Map Location'}
              </button>
            </div>

          </div>

          {/* CHECKBOX SPECIALTY FILTERS */}
          <div className="border-t border-gray-100 pt-4 flex flex-wrap gap-4 items-center justify-between text-xs font-bold text-gray-500">
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              
              <label className="flex items-center gap-2 cursor-pointer select-none text-slate-700 hover:text-blue-600 transition-all">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  checked={filter247}
                  onChange={(e) => setFilter247(e.target.checked)}
                />
                <span>⏱️ 24/7 Open</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none text-slate-700 hover:text-blue-600 transition-all">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  checked={filterTwoWheeler}
                  onChange={(e) => setFilterTwoWheeler(e.target.checked)}
                />
                <span>🏍️ Two Wheeler Specialist</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none text-slate-700 hover:text-blue-600 transition-all">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  checked={filterCommercial}
                  onChange={(e) => setFilterCommercial(e.target.checked)}
                />
                <span>🚛 Commercial Vehicles Accepted</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none text-slate-700 hover:text-blue-600 transition-all">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  checked={filterEV}
                  onChange={(e) => setFilterEV(e.target.checked)}
                />
                <span>⚡ Electric Vehicle (EV) Ready</span>
              </label>

            </div>

            <div className="text-gray-400 font-medium">
              Showing <span className="text-[#2563EB] font-bold">{filteredGarages.length}</span> verified garages
            </div>
          </div>

        </div>
      </div>

      {/* 2. RESULTS CONTENT: SPLIT VIEW LAYOUT */}
      <div className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: LIST OF GARAGES (lg:col-span-7) */}
        <div className="space-y-4 lg:col-span-7 overflow-y-auto max-h-[750px] pr-2 custom-scrollbar">
          
          <AnimatePresence mode="popLayout">
            {filteredGarages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-white rounded-3xl p-10 text-center border border-gray-200 shadow-sm space-y-4"
              >
                <div className="w-16 h-16 bg-blue-550/5 text-[#2563EB] rounded-full flex items-center justify-center mx-auto">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0A1F5C] text-lg">No partner workshops match your exact criteria</h3>
                  <p className="text-gray-500 text-sm mt-1">Please try modifying your search term or unchecking some of the filter criteria.</p>
                </div>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedInsurer('All');
                    setFilter247(false);
                    setFilterTwoWheeler(false);
                    setFilterCommercial(false);
                    setFilterEV(false);
                  }}
                  className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1A3C8F] text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  Reset Active Filters
                </button>
              </motion.div>
            ) : (
              filteredGarages.map((garage) => {
                const isActive = activeGarage.id === garage.id;
                return (
                  <motion.div
                    key={garage.id}
                    layoutId={`garage-${garage.id}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`bg-white rounded-2xl border transition-all p-5 shadow-sm hover:shadow-md cursor-pointer flex flex-col md:flex-row gap-5 justify-between relative ${
                      isActive ? 'border-2 border-[#2563EB] ring-1 ring-[#2563EB]/25 bg-blue-50/15' : 'border-gray-200'
                    }`}
                    onClick={() => setActiveGarage(garage)}
                  >
                    
                    {/* Garage Details Block */}
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold font-poppins text-[#0A1F5C] text-base leading-tight">
                          {garage.name}
                        </h3>
                        {garage.isOpen247 && (
                          <span className="bg-emerald-50 text-[#16A34A] text-[9px] font-bold px-2 py-0.5 rounded-full border border-emerald-100">
                            ⏱️ 24/7 Service
                          </span>
                        )}
                        {garage.isEVSupported && (
                          <span className="bg-blue-50 text-[#2563EB] text-[9px] font-bold px-2 py-0.5 rounded-full border border-blue-100">
                            ⚡ EV Ready
                          </span>
                        )}
                      </div>

                      <p className="text-gray-500 text-xs flex items-start gap-1.5 leading-relaxed font-medium">
                        <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                        <span>{garage.address}</span>
                      </p>

                      <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-semibold text-slate-700">
                        {/* Rating block */}
                        <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-current" /> {garage.rating.toFixed(1)} 
                          <span className="text-gray-400 font-medium font-mono">({garage.reviews} reviews)</span>
                        </span>

                        <span className="text-gray-300">|</span>

                        {/* Hours */}
                        <span className="flex items-center gap-1 font-medium font-sans">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{garage.hours}</span>
                        </span>
                      </div>

                      {/* Insurer tag loop */}
                      <div className="pt-2 flex flex-wrap gap-1.5 items-center">
                        <span className="text-[10px] font-black uppercase text-gray-400 pr-1 select-none flex items-center gap-0.5">
                          <ShieldCheck className="w-3 h-3 text-[#16A34A]" /> Insurers:
                        </span>
                        {garage.insurers.map((insurer, idx) => (
                          <span 
                            key={idx} 
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                              selectedInsurer.toLowerCase() === insurer.toLowerCase() 
                                ? 'bg-[#2563EB] text-white' 
                                : 'bg-slate-100 text-slate-700 border border-slate-200'
                            }`}
                          >
                            {insurer}
                          </span>
                        ))}
                      </div>

                    </div>

                    {/* Action buttons panel */}
                    <div className="flex flex-row md:flex-col gap-2 shrink-0 justify-end md:justify-center border-t md:border-t-0 border-dashed border-gray-100 pt-3 md:pt-0">
                      
                      {/* Phone button */}
                      <a
                        href={`tel:${garage.phone}`}
                        onClick={(e) => e.stopPropagation()}
                        className="p-2.5 bg-[#F8FAFF] hover:bg-blue-550/10 text-[#2563EB] border border-blue-100 rounded-xl flex items-center justify-center gap-2 flex-1 md:flex-initial text-xs font-bold transition-all"
                        title="Call Workshop"
                      >
                        <Phone className="w-4 h-4" />
                        <span className="md:hidden">Call</span>
                      </a>

                      {/* Directions */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          alert(`Directions plotted to ${garage.name}. Baner Junction is 550m away. Estimated arrival: 2 mins.`);
                        }}
                        className="p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl flex items-center justify-center gap-2 flex-1 md:flex-initial text-xs font-bold transition-all"
                      >
                        <Navigation className="w-4 h-4 text-slate-500" />
                        <span>Directions</span>
                      </button>

                      {/* Book appointment */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveGarage(garage);
                          setBookingGarage(garage);
                        }}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        className="py-2.5 px-3.5 bg-[#0A1F5C] hover:bg-[#2563EB] text-white font-bold text-xs rounded-xl transition-colors gap-1.5 flex-1 md:flex-initial shrink-0"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>Book Slot</span>
                      </button>

                    </div>

                  </motion.div>
                );
              })
            )}
          </AnimatePresence>

        </div>

        {/* RIGHT COLUMN: INTERACTIVE VECTOR MAP DISPLAY (lg:col-span-5) */}
        <div className="lg:col-span-5 sticky top-28 bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-md">
          
          {/* Map header tabs */}
          <div className="px-5 py-4 border-b border-gray-100 bg-[#F8FAFF] flex justify-between items-center select-none">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
              <span className="text-xs font-bold font-poppins text-[#0A1F5C] uppercase tracking-wider">
                Partner Coverage Map
              </span>
            </div>
            <span className="text-[10px] bg-blue-50 text-[#1A3C8F] font-bold px-2 py-0.5 rounded">
              {activeGarage ? activeGarage.city : 'Indian Grid'}
            </span>
          </div>

          {/* Interactive SVG Street Map Grid */}
          <div className="h-[420px] bg-[#EAEFED] relative overflow-hidden select-none">
            
            {/* SVG street grids representing Pune/Indian city layout */}
            <svg 
              className="absolute inset-0 w-full h-full opacity-60 pointer-events-none" 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 100 100" 
              preserveAspectRatio="none"
            >
              {/* Main River / water body */}
              <path d="M -10 15 Q 30 25 60 10 T 110 30" fill="none" stroke="#A9C7DF" strokeWidth="8" />
              
              {/* Central highway */}
              <line x1="0" y1="50" x2="100" y2="50" stroke="#FFF" strokeWidth="4.5" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="2 2" />

              {/* Diagonal thoroughfares */}
              <line x1="20" y1="0" x2="80" y2="100" stroke="#FFF" strokeWidth="3" />
              <line x1="0" y1="80" x2="100" y2="20" stroke="#FFF" strokeWidth="3" />

              {/* Secondary block lanes */}
              <line x1="10" y1="10" x2="90" y2="10" stroke="#E2E8F0" strokeWidth="1" />
              <line x1="30" y1="30" x2="100" y2="30" stroke="#E2E8F0" strokeWidth="1.5" />
              <line x1="40" y1="0" x2="40" y2="100" stroke="#E2E8F0" strokeWidth="1.2" />
              <line x1="70" y1="0" x2="70" y2="100" stroke="#E2E8F0" strokeWidth="1.2" />
              <line x1="10" y1="90" x2="95" y2="90" stroke="#E2E8F0" strokeWidth="1" />

              {/* Park grid blocks */}
              <rect x="15" y="62" width="20" height="15" rx="2" fill="#C2E4C9" />
              <rect x="75" y="15" width="18" height="25" rx="3" fill="#C2E4C9" />
              
              {/* Techpark office district block */}
              <rect x="45" y="35" width="22" height="12" rx="2" fill="#E2E8F0" />
            </svg>

            {/* Custom overlay labels */}
            <span className="absolute left-[54%] top-[40%] text-[8px] font-extrabold text-gray-400 tracking-wider uppercase font-sans pointer-events-none">
              🏢 TECHPARK COMPLEX
            </span>
            <span className="absolute left-[18%] top-[68%] text-[8px] font-extrabold text-emerald-600/60 tracking-wider uppercase font-sans pointer-events-none">
              🌳 BANER BIO-PARK
            </span>
            <span className="absolute left-[38%] top-[53%] text-[9px] font-black text-white bg-[#0A1F5C]/40 px-1 rounded tracking-widest font-mono pointer-events-none">
              BYPASS HIGHWAY
            </span>

            {/* Render pins for all matching garages */}
            {filteredGarages.map((garage) => {
              const isSelected = activeGarage?.id === garage.id;
              return (
                <button
                  key={garage.id}
                  onClick={() => setActiveGarage(garage)}
                  className="absolute pointer-events-auto transition-all"
                  style={{ 
                    left: `${garage.lng}%`, 
                    top: `${garage.lat}%`,
                    transform: 'translate(-50%, -100%)',
                    zIndex: isSelected ? 40 : 20
                  }}
                >
                  <motion.div
                    animate={{
                      scale: isSelected ? 1.25 : 1,
                      y: isSelected ? -3 : 0
                    }}
                    className="relative flex flex-col items-center"
                  >
                    {/* Pulsing indicator ring */}
                    {isSelected && (
                      <span className="absolute -bottom-1 w-6 h-6 bg-[#2563EB]/40 rounded-full animate-ping pointer-events-none" />
                    )}

                    {/* Styled pin containing a wrench icon */}
                    <div className={`p-2 rounded-full border shadow-lg flex items-center justify-center transition-all ${
                      isSelected 
                        ? 'bg-[#2563EB] text-white border-white scale-110' 
                        : 'bg-white text-[#0A1F5C] border-gray-300 hover:bg-blue-50'
                    }`}>
                      <Wrench className="w-3.5 h-3.5" />
                    </div>

                    {/* Small dynamic label showing rating or short snippet */}
                    {isSelected && (
                      <div className="absolute top-[-32px] whitespace-nowrap bg-[#0A1F5C] text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-xl flex items-center gap-1">
                        <span>{garage.name.split(' ')[0]}</span>
                        <span className="text-amber-300 flex items-center gap-0.5"><Star className="w-2.5 h-2.5 fill-current" />{garage.rating}</span>
                      </div>
                    )}
                  </motion.div>
                </button>
              );
            })}

          </div>

          {/* Expanded detail box for the currently active/centered garage */}
          {activeGarage && (
            <div className="p-4 bg-white border-t border-gray-100 flex flex-col gap-3 font-sans">
              <div className="flex justify-between items-start gap-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-[#2563EB] tracking-wider block">
                    ⚡ Current Selection
                  </span>
                  <h4 className="font-bold text-[#0A1F5C] text-sm font-poppins">{activeGarage.name}</h4>
                  <p className="text-gray-500 text-xs mt-0.5">{activeGarage.address}</p>
                </div>
                <div className="shrink-0 bg-yellow-400/10 text-yellow-800 font-black text-xs px-2 py-0.5 rounded flex items-center gap-0.5">
                  ⭐ <span className="font-mono">{activeGarage.rating}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xxs sm:text-xs">
                <div className="py-2.5 px-3 bg-[#F8FAFF] rounded-xl border border-blue-50">
                  <span className="text-gray-400 block font-semibold uppercase text-[8px]">Insurers Settled</span>
                  <span className="font-bold text-[#0A1F5C]">{activeGarage.insurers.length} Partners</span>
                </div>
                <div className="py-2.5 px-3 bg-[#F8FAFF] rounded-xl border border-blue-50">
                  <span className="text-gray-400 block font-semibold uppercase text-[8px]">Distance Estimator</span>
                  <span className="font-bold text-[#0A1F5C] font-mono">1.2 km (Baner Area)</span>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* 3. BOOK APPOINTMENT MODAL OVERLAY */}
      <AnimatePresence>
        {bookingGarage && (
          <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4">
            
            {/* Dark glass backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={closeBookingModal}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            />

            {/* Modal main sheet */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 relative z-50 flex flex-col max-h-[90vh]"
            >
              
              {/* Header */}
              <div className="bg-[#0A1F5C] text-white p-5 flex justify-between items-center relative">
                <div className="space-y-0.5 text-left">
                  <span className="text-xs text-blue-300 font-bold uppercase tracking-widest font-mono">Slot Reservation</span>
                  <h3 className="font-bold font-poppins text-base text-white">Book Cashless Repairs At:</h3>
                  <p className="text-xs text-slate-300 truncate max-w-[320px] font-sans font-medium">{bookingGarage.name}</p>
                </div>
                <button
                  onClick={closeBookingModal}
                  className="p-1.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all cursor-pointer"
                  aria-label="Close booking modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Interactive body */}
              <div className="p-6 overflow-y-auto">
                {bookingSuccess ? (
                  // Success card
                  <div className="space-y-4 text-center py-6">
                    <div className="w-16 h-16 bg-emerald-50 text-[#16A34A] rounded-full flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    
                    <div className="space-y-1">
                      <h4 className="text-xl font-bold font-poppins text-[#0A1F5C]">Appointment Reserved!</h4>
                      <p className="text-xs text-gray-500 font-bold">Booking ID: <span className="font-mono text-gray-700 tracking-wider bg-slate-100 px-2 py-1 rounded">{bookingSuccess}</span></p>
                    </div>

                    <div className="bg-[#F8FAFF] border border-blue-50 p-4 rounded-xl text-xs space-y-2 text-left font-medium max-w-sm mx-auto">
                      <p className="text-slate-700">📍 <strong>Workshop:</strong> {bookingGarage.name}</p>
                      <p className="text-slate-700">🗓️ <strong>Scheduled Date:</strong> {bookingDate} at {bookingTime}</p>
                      <p className="text-slate-700">🚘 <strong>Regist. Vehicle:</strong> {bookingVehicle.toUpperCase()}</p>
                      <p className="text-slate-700">✅ <strong>Cashless Coverage:</strong> pre-approved under your Aditya policy.</p>
                    </div>

                    <p className="text-slate-500 text-xxs sm:text-xs">Our surveyor workshop manager will send an SMS check-in coordinate link to +91-{bookingPhone}. You can directly tow or drive in.</p>

                    <button
                      onClick={closeBookingModal}
                      className="w-full py-3 bg-[#0A1F5C] hover:bg-[#2563EB] text-white font-bold text-xs rounded-xl"
                    >
                      Close Confirmation
                    </button>
                  </div>
                ) : (
                  // Appointment input Form
                  <form onSubmit={handleBookingSubmit} className="space-y-4 text-left">
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xxs font-bold text-[#0A1F5C] uppercase tracking-wider mb-1">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Sharma"
                          className="w-full px-3.5 py-2.5 bg-[#F8FAFF] border border-gray-200 rounded-xl focus:outline-none focus:border-[#2563EB] text-xs font-semibold"
                          value={bookingName}
                          onChange={(e) => setBookingName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-xxs font-bold text-[#0A1F5C] uppercase tracking-wider mb-1">Mobile Contact *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 9876543210"
                          pattern="[0-9]{10}"
                          className="w-full px-3.5 py-2.5 bg-[#F8FAFF] border border-gray-200 rounded-xl focus:outline-none focus:border-[#2563EB] font-mono text-xs font-semibold"
                          value={bookingPhone}
                          onChange={(e) => setBookingPhone(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xxs font-bold text-[#0A1F5C] uppercase tracking-wider mb-1">Vehicle License Plate *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. MH12GP1234"
                          className="w-full px-3.5 py-2.5 bg-[#F8FAFF] border border-gray-200 rounded-xl focus:outline-none focus:border-[#2563EB] font-mono text-xs font-semibold uppercase"
                          value={bookingVehicle}
                          onChange={(e) => setBookingVehicle(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-xxs font-bold text-[#0A1F5C] uppercase tracking-wider mb-1">Service Type</label>
                        <select
                          className="w-full px-3.5 py-2.5 bg-[#F8FAFF] border border-gray-200 rounded-xl focus:outline-none focus:border-[#2563EB] text-xs font-bold"
                          value={bookingService}
                          onChange={(e) => setBookingService(e.target.value)}
                        >
                          <option value="Cashless Body Repair">Accident Cashless Repair</option>
                          <option value="Denting & Painting">Denting / Scratches Painting</option>
                          <option value="Engine/Battery Checkup">EV / Battery Diagnosis</option>
                          <option value="Periodic Insurance Servicing">Standard Service + Renewals Checkup</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xxs font-bold text-[#0A1F5C] uppercase tracking-wider mb-1">Preferred Date *</label>
                        <input
                          type="date"
                          required
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-3.5 py-2.5 bg-[#F8FAFF] border border-gray-200 rounded-xl focus:outline-none focus:border-[#2563EB] font-mono text-xs font-semibold"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-xxs font-bold text-[#0A1F5C] uppercase tracking-wider mb-1">Preferred Time Slot</label>
                        <select
                          className="w-full px-3.5 py-2.5 bg-[#F8FAFF] border border-gray-200 rounded-xl focus:outline-none focus:border-[#2563EB] text-xs font-bold"
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                        >
                          <option value="09:00 AM">09:00 AM - 11:00 AM</option>
                          <option value="11:00 AM">11:00 AM - 01:00 PM</option>
                          <option value="02:00 PM">02:00 PM - 04:00 PM</option>
                          <option value="04:00 PM">04:00 PM - 06:00 PM</option>
                        </select>
                      </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200/50 p-3 rounded-xl text-xxs text-yellow-800 flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 shrink-0 text-[#16A34A] mt-0.5" />
                      <span>Note: This is a cashless booking. Aditya Motor will settle direct labor and approved parts bills directly. Mandatory IRDAI file deductible clause (₹1000 - ₹2000) is paid at the garage.</span>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#2563EB] hover:bg-[#1A3C8F] text-white font-bold text-xs rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer text-center"
                    >
                      Confirm Booking Slot
                    </button>

                  </form>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
