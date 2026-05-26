/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthLayout } from '../components/layout/AuthLayout';
import { SeoHelper } from '../components/common/SEOHelper';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Eye, 
  EyeOff, 
  Check, 
  ShieldCheck, 
  AlertCircle, 
  Lock,
  ArrowRight,
  Info,
  X 
} from 'lucide-react';

const INDIAN_CITIES = [
  "Mumbai, Maharashtra",
  "Delhi, NCR",
  "Bengaluru, Karnataka",
  "Hyderabad, Telangana",
  "Ahmedabad, Gujarat",
  "Chennai, Tamil Nadu",
  "Kolkata, West Bengal",
  "Pune, Maharashtra",
  "Jaipur, Rajasthan",
  "Lucknow, Uttar Pradesh",
  "Kanpur, Uttar Pradesh",
  "Nagpur, Maharashtra",
  "Indore, Madhya Pradesh",
  "Thane, Maharashtra",
  "Bhopal, Madhya Pradesh",
  "Visakhapatnam, Andhra Pradesh",
  "Pimpri-Chinchwad, Maharashtra",
  "Patna, Bihar",
  "Vadodara, Gujarat",
  "Ghaziabad, Uttar Pradesh"
];

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  // Form Field States
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [citySearch, setCitySearch] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [selectedVehicles, setSelectedVehicles] = useState<string[]>([]);
  
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Checks & Permissions
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [whatsappConsent, setWhatsappConsent] = useState(true);

  // Real-time Errors Touch State
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLocating, setIsLocating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Legal Modal States
  const [activeModal, setActiveModal] = useState<'terms' | 'privacy' | null>(null);

  // Validate Field Functions
  const validateName = (val: string) => {
    if (!val) return "Please enter your valid full name";
    if (val.trim().length < 2) return "Please enter your valid full name";
    if (/\d/.test(val)) return "Please enter your valid full name";
    return "";
  };

  const validateMobile = (val: string) => {
    if (!val) return "Please enter a valid Indian mobile number";
    const cleaned = val.replace(/\D/g, '');
    if (cleaned.length !== 10) return "Please enter a valid Indian mobile number";
    if (!/^[6-9]/.test(cleaned)) return "Please enter a valid Indian mobile number";
    return "";
  };

  const validateEmail = (val: string) => {
    if (!val) return "Please enter a valid email address";
    const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!pattern.test(val)) return "Please enter a valid email address";
    return "";
  };

  const validateCity = (val: string) => {
    if (!val) return "Please pick a city from the list";
    return "";
  };

  // Password Rules Checked Status
  const ruleLen = password.length >= 8;
  const ruleUpper = /[A-Z]/.test(password);
  const ruleNum = /\d/.test(password);
  const ruleSpecial = /[`!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);

  const getPasswordStrength = () => {
    let score = 0;
    if (ruleLen) score++;
    if (ruleUpper) score++;
    if (ruleNum) score++;
    if (ruleSpecial) score++;

    if (score === 0) return { label: "No Password Enter", color: "bg-slate-200" };
    if (score === 1) return { label: "Weak", color: "bg-red-500 w-1/4" };
    if (score === 2) return { label: "Fair", color: "bg-amber-400 w-2/4" };
    if (score === 3) return { label: "Strong", color: "bg-[#1A3C8F] w-3/4" };
    return { label: "Very Strong", color: "bg-emerald-500 w-full" };
  };

  const pStrength = getPasswordStrength();

  // Run validation on hooks for instant error feedback
  useEffect(() => {
    const nextErrors: Record<string, string> = {};
    if (touched.name) nextErrors.name = validateName(fullName);
    if (touched.mobile) nextErrors.mobile = validateMobile(mobileNumber);
    if (touched.email) nextErrors.email = validateEmail(email);
    if (touched.city) nextErrors.city = validateCity(selectedCity);
    
    if (touched.password) {
      if (!password) {
        nextErrors.password = "Password is required";
      } else if (!ruleLen || !ruleUpper || !ruleNum || !ruleSpecial) {
        nextErrors.password = "Requirements not satisfied";
      }
    }

    if (touched.confirmPassword) {
      if (!confirmPassword) {
        nextErrors.confirmPassword = "Confirm your password";
      } else if (confirmPassword !== password) {
        nextErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(nextErrors);
  }, [fullName, mobileNumber, email, selectedCity, password, confirmPassword, touched]);

  // Vehicle Option toggling
  const handleVehicleToggle = (type: string) => {
    if (selectedVehicles.includes(type)) {
      setSelectedVehicles(selectedVehicles.filter(t => t !== type));
    } else {
      setSelectedVehicles([...selectedVehicles, type]);
    }
  };

  // Auto detect location simulation
  const handleDetectLocation = () => {
    setIsLocating(true);
    setTimeout(() => {
      setSelectedCity("Pune, Maharashtra");
      setCitySearch("Pune, Maharashtra");
      setIsLocating(false);
      // Touch field
      setTouched(prev => ({ ...prev, city: true }));
    }, 1200);
  };

  // Submit trigger
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    // Mark all as touched
    const allTouched = {
      name: true,
      mobile: true,
      email: true,
      city: true,
      password: true,
      confirmPassword: true
    };
    setTouched(allTouched);

    // Deep fresh validation
    const eName = validateName(fullName);
    const eMobile = validateMobile(mobileNumber);
    const eEmail = validateEmail(email);
    const eCity = validateCity(selectedCity);
    const ePass = (!password || !ruleLen || !ruleUpper || !ruleNum || !ruleSpecial) ? "Password invalid" : "";
    const eConf = (confirmPassword !== password) ? "Passwords mismatch" : "";

    if (eName || eMobile || eEmail || eCity || ePass || eConf) {
      // Find first error
      const firstErrorKey = eName ? 'name' : eMobile ? 'mobile' : eEmail ? 'email' : eCity ? 'city' : ePass ? 'password' : 'confirmPassword';
      const el = document.getElementById(`register-${firstErrorKey}`);
      el?.focus();
      setSubmitError("❌ Please fix all errors before continuing");
      return;
    }

    if (!agreeTerms) {
      setSubmitError("❌ You must agree to the Terms & Conditions to register.");
      return;
    }

    // Trigger loader dispatching OTP to verify page
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // Navigate to /verify-email passing parameters to render premium experience
      navigate(`/verify-email?email=${encodeURIComponent(email)}&name=${encodeURIComponent(fullName)}&phone=${encodeURIComponent(mobileNumber)}`);
    }, 1800);
  };

  // Click city match helper
  const filteredCities = citySearch.trim() === "" 
    ? INDIAN_CITIES 
    : INDIAN_CITIES.filter(c => c.toLowerCase().includes(citySearch.toLowerCase()));

  return (
    <AuthLayout>
      <SeoHelper
        title="Create Customer Account"
        description="Register for your Aditya Motor Insurance Services customer account."
        canonicalPath="/register"
        robots="noindex, nofollow"
      />
      <div className="space-y-6 select-none relative">
        
        {/* Header content */}
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-black font-poppins text-[#0A1F5C] tracking-tight">
            Create Your Account
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
            Join 50,000+ insured Indians. Free. Instant.
          </p>
        </div>

        {/* Global form message */}
        {submitError && (
          <div className="bg-red-50 text-[#DC2626] border border-red-100 p-4 rounded-xl text-xs font-bold flex items-start gap-2.5 animate-[shake_0.4s_ease-in-out_1]">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <p className="leading-tight">{submitError}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 font-sans text-left">
          
          {/* FIELD 1: FULL NAME */}
          <div className="space-y-1">
            <label className="block text-[10px] font-black uppercase tracking-wider text-[#0A1F5C]">
              Full Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                <User className="w-4 h-4" />
              </span>
              <input
                id="register-name"
                type="text"
                required
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onBlur={() => setTouched(prev => ({ ...prev, name: true }))}
                className={`w-full bg-slate-50/50 border-2 rounded-xl p-2.5 pl-10 text-xs font-semibold text-[#0A1F5C] focus:outline-none focus:bg-white transition-all ${
                  touched.name && errors.name 
                    ? 'border-red-500 focus:border-red-500 animate-[shake_0.32s_ease-in-out]' 
                    : touched.name && !errors.name 
                      ? 'border-emerald-300 focus:border-emerald-400' 
                      : 'border-slate-200/80 focus:border-[#1A3C8F]'
                }`}
              />
              {touched.name && errors.name && (
                <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-red-500">
                  <AlertCircle className="w-4 h-4" />
                </span>
              )}
            </div>
            {touched.name && errors.name && (
              <p className="text-[10px] text-red-600 font-bold flex items-center gap-1 mt-0.5">
                <span>❌</span> {errors.name}
              </p>
            )}
          </div>

          {/* TWO COLUMNS Row: Mobile Number & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* FIELD 2: MOBILE NUMBER */}
            <div className="space-y-1">
              <label className="block text-[10px] font-black uppercase tracking-wider text-[#0A1F5C]">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <div className="relative flex">
                {/* Simulated +91 static flag bracket */}
                <div className="flex items-center gap-1 px-2.5 bg-slate-100 border-2 border-r-0 border-slate-200/80 rounded-l-xl text-xxs font-black text-slate-500 select-none">
                  <span className="text-base leading-none">🇮🇳</span>
                  <span>+91</span>
                </div>
                
                <input
                  id="register-mobile"
                  type="tel"
                  required
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                  onBlur={() => setTouched(prev => ({ ...prev, mobile: true }))}
                  className={`w-full bg-slate-50/50 border-2 rounded-r-xl p-2.5 text-xs font-mono font-bold text-[#0A1F5C] focus:outline-none focus:bg-white transition-all ${
                    touched.mobile && errors.mobile
                      ? 'border-red-500 focus:border-red-500 animate-[shake_0.32s_ease-in-out]'
                      : touched.mobile && !errors.mobile
                        ? 'border-emerald-300 focus:border-emerald-400'
                        : 'border-slate-200/80 focus:border-[#1A3C8F]'
                  }`}
                />
              </div>
              {touched.mobile && errors.mobile && (
                <p className="text-[10px] text-red-600 font-bold flex items-center gap-1 mt-0.5">
                  <span>❌</span> {errors.mobile}
                </p>
              )}
            </div>

            {/* FIELD 3: EMAIL ADDRESS */}
            <div className="space-y-1">
              <label className="block text-[10px] font-black uppercase tracking-wider text-[#0A1F5C]">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  id="register-email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setTouched(prev => ({ ...prev, email: true }))}
                  className={`w-full bg-slate-50/50 border-2 rounded-xl p-2.5 pl-10 text-xs font-semibold text-[#0A1F5C] focus:outline-none focus:bg-white transition-all ${
                    touched.email && errors.email
                      ? 'border-red-500 focus:border-red-500 animate-[shake_0.32s_ease-in-out]'
                      : touched.email && !errors.email
                        ? 'border-emerald-300 focus:border-emerald-400'
                        : 'border-slate-200/80 focus:border-[#1A3C8F]'
                  }`}
                />
              </div>
              {touched.email && errors.email ? (
                <p className="text-[10px] text-red-600 font-bold flex items-center gap-1 mt-0.5">
                  <span>❌</span> {errors.email}
                </p>
              ) : (
                <p className="text-[9px] text-slate-400 font-bold mt-0.5 flex items-center gap-1">
                  <span>📧</span> We'll send OTP to verify this email
                </p>
              )}
            </div>

          </div>

          {/* FIELD 4: CITY SEARCHABLE */}
          <div className="space-y-1 relative">
            <label className="block text-[10px] font-black uppercase tracking-wider text-[#0A1F5C]">
              City *
            </label>
            <div className="relative flex gap-2">
              <div className="relative flex-1">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                  <MapPin className="w-4 h-4" />
                </span>
                <input
                  id="register-city"
                  type="text"
                  required
                  placeholder="Type to search city, state..."
                  value={citySearch}
                  onFocus={() => setCityDropdownOpen(true)}
                  onChange={(e) => {
                    setCitySearch(e.target.value);
                    setCityDropdownOpen(true);
                  }}
                  onBlur={() => {
                    setTimeout(() => {
                      setCityDropdownOpen(false);
                      setTouched(prev => ({ ...prev, city: true }));
                    }, 200);
                  }}
                  className={`w-full bg-slate-50/50 border-2 rounded-xl p-2.5 pl-10 text-xs font-semibold text-[#0A1F5C] focus:outline-none focus:bg-white transition-all ${
                    touched.city && errors.city
                      ? 'border-red-500 focus:border-red-500'
                      : touched.city && !errors.city && selectedCity
                        ? 'border-emerald-300 focus:border-emerald-400'
                        : 'border-slate-200/80 focus:border-[#1A3C8F]'
                  }`}
                />
              </div>
              
              <button
                type="button"
                onClick={handleDetectLocation}
                disabled={isLocating}
                className="px-3 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-xl text-[#1A3C8F] flex items-center justify-center transition-all cursor-pointer text-xs font-black shrink-0 active:scale-95 disabled:opacity-50"
                title="Detect my current location with live telemetry"
              >
                {isLocating ? (
                  <span className="w-4 h-4 border-2 border-t-transparent border-[#1A3C8F] rounded-full animate-spin" />
                ) : (
                  <span>📍 Auto</span>
                )}
              </button>
            </div>

            {/* Simulated dropdown */}
            {cityDropdownOpen && filteredCities.length > 0 && (
              <ul className="absolute z-[100] left-0 right-0 mt-1 max-h-40 overflow-y-auto bg-white border border-slate-200 shadow-xl rounded-xl text-xxs sm:text-xs">
                {filteredCities.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onMouseDown={() => {
                        setSelectedCity(item);
                        setCitySearch(item);
                        setCityDropdownOpen(false);
                      }}
                      className="w-full text-left font-semibold px-4 py-2 hover:bg-[#F8FAFF] text-[#0A1F5C] cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {touched.city && errors.city && (
              <p className="text-[10px] text-red-600 font-bold flex items-center gap-1 mt-0.5">
                <span>❌</span> {errors.city}
              </p>
            )}
          </div>

          {/* FIELD 5: VEHICLE TYPE Optional checkboxes */}
          <div className="space-y-2 bg-slate-50/50 p-3 rounded-2xl border border-slate-100">
            <label className="block text-[9px] font-black uppercase tracking-wider text-[#0A1F5C]">
              Vehicle Type Interested in (Optional, can skip)
            </label>
            <div className="flex gap-4">
              {['Car', 'Two Wheeler', 'Commercial'].map((type) => {
                const checked = selectedVehicles.includes(type);
                return (
                  <label key={type} className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleVehicleToggle(type)}
                      className="w-4 h-4 text-[#1A3C8F] border-slate-300 rounded focus:ring-[#1A3C8F] accent-[#1A3C8F] pointer-events-auto cursor-pointer"
                    />
                    <span className="text-xs font-bold text-slate-700">{type}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* FIELD 6: COMPREHENSIVE PASSWORD */}
          <div className="space-y-1">
            <label className="block text-[10px] font-black uppercase tracking-wider text-[#0A1F5C]">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                required
                placeholder="Choose registration password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => setTouched(prev => ({ ...prev, password: true }))}
                className={`w-full bg-slate-50/50 border-2 rounded-xl p-2.5 pl-10 pr-10 text-xs font-semibold text-[#0A1F5C] focus:outline-none focus:bg-white transition-all ${
                  touched.password && errors.password
                    ? 'border-red-400 focus:border-red-400'
                    : touched.password && !errors.password && password
                      ? 'border-emerald-300 focus:border-emerald-400'
                      : 'border-slate-200/80 focus:border-[#1A3C8F]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* strength meter strip */}
            {password && (
              <div className="space-y-1.5 pt-1.5">
                <div className="flex justify-between items-center text-[10px] font-black">
                  <span className="text-slate-400 font-semibold">Password Strength:</span>
                  <span className={
                    pStrength.label === "Weak" ? "text-red-500" :
                    pStrength.label === "Fair" ? "text-amber-500" :
                    pStrength.label === "Strong" ? "text-blue-500" : "text-emerald-500"
                  }>
                    {pStrength.label}
                  </span>
                </div>
                {/* Visual bar container */}
                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-300 ${pStrength.color}`} />
                </div>
              </div>
            )}

            {/* checklist validator */}
            <div className="p-3 bg-slate-50/50 border border-slate-100 rounded-xl space-y-1.5 text-xxs sm:text-xs">
              <p className="font-extrabold text-[10px] text-slate-500 uppercase tracking-widest pb-0.5 border-b border-dashed border-slate-200">
                Security Checklist Requirements
              </p>
              
              <div className="grid grid-cols-2 gap-x-2 gap-y-1 font-semibold">
                <div className="flex items-center gap-1.5">
                  <span className={ruleLen ? "text-emerald-500" : "text-slate-300"}>
                    {ruleLen ? "✓" : "○"}
                  </span>
                  <span className={ruleLen ? "text-[#0A1F5C]" : "text-slate-400"}>8+ characters</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className={ruleUpper ? "text-emerald-500" : "text-slate-300"}>
                    {ruleUpper ? "✓" : "○"}
                  </span>
                  <span className={ruleUpper ? "text-[#0A1F5C]" : "text-slate-400"}>One uppercase letter</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className={ruleNum ? "text-emerald-500" : "text-slate-300"}>
                    {ruleNum ? "✓" : "○"}
                  </span>
                  <span className={ruleNum ? "text-[#0A1F5C]" : "text-slate-400"}>One number</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className={ruleSpecial ? "text-emerald-500" : "text-slate-300"}>
                    {ruleSpecial ? "✓" : "○"}
                  </span>
                  <span className={ruleSpecial ? "text-[#0A1F5C]" : "text-slate-400"}>One special char</span>
                </div>
              </div>

            </div>
          </div>

          {/* FIELD 7: CONFIRM PASSWORD */}
          <div className="space-y-1">
            <label className="block text-[10px] font-black uppercase tracking-wider text-[#0A1F5C]">
              Confirm Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="register-confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                required
                placeholder="Retype password to confirm match"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => setTouched(prev => ({ ...prev, confirmPassword: true }))}
                className={`w-full bg-slate-50/50 border-2 rounded-xl p-2.5 pl-10 pr-10 text-xs font-semibold text-[#0A1F5C] focus:outline-none focus:bg-white transition-all ${
                  touched.confirmPassword && errors.confirmPassword
                    ? 'border-red-400 focus:border-red-400'
                    : touched.confirmPassword && !errors.confirmPassword && confirmPassword
                      ? 'border-emerald-300 focus:border-emerald-400 animate-[bounce-short_0.35s_1]'
                      : 'border-slate-200/80 focus:border-[#1A3C8F]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>

              {touched.confirmPassword && !errors.confirmPassword && confirmPassword && (
                <span className="absolute inset-y-0 right-10 pr-2.5 flex items-center text-emerald-500" title="Passwords Match!">
                  <Check className="w-4.5 h-4.5 stroke-[3px]" />
                </span>
              )}
            </div>
            {touched.confirmPassword && errors.confirmPassword && (
              <p className="text-[10px] text-red-600 font-bold flex items-center gap-1 mt-0.5">
                <span>❌</span> {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* CHECKBOXES AND POLICIES */}
          <div className="space-y-2.5 pt-1.5 select-none text-left">
            
            {/* T&C Checkbox */}
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={agreeTerms}
                onChange={() => setAgreeTerms(!agreeTerms)}
                className="w-4.5 h-4.5 text-[#1A3C8F] border-slate-300 rounded focus:ring-[#1A3C8F] accent-[#1A3C8F] mt-0.5 cursor-pointer"
              />
              <span className="text-xxs sm:text-xs text-slate-600 font-semibold leading-relaxed">
                I agree to the 
                <button 
                  type="button" 
                  onClick={() => setActiveModal('terms')} 
                  className="mx-1 text-[#1A3C8F] hover:underline font-black outline-none"
                >
                  Terms & Conditions
                </button> 
                and 
                <button 
                  type="button" 
                  onClick={() => setActiveModal('privacy')} 
                  className="mx-1 text-[#1A3C8F] hover:underline font-black outline-none"
                >
                  Privacy Policy
                </button>
              </span>
            </label>

            {/* WhatsApp Consent Option */}
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={whatsappConsent}
                onChange={() => setWhatsappConsent(!whatsappConsent)}
                className="w-4.5 h-4.5 text-[#1A3C8F] border-slate-300 rounded focus:ring-[#1A3C8F] accent-[#1A3C8F] mt-0.5 cursor-pointer"
              />
              <span className="text-xxs sm:text-xs text-slate-500 font-semibold leading-relaxed">
                I strongly consent to receive secure policy status prompts, reminders, and OTP alerts via WhatsApp & SMS. (Recommended)
              </span>
            </label>

          </div>

          {/* MAIN ACTIONS SUBMIT */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 premium-gradient hover:premium-gradient-hover text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg hover:shadow-blue-300/40 transition-all select-none cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-75"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin shrink-0" />
                <span>Sending OTP to your email...</span>
              </>
            ) : (
              <>
                <span>Create Account & Verify Email</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

        </form>

        {/* Divider code */}
        <div className="relative py-2 select-none">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center text-xs font-black">
            <span className="bg-white px-3 text-slate-400 uppercase tracking-widest text-[9px]">
              OR sign in with
            </span>
          </div>
        </div>

        {/* Social Authentication options */}
        <div className="grid grid-cols-2 gap-3 pb-2 select-none">
          
          {/* Continue with Google */}
          <button
            type="button"
            onClick={() => handleDetectLocation()}
            className="bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200/80 hover:border-slate-300 font-extrabold text-xs py-3.5 px-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            {/* Simple Crisp SVG Google Icons */}
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5.04c1.62 0 3.08.56 4.22 1.65l3.16-3.16c-1.92-1.79-4.44-2.88-7.38-2.88C7.54.65 3.73 3.23 1.83 6.94l3.78 2.93c.91-2.73 3.47-4.83 6.39-4.83z" />
              <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.34h-11.29v4.51h6.46c-.28 1.48-1.11 2.73-2.37 3.58l3.7 2.87c2.16-1.99 3.7-4.92 3.7-8.62z" fillRule="evenodd" />
              <path fill="#FBBC05" d="M5.61 14.77c-.24-.72-.38-1.49-.38-2.3s.14-1.58.38-2.3l-3.78-2.93C.68 9.07 0 10.45 0 12s.68 2.93 1.83 4.7l3.78-2.93z" fillRule="evenodd" />
              <path fill="#34A853" d="M12 23.35c3.24 0 5.96-1.08 7.95-2.93l-3.7-2.87c-1.03.69-2.34 1.1-4.25 1.1-2.92 0-5.48-2.1-6.39-4.83l-3.78 2.93c1.9 3.71 5.71 6.6 10.17 6.6z" />
            </svg>
            <span>Google</span>
          </button>

          {/* Continue with WhatsApp signup */}
          <a
            href="https://wa.me/919876543210?text=Please%20verify%20my%20Aditya%20Motor%20Insurance%20Registration"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#128C7E] hover:bg-[#075e54] text-white font-extrabold text-xs py-3.5 px-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.01 14.069.99 11.5 1c-5.441 0-9.87 4.372-9.874 9.802-.001 1.73.469 3.414 1.36 4.916l-.993 3.629 3.737-.978zm11.574-6.853c-.305-.152-1.798-.882-2.077-.983-.279-.101-.483-.152-.686.152-.202.304-.785.983-.961 1.185-.177.202-.354.227-.659.076-2.508-1.229-4.135-2.731-4.789-3.86-.177-.305-.019-.47.133-.621.137-.136.305-.354.457-.532.152-.177.202-.304.304-.506.101-.202.051-.38-.025-.532-.076-.152-.686-1.646-.94-2.254-.247-.591-.5-.51-.686-.519-.177-.009-.38-.013-.583-.013-.203 0-.533.076-.812.38-.279.304-1.066 1.039-1.066 2.533s1.091 2.938 1.243 3.141c.152.202 2.147 3.253 5.202 4.544.726.307 1.293.49 1.735.63.73.23 1.391.198 1.916.12.584-.087 1.798-.731 2.052-1.402.253-.671.253-1.242.177-1.353-.076-.111-.278-.18-.583-.341z" />
            </svg>
            <span>WhatsApp</span>
          </a>

        </div>

        {/* Footer Toggles */}
        <div className="text-center font-sans">
          <p className="text-xs text-slate-400 font-semibold">
            Already have an account?{' '}
            <Link to="/login" className="text-[#1A3C8F] hover:underline font-extrabold focus:outline-none">
              Login here
            </Link>
          </p>
        </div>

        {/* Trust Badging explicitly requested */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-1 text-[10px] text-slate-400 font-bold uppercase select-none">
          <span>🛡️ Your data is 256-bit safe with us. We never share personal info.</span>
        </div>

      </div>

      {/* MODAL POPUPS FOR TERMS / PRIVACY */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/50 z-[2000] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full max-h-[80vh] overflow-y-auto space-y-6 relative border border-slate-100 shadow-2xl animate-[zoom-in_0.22s_ease-out_1]">
            
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full bg-slate-100 hover:bg-slate-200"
            >
              <X className="w-4 h-4" />
            </button>

            {activeModal === 'terms' ? (
              <div className="space-y-4 text-left">
                <h3 className="text-lg font-black font-poppins text-[#0A1F5C]">
                  Terms & Conditions of Aditya Motor Block
                </h3>
                <div className="text-xs text-slate-500 font-semibold space-y-3 leading-relaxed">
                  <p>
                    Welcome to Aditya Motor Insurance Services. By searching and comparing plans on this layout interface, you consent to our simulated policy solicitation model as a mock broker entity licensed under license Reg No. 982.
                  </p>
                  <p>
                    All values and registration records generated through VAHAN checks on vehicle plates are mock representations simulated for evaluating visual quality, accuracy of calculation limits, and instant user interaction speeds.
                  </p>
                  <p>
                    We retain full copy rights on layout parameters and UI elements. By registering, you agree that we are a broker intermediate, and do not directly hold policy risk claims except as a client comparisons funnel.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-left">
                <h3 className="text-lg font-black font-poppins text-[#0A1F5C]">
                  Privacy Policy & Telemetry Security
                </h3>
                <div className="text-xs text-slate-500 font-semibold space-y-3 leading-relaxed">
                  <p>
                    At Aditya Motor, we are fully committed to protecting your personal information. Under secure IRDAI guidelines, your full name, email, and mobile digits are strictly kept locally in secure client storage vaults.
                  </p>
                  <p>
                    We do not share your demographic details, vehicle checks history, nor telemetry coordinates with third-party listing directories. If you consent to WhatsApp alerts, checkout notifications are securely routed with 256-bit encryption blocks.
                  </p>
                  <p>
                    You can unsubscribe from secure reminders at any point by accessing your personal dashboard with 1-click controls.
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={() => setActiveModal(null)}
              className="w-full py-2 bg-[#1A3C8F] text-white text-xs font-bold rounded-xl"
            >
              I Understand & Agree
            </button>
            
          </div>
        </div>
      )}

    </AuthLayout>
  );
};
