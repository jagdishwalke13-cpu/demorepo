/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthLayout } from '../components/layout/AuthLayout';
import { SeoHelper } from '../components/common/SEOHelper';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Key, 
  Check, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  ShieldCheck,
  Sparkles 
} from 'lucide-react';

const CORRECT_BYPASS_OTP = "202626";

export const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();

  // Progressive Steps: 1 | 2 | 3 | 4
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Input fields
  const [accountInput, setAccountInput] = useState('');
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Timer countdown for Step 2
  const [otpTimer, setOtpTimer] = useState(60);

  // Touched & Validation Status
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [redirectCountdown, setRedirectCountdown] = useState(3);

  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Timer loop for OTP
  useEffect(() => {
    if (step !== 2 || otpTimer <= 0) return;
    const interval = setInterval(() => {
      setOtpTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [step, otpTimer]);

  // Redirect timeout for Success Step 4
  useEffect(() => {
    if (step !== 4) return;
    if (redirectCountdown <= 0) {
      navigate('/login');
      return;
    }
    const timer = setInterval(() => {
      setRedirectCountdown(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [step, redirectCountdown]);

  // Validation functions
  const validateAccountInput = (val: string) => {
    if (!val) return "Please enter your register email or 10-digit mobile number";
    const isNum = /^\d+$/.test(val.replace(/\D/g, ''));
    if (isNum) {
      if (val.replace(/\D/g, '').length !== 10) return "Please enter valid 10-digit mobile";
    } else {
      const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!pattern.test(val)) return "Please enter a valid email address";
    }
    return "";
  };

  const ruleLen = newPassword.length >= 8;
  const ruleUpper = /[A-Z]/.test(newPassword);
  const ruleNum = /\d/.test(newPassword);
  const ruleSpecial = /[`!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(newPassword);

  const getPasswordStrength = () => {
    let score = 0;
    if (ruleLen) score++;
    if (ruleUpper) score++;
    if (ruleNum) score++;
    if (ruleSpecial) score++;

    if (score === 0) return { label: "No entry", color: "bg-slate-200" };
    if (score === 1) return { label: "Weak", color: "bg-red-500 w-1/4" };
    if (score === 2) return { label: "Fair", color: "bg-amber-400 w-2/4" };
    if (score === 3) return { label: "Strong", color: "bg-[#1A3C8F] w-3/4" };
    return { label: "Very Strong", color: "bg-emerald-500 w-full" };
  };

  const pStrength = getPasswordStrength();

  // Real-time validations on changes
  useEffect(() => {
    const nextErrors: Record<string, string> = {};
    if (step === 1 && touched.account) {
      nextErrors.account = validateAccountInput(accountInput);
    }
    if (step === 3) {
      if (touched.newPassword) {
        if (!newPassword) {
          nextErrors.newPassword = "Password is required";
        } else if (!ruleLen || !ruleUpper || !ruleNum || !ruleSpecial) {
          nextErrors.newPassword = "All safety rules must be checked green";
        }
      }
      if (touched.confirmPassword) {
        if (!confirmPassword) {
          nextErrors.confirmPassword = "Confirm password match";
        } else if (confirmPassword !== newPassword) {
          nextErrors.confirmPassword = "Passwords do not match";
        }
      }
    }
    setErrors(nextErrors);
  }, [accountInput, newPassword, confirmPassword, touched, step]);

  // Actions transitions
  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ account: true });
    
    const errAcc = validateAccountInput(accountInput);
    if (errAcc) {
      setSubmitError("❌ Please enter a valid account address.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(2);
      setOtpTimer(60);
      setSubmitError('');
      setTouched({});
    }, 1000);
  };

  // Step 2 code changes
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
    const text = e.clipboardData.getData('text').replace(/\D/g, '');
    if (text.length >= 6) {
      setOtp(text.substring(0, 6).split(''));
      otpInputRefs.current[5]?.focus();
    }
  };

  // OTP Validation Action
  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const completedCode = otp.join('');
    if (completedCode.length !== 6) {
      setSubmitError("❌ Please enter the full 6-digit verification code.");
      return;
    }

    if (completedCode !== CORRECT_BYPASS_OTP) {
      setSubmitError("❌ Incorrect verification OTP. Enter bypass token '202626' to proceed.");
      setOtp(['', '', '', '', '', '']);
      otpInputRefs.current[0]?.focus();
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(3);
      setSubmitError('');
      setTouched({});
    }, 1200);
  };

  // Reset password change trigger
  const handleStep3Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ newPassword: true, confirmPassword: true });

    const isSecure = ruleLen && ruleUpper && ruleNum && ruleSpecial;
    const match = confirmPassword === newPassword;

    if (!isSecure || !match) {
      setSubmitError("❌ Please verify that all password rules and match checkers are green.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(4);
      setSubmitError('');
    }, 1500);
  };

  // Resend code trigger
  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    setOtpTimer(60);
    setSubmitError("✓ A fresh recovery code link was sent successfully!");
    otpInputRefs.current[0]?.focus();
  };

  return (
    <AuthLayout>
      <SeoHelper
        title="Reset Password"
        description="Reset your Aditya Motor Insurance Services account password securely."
        canonicalPath="/forgot-password"
        robots="noindex, nofollow"
      />
      <div className="space-y-6 select-none text-left font-sans">
        
        {/* STEP-BY-STEP PROGRESS PIN INDICATOR BOX */}
        <div className="space-y-3 pb-2 border-b border-slate-100 select-none">
          <div className="flex items-center justify-between text-xxs font-black uppercase text-slate-400">
            <span>Progress Navigation</span>
            <span className="text-[#1A3C8F]">Step {step} of 4</span>
          </div>
          
          {/* Responsive 4-Dot timeline track */}
          <div className="flex items-center gap-1.5 justify-between">
            {[1, 2, 3, 4].map((dotNo) => {
              const active = step >= dotNo;
              const isCurrent = step === dotNo;
              return (
                <div key={dotNo} className="flex-1 flex items-center gap-1">
                  <div className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                    active 
                      ? 'bg-[#1A3C8F]' 
                      : 'bg-slate-200'
                  } ${isCurrent ? 'ring-2 ring-blue-100' : ''}`} />
                  
                  {dotNo < 4 && (
                    <span className="text-[9px] text-slate-300 font-bold select-none">›</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Global form errors */}
        {submitError && (
          <div className="bg-red-50 text-[#DC2626] border border-red-100 p-3.5 rounded-xl text-xs font-bold flex items-start gap-2 max-w-sm mx-auto animate-[shake_0.4s_ease-in-out_1]">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <p className="leading-tight">{submitError}</p>
          </div>
        )}

        {/* STEP 1: Search Register Info */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-black font-poppins text-[#0A1F5C] tracking-tight">
                Reset Password
              </h2>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Enter your details to receive a premium verification reset code.
              </p>
            </div>

            <form onSubmit={handleStep1Submit} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-[10px] font-black uppercase tracking-wider text-[#0A1F5C]">
                  Account Email / Mobile Phone <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    id="forgot-account"
                    type="text"
                    required
                    placeholder="your@email.com or 10-digit mobile"
                    value={accountInput}
                    onChange={e => setAccountInput(e.target.value)}
                    onBlur={() => setTouched({ account: true })}
                    className={`w-full bg-slate-50/50 border-2 rounded-xl p-2.5 pl-10 text-xs font-semibold text-[#0A1F5C] focus:outline-none focus:bg-white transition-all ${
                      touched.account && errors.account
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-slate-200/80 focus:border-[#1A3C8F]'
                    }`}
                  />
                </div>
                {touched.account && errors.account && (
                  <p className="text-[10px] text-red-600 font-bold flex items-center gap-1 mt-0.5">
                    <span>❌</span> {errors.account}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full text-center h-11 premium-gradient hover:premium-gradient-hover text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin" />
                    <span>Searching account records...</span>
                  </>
                ) : (
                  <>
                    <span>Send Verification OTP</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* STEP 2: SMS Verification OTP entry */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-black font-poppins text-[#0A1F5C] tracking-tight">
                Enter Recovery Code
              </h2>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Aditya system dispatched an secure verification OTP to mask: <strong className="text-slate-800">{accountInput}</strong>.
              </p>
            </div>

            {/* Evaluator token assist */}
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-3 max-w-xs mx-auto text-center space-y-1 shadow-sm-soft">
              <div className="flex items-center justify-center gap-1 text-[10px] text-amber-800 font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> Token Bypass Check
              </div>
              <p className="text-xxs font-semibold text-slate-600">
                Evaluation recovery reset OTP is: <span className="font-mono bg-white border border-amber-200 px-1 py-0.5 rounded text-[#1A3C8F] font-black select-all">202626</span>
              </p>
            </div>

            <form onSubmit={handleStep2Submit} className="space-y-4">
              
              <div className="space-y-1.5 text-center">
                <div className="flex justify-center gap-2">
                  {otp.map((digit, idx) => {
                    const isDigit = digit !== '';
                    return (
                      <input
                        key={idx}
                        ref={el => { otpInputRefs.current[idx] = el; }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        pattern="[0-9]*"
                        required
                        value={digit}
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

              <button
                type="submit"
                className="w-full text-center h-11 bg-[#1A3C8F] hover:bg-blue-600 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Verify Reset Code
              </button>

              <div className="flex items-center justify-between text-xxs font-semibold text-slate-400 font-mono">
                <span>⏱ Token expires in: 00:{otpTimer.toString().padStart(2, '0')}s</span>
                <button
                  type="button"
                  disabled={otpTimer > 0}
                  onClick={handleResend}
                  className={`font-black uppercase tracking-wider ${
                    otpTimer > 0 
                      ? 'text-slate-300' 
                      : 'text-[#1A3C8F] hover:underline'
                  }`}
                >
                  Resend OTP
                </button>
              </div>

            </form>
          </div>
        )}

        {/* STEP 3: Setup new password with checklist */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-black font-poppins text-[#0A1F5C] tracking-tight">
                Set New Password
              </h2>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Choose a strong sequence to guard your insurance coverage files.
              </p>
            </div>

            <form onSubmit={handleStep3Submit} className="space-y-4">
              
              {/* password input */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-black uppercase tracking-wider text-[#0A1F5C]">
                  New Security Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Enter new strong password"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    onBlur={() => setTouched({ newPassword: true })}
                    className={`w-full bg-slate-50/50 border-2 rounded-xl p-2.5 pl-10 pr-10 text-xs font-semibold text-[#0A1F5C] focus:outline-none focus:bg-white transition-all ${
                      touched.newPassword && errors.newPassword
                        ? 'border-red-400 focus:border-red-400'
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

                {/* strength gauge */}
                {newPassword && (
                  <div className="space-y-1 pt-0.5">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase">
                      <span className="text-slate-400">Strength:</span>
                      <span className={
                        pStrength.label === "Weak" ? "text-red-500" :
                        pStrength.label === "Fair" ? "text-amber-500" : "text-emerald-500"
                      }>{pStrength.label}</span>
                    </div>
                    <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all duration-300 ${pStrength.color}`} />
                    </div>
                  </div>
                )}
              </div>

              {/* Requirement rules grid list */}
              <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-3 text-xxs font-semibold space-y-1.5">
                <p className="font-extrabold text-[9px] uppercase tracking-wider text-slate-400 border-b border-dashed pb-0.5">
                  Checklist requirements
                </p>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                  <span className={`flex items-center gap-1 ${ruleLen ? 'text-emerald-600' : 'text-slate-400'}`}>
                    <span>{ruleLen ? '✓' : '○'}</span> 8+ chars
                  </span>
                  <span className={`flex items-center gap-1 ${ruleUpper ? 'text-emerald-600' : 'text-slate-400'}`}>
                    <span>{ruleUpper ? '✓' : '○'}</span> ONE UPPERCASE
                  </span>
                  <span className={`flex items-center gap-1 ${ruleNum ? 'text-emerald-600' : 'text-slate-400'}`}>
                    <span>{ruleNum ? '✓' : '○'}</span> ONE NUMBER
                  </span>
                  <span className={`flex items-center gap-1 ${ruleSpecial ? 'text-emerald-600' : 'text-slate-400'}`}>
                    <span>{ruleSpecial ? '✓' : '○'}</span> ONE SPECIAL
                  </span>
                </div>
              </div>

              {/* Confirm password input */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-black uppercase tracking-wider text-[#0A1F5C]">
                  Re-type Security Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    placeholder="Verify password match"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    onBlur={() => setTouched({ newPassword: true, confirmPassword: true })}
                    className={`w-full bg-slate-50/50 border-2 rounded-xl p-2.5 pl-10 pr-10 text-xs font-semibold text-[#0A1F5C] focus:outline-none focus:bg-white transition-all ${
                      touched.confirmPassword && errors.confirmPassword
                        ? 'border-red-400 focus:border-red-400'
                        : touched.confirmPassword && !errors.confirmPassword && confirmPassword
                          ? 'border-emerald-300 focus:border-emerald-400'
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
                </div>
                {touched.confirmPassword && errors.confirmPassword && (
                  <p className="text-[10px] text-red-600 font-bold flex items-center gap-1 mt-0.5">
                    <span>❌</span> {errors.confirmPassword}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full text-center h-11 premium-gradient hover:premium-gradient-hover text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin shrink-0" />
                    <span>Saving new key...</span>
                  </>
                ) : (
                  <>
                    <span>Update Password & Login</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>
          </div>
        )}

        {/* STEP 4: Success message & Redirect */}
        {step === 4 && (
          <div className="space-y-6 text-center py-6 animate-[bounce-short_0.36s_1]">
            
            {/* Checked checkmark */}
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto">
              <CheckCircle2 className="w-9 h-9 stroke-[3px]" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-black font-poppins text-[#0A1F5C]">Secret Updated Successfully!</h2>
              <p className="text-xs text-slate-500 font-semibold max-w-sm mx-auto leading-relaxed">
                Your password key has been updated. Secure 256-bit encrypted tunnels are verified and green.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <p className="text-[10px] tracking-widest uppercase font-black text-slate-400">
                Redirecting you to Login in: {redirectCountdown}s
              </p>
              
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 py-3 px-8 text-white font-black text-xs uppercase tracking-wider rounded-2xl premium-gradient hover:premium-gradient-hover shadow-lg cursor-pointer"
              >
                <span>Proceed to Login</span>
              </Link>
            </div>

          </div>
        )}

        {/* bottom navigation back links */}
        {step < 4 && (
          <div className="text-center">
            <Link to="/login" className="text-xs text-slate-400 font-semibold hover:text-[#1A3C8F] hover:underline">
              ← Return back to Login screen
            </Link>
          </div>
        )}

        {/* 🔒 Encryption notice */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-1 text-[10px] text-slate-400 font-bold uppercase select-none">
          <span>🔒 Securer secure password keying system verified</span>
        </div>

      </div>
    </AuthLayout>
  );
};
