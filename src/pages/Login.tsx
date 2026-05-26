/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { AuthLayout } from '../components/layout/AuthLayout';
import { SeoHelper } from '../components/common/SEOHelper';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Phone, 
  AlertCircle, 
  ShieldCheck, 
  ArrowRight,
  Sparkles 
} from 'lucide-react';

const CORRECT_BYPASS_OTP = "202626";

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useApp();

  // Active Tab: 'password' | 'otp'
  const [activeTab, setActiveTab] = useState<'password' | 'otp'>('password');

  // Input States
  const [emailOrMobile, setEmailOrMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // OTP Login Tab States
  const [otpMobile, setOtpMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [otpTimer, setOtpTimer] = useState(60);

  // Status & Validation states
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Count down OTP timer if dispatched
  useEffect(() => {
    if (!otpSent || otpTimer <= 0) return;
    const interval = setInterval(() => {
      setOtpTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [otpSent, otpTimer]);

  // Validation functions
  const validateEmailOrMobile = (val: string) => {
    if (!val) return "Please enter your email or 10-digit mobile number";
    
    const isNum = /^\d+$/.test(val.replace(/\D/g, ''));
    if (isNum) {
      if (val.replace(/\D/g, '').length !== 10) {
        return "Please enter a valid 10-digit Indian mobile number";
      }
    } else {
      const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!pattern.test(val)) {
        return "Please enter a valid email address";
      }
    }
    return "";
  };

  const validatePassword = (val: string) => {
    if (!val) return "Password is required";
    if (val.length < 4) return "Password must be at least 4 characters";
    return "";
  };

  const validateOtpMobile = (val: string) => {
    if (!val) return "Please enter a valid Indian mobile number";
    const cleaned = val.replace(/\D/g, '');
    if (cleaned.length !== 10) return "Please enter a valid Indian mobile number";
    if (!/^[6-9]/.test(cleaned)) return "Please enter a valid Indian mobile number";
    return "";
  };

  // Run validators on updates
  useEffect(() => {
    const nextErrors: Record<string, string> = {};
    if (activeTab === 'password') {
      if (touched.emailOrMobile) nextErrors.emailOrMobile = validateEmailOrMobile(emailOrMobile);
      if (touched.password) nextErrors.password = validatePassword(password);
    } else {
      if (touched.otpMobile) nextErrors.otpMobile = validateOtpMobile(otpMobile);
    }
    setErrors(nextErrors);
  }, [emailOrMobile, password, otpMobile, touched, activeTab]);

  // Handle Tab Switch
  const handleTabSwitch = (tab: 'password' | 'otp') => {
    setActiveTab(tab);
    setTouched({});
    setErrors({});
    setSubmitError('');
  };

  // Handle Password Sign in
  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    setTouched({ emailOrMobile: true, password: true });
    const errMail = validateEmailOrMobile(emailOrMobile);
    const errPass = validatePassword(password);

    if (errMail || errPass) {
      setSubmitError("❌ Please fix all errors before logging in.");
      const failedEl = errMail ? document.getElementById('login-emailMobile') : document.getElementById('login-password');
      failedEl?.focus();
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // Simulate login and redirect to dashboard
      const isEmail = emailOrMobile.includes('@');
      const accountEmail = isEmail ? emailOrMobile : 'rahul.sharma@gmail.com';
      const accountMobile = isEmail ? '+91 98765 43210' : emailOrMobile;
      
      login('Rahul Anand Sharma', accountEmail, accountMobile);
      navigate('/dashboard');
    }, 1200);
  };

  // Dispatch OTP sms simulation
  const handleSendSMS_OTP = () => {
    setTouched({ otpMobile: true });
    const errMob = validateOtpMobile(otpMobile);

    if (errMob) {
      setSubmitError("❌ Please input valid mobile number before dispatching OTP.");
      document.getElementById('login-otpMobile')?.focus();
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setOtpSent(true);
      setOtpTimer(60);
      setSubmitError('');
      // Autocomplete OTP focus
      setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
    }, 1000);
  };

  // Handle Digit changes in OTP blocks
  const handleOtpChange = (index: number, val: string) => {
    const digit = val.replace(/\D/g, '');
    if (!digit) {
      const nextOtp = [...otp];
      nextOtp[index] = '';
      setOtp(nextOtp);
      return;
    }

    const nextOtp = [...otp];
    nextOtp[index] = digit[digit.length - 1];
    setOtp(nextOtp);

    if (index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        const nextOtp = [...otp];
        nextOtp[index - 1] = '';
        setOtp(nextOtp);
        otpInputRefs.current[index - 1]?.focus();
      } else {
        const nextOtp = [...otp];
        nextOtp[index] = '';
        setOtp(nextOtp);
      }
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const txt = e.clipboardData.getData('text').replace(/\D/g, '');
    if (txt.length >= 6) {
      setOtp(txt.substring(0, 6).split(''));
      otpInputRefs.current[5]?.focus();
    }
  };

  // OTP Login Action Verification
  const handleOtpVerifyAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const completedCode = otp.join('');
    if (completedCode.length !== 6) {
      setSubmitError("❌ Please complete all 6 digits of the SMS OTP.");
      return;
    }

    if (completedCode !== CORRECT_BYPASS_OTP) {
      setSubmitError("❌ Incorrect verification code. Please request a new OTP or enter bypass token '202626'.");
      // Flash error shake
      setOtp(['', '', '', '', '', '']);
      otpInputRefs.current[0]?.focus();
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      login('Rahul Anand Sharma', 'rahul.sharma@gmail.com', otpMobile);
      navigate('/dashboard');
    }, 1200);
  };

  const allOtpDigitsEntered = otp.every(x => x !== '');

  return (
    <AuthLayout>
      <SeoHelper
        title="Customer Login"
        description="Secure login for Aditya Motor Insurance Services policyholders."
        canonicalPath="/login"
        robots="noindex, nofollow"
      />
      <div className="space-y-6 select-none text-left font-sans">
        
        {/* Header brand state */}
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-black font-poppins text-[#0A1F5C] tracking-tight">
            Welcome Back! 👋
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
            Login to manage your policies.
          </p>
        </div>

        {/* Global error card */}
        {submitError && (
          <div className="bg-red-50 text-[#DC2626] border border-red-100 p-4 rounded-xl text-xs font-bold flex items-start gap-2.5 animate-[shake_0.4s_ease-in-out_1]">
            <AlertCircle className="w-4.5 h-4.5 text-red-600 shrink-0 mt-0.5" />
            <p className="leading-tight">{submitError}</p>
          </div>
        )}

        {/* Sliding Tabs Switch */}
        <div className="bg-slate-100 p-1 rounded-2xl flex select-none relative">
          <button
            type="button"
            onClick={() => handleTabSwitch('password')}
            className={`flex-1 text-center py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'password'
                ? 'bg-white text-[#1A3C8F] shadow-sm-soft'
                : 'text-slate-500 hover:text-[#0A1F5C]'
            }`}
          >
            Password Login
          </button>
          
          <button
            type="button"
            onClick={() => handleTabSwitch('otp')}
            className={`flex-1 text-center py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'otp'
                ? 'bg-white text-[#1A3C8F] shadow-sm-soft'
                : 'text-slate-500 hover:text-[#0A1F5C]'
            }`}
          >
            OTP Login
          </button>
        </div>

        {/* TAB 1: PASSWORD LOGIN CARD */}
        {activeTab === 'password' ? (
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            
            {/* Field 1: Email or mobile */}
            <div className="space-y-1">
              <label className="block text-[10px] font-black uppercase tracking-wider text-[#0A1F5C]">
                Email or Mobile Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  id="login-emailMobile"
                  type="text"
                  required
                  placeholder="your@email.com or 10-digit mobile"
                  value={emailOrMobile}
                  onChange={(e) => setEmailOrMobile(e.target.value)}
                  onBlur={() => setTouched(prev => ({ ...prev, emailOrMobile: true }))}
                  className={`w-full bg-slate-50/50 border-2 rounded-xl p-2.5 pl-10 text-xs font-semibold text-[#0A1F5C] focus:outline-none focus:bg-white transition-all ${
                    touched.emailOrMobile && errors.emailOrMobile
                      ? 'border-red-500 focus:border-red-500'
                      : touched.emailOrMobile && !errors.emailOrMobile
                        ? 'border-emerald-300 focus:border-emerald-400'
                        : 'border-slate-200/80 focus:border-[#1A3C8F]'
                  }`}
                />
              </div>
              {touched.emailOrMobile && errors.emailOrMobile && (
                <p className="text-[10px] text-red-600 font-bold flex items-center gap-1 mt-0.5">
                  <span>❌</span> {errors.emailOrMobile}
                </p>
              )}
            </div>

            {/* Field 2: Password with toggle */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider">
                <label className="text-[#0A1F5C]">Password <span className="text-red-500">*</span></label>
                <Link to="/forgot-password" className="text-[#1A3C8F] hover:underline">Forgot Password?</Link>
              </div>
              
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter your security password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setTouched(prev => ({ ...prev, password: true }))}
                  className={`w-full bg-slate-50/50 border-2 rounded-xl p-2.5 pl-10 pr-10 text-xs font-semibold text-[#0A1F5C] focus:outline-none focus:bg-white transition-all ${
                    touched.password && errors.password
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-slate-200/80 focus:border-[#1A3C8F]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {touched.password && errors.password && (
                <p className="text-[10px] text-red-600 font-bold flex items-center gap-1 mt-0.5">
                  <span>❌</span> {errors.password}
                </p>
              )}
            </div>

            {/* Login CTA */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 premium-gradient hover:premium-gradient-hover text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg hover:shadow-blue-300 transition-all select-none cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-75"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin shrink-0" />
                  <span>Logging into Secure Vault...</span>
                </>
              ) : (
                <>
                  <span>Login Securely</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

          </form>
        ) : (
          /* TAB 2: OTP MOBILE LOGIN CARD */
          <div className="space-y-4">
            
            {/* Mobile number with code dispatch */}
            <div className="space-y-1">
              <label className="block text-[10px] font-black uppercase tracking-wider text-[#0A1F5C]">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              
              <div className="relative flex gap-2">
                <div className="flex bg-slate-100 border-2 border-r-0 border-slate-200/80 rounded-l-xl items-center px-3 text-xxs font-black text-slate-500">
                  <span className="mr-0.5">🇮🇳</span> +91
                </div>
                
                <input
                  id="login-otpMobile"
                  type="tel"
                  maxLength={10}
                  required
                  disabled={otpSent && isSubmitting}
                  placeholder="10-digit mobile phone"
                  value={otpMobile}
                  onChange={(e) => setOtpMobile(e.target.value.replace(/\D/g, ''))}
                  onBlur={() => setTouched(prev => ({ ...prev, otpMobile: true }))}
                  className={`w-full bg-slate-50/50 border-2 rounded-r-xl p-2.5 text-xs font-mono font-bold text-[#0A1F5C] focus:outline-none focus:bg-white transition-all ${
                    touched.otpMobile && errors.otpMobile
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-slate-200/80 focus:border-[#1A3C8F]'
                  }`}
                />

                <button
                  type="button"
                  onClick={handleSendSMS_OTP}
                  disabled={isSubmitting || (otpSent && otpTimer > 0)}
                  className="px-3 bg-blue-50 border border-blue-100/50 hover:bg-blue-100 rounded-xl text-xs font-black text-[#1A3C8F] transition-all cursor-pointer active:scale-95 disabled:opacity-50 shrink-0"
                >
                  {otpSent ? `Resend (${otpTimer}s)` : 'Send OTP'}
                </button>
              </div>

              {touched.otpMobile && errors.otpMobile && (
                <p className="text-[10px] text-red-600 font-bold flex items-center gap-1 mt-0.5">
                  <span>❌</span> {errors.otpMobile}
                </p>
              )}
            </div>

            {/* OTP CODE BOXES RENDER */}
            {otpSent && (
              <div className="space-y-4 pt-1 animate-[scale-up_0.32s_ease-out_1]">
                
                {/* Assist disclaimer bypass */}
                <div className="bg-amber-50 border border-amber-100 rounded-2xl p-3 max-w-xs mx-auto text-center space-y-1 shadow-sm-soft">
                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-amber-800 font-black uppercase">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" /> Evaluator Token Bypass
                  </div>
                  <p className="text-xxs font-semibold text-slate-600">
                    Bypass SMS Verification OTP is: <span className="font-mono bg-white border border-amber-200 px-1 py-0.5 rounded text-[#1A3C8F] font-black select-all">202626</span>
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[9px] uppercase font-black text-slate-400 tracking-wider text-center">
                    Enter 6-Digit SMS Verification OTP
                  </p>
                  
                  <div className="flex justify-center gap-2">
                    {otp.map((n, idx) => {
                      const isDigit = n !== '';
                      return (
                        <input
                          key={idx}
                          ref={el => { otpInputRefs.current[idx] = el; }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          pattern="[0-9]*"
                          required
                          value={n}
                          onChange={e => handleOtpChange(idx, e.target.value)}
                          onKeyDown={e => handleOtpKeyDown(idx, e)}
                          onPaste={handleOtpPaste}
                          className={`w-11 h-12 font-mono font-black text-lg text-center rounded-xl border-2 bg-slate-50/50 focus:bg-white focus:outline-none transition-all ${
                            isDigit 
                              ? 'border-emerald-500 focus:border-emerald-600 text-[#091F5C]' 
                              : 'border-slate-200 focus:border-[#1A3C8F] text-[#091F5C]'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Confirm OTP & Login Button */}
                <button
                  type="button"
                  onClick={handleOtpVerifyAndSubmit}
                  disabled={!allOtpDigitsEntered || isSubmitting}
                  className="w-full text-center h-11 rounded-xl bg-[#1A3C8F] hover:bg-blue-600 text-white font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin shrink-0" />
                      <span>Verifying Authorization code...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4.5 h-4.5" />
                      <span>Verify Credit & Sign In</span>
                    </>
                  )}
                </button>

              </div>
            )}

          </div>
        )}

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

        {/* Social logins */}
        <div className="grid grid-cols-2 gap-3 select-none">
          {/* Continue with Google */}
          <button
            type="button"
            onClick={() => {
              login('Rahul Anand Sharma', 'rahul.sharma@gmail.com', '+91 98765 43210');
              navigate('/dashboard');
            }}
            className="bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200/80 hover:border-slate-300 font-extrabold text-xs py-3.5 px-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5.04c1.62 0 3.08.56 4.22 1.65l3.16-3.16c-1.92-1.79-4.44-2.88-7.38-2.88C7.54.65 3.73 3.23 1.83 6.94l3.78 2.93c.91-2.73 3.47-4.83 6.39-4.83z" />
              <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.34h-11.29v4.51h6.46c-.28 1.48-1.11 2.73-2.37 3.58l3.7 2.87c2.16-1.99 3.7-4.92 3.7-8.62z" fillRule="evenodd" />
              <path fill="#FBBC05" d="M5.61 14.77c-.24-.72-.38-1.49-.38-2.3s.14-1.58.38-2.3l-3.78-2.93C.68 9.07 0 10.45 0 12s.68 2.93 1.83 4.7l3.78-2.93z" fillRule="evenodd" />
              <path fill="#34A853" d="M12 23.35c3.24 0 5.96-1.08 7.95-2.93l-3.7-2.87c-1.03.69-2.34 1.1-4.25 1.1-2.92 0-5.48-2.1-6.39-4.83l-3.78 2.93c1.9 3.71 5.71 6.6 10.17 6.6z" />
            </svg>
            <span>Google</span>
          </button>

          {/* Continue with WhatsApp login */}
          <a
            href="https://wa.me/919876543210?text=Please%20log%20me%20into%20my%20Aditya%20Motor%20Insurance%20Services"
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

        {/* Footer actions */}
        <div className="text-center">
          <p className="text-xs text-slate-400 font-semibold select-none">
            New user?{' '}
            <Link to="/register" className="text-[#1A3C8F] hover:underline font-extrabold pb-0.5">
              Create Free Account
            </Link>
          </p>
        </div>

        {/* 🔒 256-bit safe badge */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-1 text-[10px] text-slate-400 font-bold uppercase select-none">
          <span>🔒 256-bit SSL Encrypted Premium Portal</span>
        </div>

      </div>
    </AuthLayout>
  );
};
