/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../store/AppContext';
import { SeoHelper } from '../components/common/SEOHelper';
import { QuoteInput, InsurancePlan, Coverages } from '../types';
import { calculatePremiumForPlan, INDIAN_RTOS, VEHICLE_BRANDS } from '../utils/constants';
import {
  createBreadcrumbSchema,
  createServiceSchema,
  createWebPageSchema
} from '../utils/seo';

// Modular step components
import { QuoteProgress } from '../components/quote/QuoteProgress';
import { Step1VehicleSelect } from '../components/quote/Step1VehicleSelect';
import { Step2VehicleDetails } from '../components/quote/Step2VehicleDetails';
import { Step3CoverageType } from '../components/quote/Step3CoverageType';
import { Step4Addons } from '../components/quote/Step4Addons';
import { Step5ContactDetails } from '../components/quote/Step5ContactDetails';
import { Step6ResultsComparison } from '../components/quote/Step6ResultsComparison';

import { 
  CreditCard, Lock, ShieldCheck, CheckCircle2, ArrowRight, RefreshCw, X, AlertCircle
} from 'lucide-react';

export const QuotePage: React.FC = () => {
  const { quoteInput, setQuoteDetails, selectPlan, purchasePolicy, user } = useApp();
  const navigate = useNavigate();

  // Multi-step core pointer: 1 to 6
  const [activeStep, setActiveStep] = useState(1);

  // STEP 1: Main Categories Specs
  const [vehicleType, setVehicleType] = useState<'2wheeler' | '4wheeler' | 'commercial'>('4wheeler');
  const [policyType, setPolicyType] = useState<'new' | 'renewal'>('renewal');
  const [plateNumber, setPlateNumber] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [autofilledVehicle, setAutofilledVehicle] = useState<any>(null);

  // STEP 2: Make, brand & specs model
  const [brand, setBrand] = useState('Tata Motors');
  const [model, setModel] = useState('Nexon');
  const [variant, setVariant] = useState('Base Edition');
  const [registrationYear, setRegistrationYear] = useState(2023);
  const [fuelType, setFuelType] = useState<'Petrol' | 'Diesel' | 'EV' | 'CNG'>('Petrol');
  const [city, setCity] = useState('Pune, Maharashtra (MH-12)');
  const [adjustedIDV, setAdjustedIDV] = useState(0);

  // Renewal settings previous policy
  const [prevInsurer, setPrevInsurer] = useState('');
  const [policyExpiryDate, setPolicyExpiryDate] = useState('');
  const [anyClaimsLastYear, setAnyClaimsLastYear] = useState(false);
  const [ncbPercent, setNcbPercent] = useState(20);

  // STEP 3: Coverage Choose
  const [coverageType, setCoverageType] = useState<'comprehensive' | 'third_party' | 'own_damage'>('comprehensive');
  const [showFeatureComparison, setShowFeatureComparison] = useState(false);

  // STEP 4: Smart Addons
  const [addons, setAddons] = useState<Record<string, boolean>>({
    zeroDepreciation: true,
    roadsideAssistance: true,
    engineProtection: false,
    personalAccidentCoverSelf: true,
    personalAccidentCoverPassengers: false,
    windshieldProtection: false,
    electronicCircuitCover: false,
    keyReplacement: false,
    returnToInvoice: false,
    consumablesCover: false,
    dailyAllowance: false
  });

  // STEP 5: Personal Dispatch Profile Contacts
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [dob, setDob] = useState('');
  const [nomineeName, setNomineeName] = useState('');
  const [nomineeRelation, setNomineeRelation] = useState('');
  const [deliverEmail, setDeliverEmail] = useState(true);
  const [deliverWhatsapp, setDeliverWhatsapp] = useState(true);
  const [deliverPost, setDeliverPost] = useState(false);

  // Global Checkout Overlay controls
  const [checkoutActive, setCheckoutActive] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'offline'>('offline');
  const [upiId, setUpiId] = useState('rahul.sharma@paytm');
  const [cardNo, setCardNo] = useState('4532 9012 8419 2011');
  const [cardExpiry, setCardExpiry] = useState('11/29');
  const [cardCvv, setCardCvv] = useState('123');
  const [payingState, setPayingState] = useState<'idle' | 'processing' | 'success'>('idle');
  const [newPolicyNo, setNewPolicyNo] = useState('');

  // Handle prefill on load if VAHAN search redirects here
  useEffect(() => {
    if (quoteInput) {
      setVehicleType(quoteInput.vehicleType);
      setPlateNumber(quoteInput.plateNumber);
      setContactName(quoteInput.ownerName);
      setContactEmail(quoteInput.ownerEmail);
      setContactPhone(quoteInput.ownerPhone);
      setRegistrationYear(quoteInput.manufacturingYear);
      setCity(quoteInput.rtoLocation);
      
      const parts = quoteInput.makeModel.split(' ');
      if (parts.length > 0) {
        setBrand(parts[0]);
        if (parts.length > 1) {
          setModel(parts.slice(1).join(' '));
        }
      }
      
      setPolicyType('renewal');
      setActiveStep(2); // directly jump to step 2 details verification
    } else if (user) {
      setContactName(user.name);
      setContactPhone(user.phone.replace(/[^0-9]/g, ''));
      setContactEmail(user.email);
    }
  }, [quoteInput, user]);

  // Autofill callbacks
  const handleVehicleAutofilled = (vehicle: any) => {
    setAutofilledVehicle(vehicle);
    setBrand(vehicle.make);
    setModel(vehicle.model);
    setVariant(vehicle.variant || 'Standard Edition');
    setRegistrationYear(vehicle.manufacturingYear);
    setFuelType(vehicle.fuelType === 'EV' ? 'EV' : vehicle.fuelType || 'Petrol');
    setCity(vehicle.rtoLocation || 'Pune (MH-12)');
    setPlateNumber(vehicle.plateNumber);
    setPolicyType('renewal');
  };

  // Submit and buy trigger
  const handleBuyPlanSelected = (insurerName: string, computedPremium: number, planData: any) => {
    // 1. Pack state into structured AppContext payload
    const finalCoverages: Coverages = {
      thirdParty: coverageType !== 'own_damage',
      comprehensive: coverageType === 'comprehensive',
      zeroDepreciation: !!addons.zeroDepreciation,
      engineProtection: !!addons.engineProtection,
      roadsideAssistance: !!addons.roadsideAssistance,
      consumablesCover: !!addons.consumablesCover,
      personalAccidentCover: !!addons.personalAccidentCoverSelf
    };

    const inputPayload: QuoteInput = {
      vehicleType,
      plateNumber: plateNumber || 'TBO (To Be Obtained)',
      makeModel: `${brand} ${model}`,
      manufacturingYear: registrationYear,
      rtoLocation: city,
      ownerName: contactName || 'Rahul Sharma',
      ownerEmail: contactEmail || 'rahul@example.com',
      ownerPhone: contactPhone || '9876543210',
      prevPolicyExpired: policyType === 'renewal' && prevInsurer !== '',
      coverages: finalCoverages
    };

    const finalPlan: InsurancePlan = {
      id: planData.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      name: planData.name,
      provider: 'Aditya Motor Insurance Services',
      rating: planData.rating,
      claimsRatio: planData.claimsRatio,
      idv: planData.idv,
      basePremium: Math.round(computedPremium * 0.7),
      addonsPrice: Math.round(computedPremium * 0.3),
      totalPremium: computedPremium,
      features: planData.features,
      cashlessGaragesCount: planData.cashlessGarages
    };

    // Save details to store contexts
    setQuoteDetails(inputPayload, [finalPlan]);
    selectPlan(finalPlan);
    setCheckoutPlan(finalPlan);
    setCheckoutActive(true);
  };

  // Run checkout purchase simulation
  const handleProcessSimulatedPayment = () => {
    setPayingState('processing');

    const finalCoverages: Coverages = {
      thirdParty: coverageType !== 'own_damage',
      comprehensive: coverageType === 'comprehensive',
      zeroDepreciation: !!addons.zeroDepreciation,
      engineProtection: !!addons.engineProtection,
      roadsideAssistance: !!addons.roadsideAssistance,
      consumablesCover: !!addons.consumablesCover,
      personalAccidentCover: !!addons.personalAccidentCoverSelf
    };

    const inputPayload: QuoteInput = {
      vehicleType,
      plateNumber: plateNumber || 'TBO (To Be Obtained)',
      makeModel: `${brand} ${model}`,
      manufacturingYear: registrationYear,
      rtoLocation: city,
      ownerName: contactName || 'Rahul Sharma',
      ownerEmail: contactEmail || 'rahul@example.com',
      ownerPhone: contactPhone || '9876543210',
      prevPolicyExpired: true,
      coverages: finalCoverages
    };

    setTimeout(() => {
      // purchasePolicy returns the created policy
      const registeredPol = purchasePolicy(checkoutPlan, inputPayload);
      setNewPolicyNo(registeredPol.policyNo);
      setPayingState('success');
    }, 2500);
  };

  const handleAllFinished = () => {
    setCheckoutActive(false);
    setPayingState('idle');
    navigate('/dashboard');
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFF] py-10 md:py-16">
      <SeoHelper
        title="Get Motor Insurance Quotes Online"
        description="Generate motor insurance quotes for cars, bikes, EVs, and commercial vehicles. Compare coverage, add-ons, IDV, and premium options online."
        keywords="motor insurance quote, car insurance quote online, bike insurance premium calculator, IDV comparison"
        canonicalPath="/quote"
        schema={[
          createWebPageSchema({
            name: 'Motor Insurance Quote',
            path: '/quote',
            description:
              'Generate and compare motor insurance quotes online for cars, bikes, EVs, and commercial vehicles.'
          }),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Quote', path: '/quote' }
          ]),
          createServiceSchema({
            name: 'Vehicle Insurance Quote Calculator',
            path: '/quote',
            description:
              'Calculate premiums and compare plan benefits for Indian motor insurance policies online.'
          })
        ]}
      />
      
      {/* ProgressBar steps */}
      <QuoteProgress currentStep={activeStep} />

      {/* Step Components framed with slide transitions */}
      <div className="relative overflow-hidden w-full max-w-6xl mx-auto px-4 mt-6">
        <AnimatePresence mode="wait">
          {activeStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -80, opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Step1VehicleSelect
                vehicleType={vehicleType}
                setVehicleType={setVehicleType}
                policyType={policyType}
                setPolicyType={setPolicyType}
                plateNumber={plateNumber}
                setPlateNumber={setPlateNumber}
                selectedState={selectedState}
                setSelectedState={setSelectedState}
                onVehicleAutofilled={handleVehicleAutofilled}
                onNext={() => setActiveStep(2)}
              />
            </motion.div>
          )}

          {activeStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -80, opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Step2VehicleDetails
                vehicleType={vehicleType}
                policyType={policyType}
                brand={brand}
                setBrand={setBrand}
                model={model}
                setModel={setModel}
                variant={variant}
                setVariant={setVariant}
                registrationYear={registrationYear}
                setRegistrationYear={setRegistrationYear}
                fuelType={fuelType}
                setFuelType={setFuelType}
                city={city}
                setCity={setCity}
                adjustedIDV={adjustedIDV}
                setAdjustedIDV={setAdjustedIDV}
                prevInsurer={prevInsurer}
                setPrevInsurer={setPrevInsurer}
                policyExpiryDate={policyExpiryDate}
                setPolicyExpiryDate={setPolicyExpiryDate}
                anyClaimsLastYear={anyClaimsLastYear}
                setAnyClaimsLastYear={setAnyClaimsLastYear}
                ncbPercent={ncbPercent}
                setNcbPercent={setNcbPercent}
                autofilledVehicle={autofilledVehicle}
                onBack={() => setActiveStep(1)}
                onNext={() => setActiveStep(3)}
              />
            </motion.div>
          )}

          {activeStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -80, opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Step3CoverageType
                coverageType={coverageType}
                setCoverageType={setCoverageType}
                showFeatureComparison={showFeatureComparison}
                setShowFeatureComparison={setShowFeatureComparison}
                onBack={() => setActiveStep(2)}
                onNext={() => setActiveStep(4)}
              />
            </motion.div>
          )}

          {activeStep === 4 && (
            <motion.div
              key="step-4"
              initial={{ x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -80, opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Step4Addons
                vehicleType={vehicleType}
                coverageType={coverageType}
                city={city}
                adjustedIDV={adjustedIDV}
                addons={addons}
                setAddons={setAddons}
                onBack={() => setActiveStep(3)}
                onNext={() => setActiveStep(5)}
              />
            </motion.div>
          )}

          {activeStep === 5 && (
            <motion.div
              key="step-5"
              initial={{ x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -80, opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Step5ContactDetails
                contactName={contactName}
                setContactName={setContactName}
                contactPhone={contactPhone}
                setContactPhone={setContactPhone}
                contactEmail={contactEmail}
                setContactEmail={setContactEmail}
                dob={dob}
                setDob={setDob}
                nomineeName={nomineeName}
                setNomineeName={setNomineeName}
                nomineeRelation={nomineeRelation}
                setNomineeRelation={setNomineeRelation}
                deliverEmail={deliverEmail}
                setDeliverEmail={setDeliverEmail}
                deliverWhatsapp={deliverWhatsapp}
                setDeliverWhatsapp={setDeliverWhatsapp}
                deliverPost={deliverPost}
                setDeliverPost={setDeliverPost}
                prefillUser={user}
                onBack={() => setActiveStep(4)}
                onNext={() => setActiveStep(6)}
              />
            </motion.div>
          )}

          {activeStep === 6 && (
            <motion.div
              key="step-6"
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Step6ResultsComparison
                vehicleType={vehicleType}
                coverageType={coverageType}
                plateNumber={plateNumber}
                brand={brand}
                model={model}
                city={city}
                adjustedIDV={adjustedIDV === 0 ? 550000 : adjustedIDV}
                addons={addons}
                contactName={contactName}
                onBack={() => setActiveStep(5)}
                onPlanSelected={handleBuyPlanSelected}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* DETAILED CHECKOUT OVERLAY DIALOG MODAL */}
      <AnimatePresence>
        {checkoutActive && (
          <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-lg border border-slate-100 flex flex-col font-sans"
            >
              {/* Payment phase: processing / idle / success */}
              {payingState === 'success' ? (
                /* SUCCESS CONGRATUALTIONS SCREEN */
                <div className="p-8 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-green-100 border-4 border-green-200 flex items-center justify-center mx-auto text-green-600 animate-bounce">
                    <CheckCircle2 className="w-9 h-9 stroke-[3px]" />
                  </div>
                  
                  <div className="space-y-2">
                    <span className="inline-block bg-green-50 text-green-700 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border border-green-100 animate-pulse">
                      IRDAI Digitally Certified Policy
                    </span>
                    <h3 className="font-black text-[#0A1F5C] text-2xl">Congratulations, {contactName}!</h3>
                    <p className="text-xs text-slate-500 font-semibold max-w-sm mx-auto">
                      Your motor insurance has been successfully dispatched. PDFs have been pushed to your email and WhatsApp contact lines.
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left text-xs font-semibold space-y-3">
                    <div className="flex justify-between items-center text-slate-400">
                      <span>Policy Number:</span>
                      <span className="font-black text-[#0A1F5C] font-mono select-all text-sm bg-blue-50 px-2 py-0.5 rounded border border-blue-100">{newPolicyNo}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Insured Asset:</span>
                      <span className="font-extrabold text-slate-800">{brand} {model} &bull; {plateNumber || 'TBO'}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Premium Settled:</span>
                      <span className="font-black text-slate-800">{formatCurrency(checkoutPlan?.totalPremium || 0)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Coverage Window:</span>
                      <span className="font-bold text-[#16A34A]">Active (1 Year)</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAllFinished}
                    className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-xl font-black text-sm shadow-lg shadow-blue-100 flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>Go to My Personal Dashboard</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                /* SEVERE CHECKOUT GATEWAY */
                <div>
                  {/* Gate header */}
                  <div className="p-5 bg-[#0A1F5C] text-white flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Lock className="w-4.5 h-4.5 text-blue-400" />
                      <div>
                        <h4 className="font-black text-sm tracking-tight">Secured checkout gateway</h4>
                        <p className="text-[10px] text-blue-300">Encrypted with IRDAI compliant 256-bit SSL protocols</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={payingState === 'processing'}
                      onClick={() => setCheckoutActive(false)}
                      className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                    >
                      <X className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  {/* Body content bill, selection & inputs */}
                  <div className="p-6 space-y-5">
                    
                    {/* Bill recap */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between text-xs">
                      <div>
                        <span className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider">Plan Selected</span>
                        <span className="block font-black text-[#0A1F5C] text-sm mt-0.5">{checkoutPlan?.name}</span>
                        <span className="block text-slate-500 font-semibold mt-0.5">IDV supported: {formatCurrency(checkoutPlan?.idv || 0)}</span>
                      </div>
                      <div className="text-right">
                        <span className="block text-slate-400 font-bold uppercase text-[9px] tracking-wider">Premium Due</span>
                        <span className="block font-black text-2xl text-blue-600 font-sans tracking-tight">
                          {formatCurrency(checkoutPlan?.totalPremium || 0)}
                        </span>
                      </div>
                    </div>

                    {payingState === 'processing' ? (
                      /* LOADING STATE */
                      <div className="py-12 flex flex-col items-center justify-center gap-4 text-center">
                        <RefreshCw className="w-10 h-10 text-blue-600 animate-spin" />
                        <div className="space-y-1">
                          <span className="block text-xs font-black text-slate-700 animate-pulse">Contacting bank secure servers...</span>
                          <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Verifying transaction and issuing policy PDF</span>
                        </div>
                      </div>
                    ) : (
                      /* ACTIVE CHANNELS INPUTS FORM */
                      <div className="space-y-4">
                        
                        {/* Tab trigger select paymentMethod */}
                        <div>
                          <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-2">
                            Select Secure Option
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { id: 'offline', name: 'Simulate Offline' },
                              { id: 'upi', name: 'Instant UPI ID' },
                              { id: 'card', name: 'Credit/Debit Card' }
                            ].map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setPaymentMethod(opt.id as any)}
                                className={`py-2 px-1 rounded-xl text-[10px] font-black border transition-all ${
                                  paymentMethod === opt.id
                                    ? 'bg-[#1A3C8F] border-[#1A3C8F] text-white'
                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                {opt.name}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Payment forms conditional */}
                        {paymentMethod === 'offline' && (
                          <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex gap-2.5">
                            <ShieldCheck className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                            <div>
                              <h5 className="font-extrabold text-emerald-800 text-xs">Offline Simulated Settlement</h5>
                              <p className="text-[10px] font-semibold text-emerald-700 leading-normal mt-1">
                                Complete checkouts immediately without entering any real bank credentials. Ideal for direct, private sandbox simulation.
                              </p>
                            </div>
                          </div>
                        )}

                        {paymentMethod === 'upi' && (
                          <div className="space-y-2">
                            <label className="block text-[11px] font-bold text-slate-600">Enter Unified Payments Interface (UPI) ID *</label>
                            <input
                              type="text"
                              value={upiId}
                              onChange={(e) => setUpiId(e.target.value)}
                              className="w-full h-11 px-3 border border-slate-300 rounded-xl font-bold font-sans text-xs focus:ring-1 focus:ring-blue-500"
                              placeholder="sharma@icici"
                            />
                            <p className="text-[9px] text-slate-400 font-semibold">e.g. username@paytm, user@ybl, user@oksbi</p>
                          </div>
                        )}

                        {paymentMethod === 'card' && (
                          <div className="space-y-3">
                            <div>
                              <label className="block text-[11px] font-bold text-slate-600 mb-1">Credit / Debit Card Number *</label>
                              <div className="relative">
                                <CreditCard className="absolute left-3 top-3 w-4.5 h-4.5 text-slate-400" />
                                <input
                                  type="text"
                                  value={cardNo}
                                  onChange={(e) => setCardNo(e.target.value)}
                                  className="w-full h-11 pl-10 pr-3 border border-slate-300 rounded-xl font-bold tracking-widest text-xs focus:ring-1 focus:ring-blue-500"
                                  placeholder="xxxx xxxx xxxx xxxx"
                                />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">Expiry Date *</label>
                                <input
                                  type="text"
                                  value={cardExpiry}
                                  onChange={(e) => setCardExpiry(e.target.value)}
                                  className="w-full h-11 px-3 border border-slate-300 rounded-xl font-black text-center text-xs focus:ring-1 focus:ring-blue-500"
                                  placeholder="MM/YY"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">CVV / CVV2 Security Code *</label>
                                <input
                                  type="password"
                                  value={cardCvv}
                                  maxLength={3}
                                  onChange={(e) => setCardCvv(e.target.value)}
                                  className="w-full h-11 px-3 border border-slate-300 rounded-xl font-black text-center text-xs focus:ring-1 focus:ring-blue-500"
                                  placeholder="***"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Pay Trigger Submission Button */}
                        <button
                          type="button"
                          onClick={handleProcessSimulatedPayment}
                          className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-xl font-black text-xs shadow-lg tracking-wide flex items-center justify-center gap-1.5 transition-all mt-3 focus:outline-none"
                        >
                          <ShieldCheck className="w-4.5 h-4.5" />
                          <span>Simulate Secure Settlement ({formatCurrency(checkoutPlan?.totalPremium || 0)})</span>
                        </button>

                        <div className="bg-slate-100 p-2.5 rounded-lg flex items-center gap-1.5 justify-center border border-slate-200">
                          <Lock className="w-3.5 h-3.5 text-slate-400" />
                          <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wide">
                            256-bit AES Tokenized Secure gateway
                          </span>
                        </div>
                      </div>
                    )}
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
