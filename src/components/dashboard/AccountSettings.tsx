/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  User, Shield, Bell, Car, CreditCard, AlertTriangle, Check, RefreshCw, Key,
  Lock, Settings, Eye, Phone, Mail, HelpCircle, Calendar, Plus, Trash2, X 
} from 'lucide-react';
import { useApp } from '../../store/AppContext';

interface AccountSettingsProps {
  onSaveConfig: (updatedProfile: any) => void;
  policies: any[];
}

export const AccountSettings: React.FC<AccountSettingsProps> = ({
  onSaveConfig,
  policies
}) => {
  const { user } = useApp();

  // Profile Form States
  const [profileName, setProfileName] = useState(user?.name || 'Rahul Anand Sharma');
  const [profileEmail, setProfileEmail] = useState(user?.email || 'sharma.rahul@example.com');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '+91 98765 43210');
  const [dob, setDob] = useState('1994-08-15');
  const [nomineeName, setNomineeName] = useState('Priyanka Sharma');
  const [nomineeRelation, setNomineeRelation] = useState('Spouse');

  // Change Password
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Notification Toggles
  const [emailNotify, setEmailNotify] = useState(true);
  const [whatsappNotify, setWhatsappNotify] = useState(true);
  const [smsNotify, setSmsNotify] = useState(false);
  const [renewalDays, setRenewalDays] = useState(30);
  const [offersNotify, setOffersNotify] = useState(true);

  // Linked Vehicles list
  const [linkedVehicles, setLinkedVehicles] = useState([
    { id: '1', brand: 'Maruti Suzuki', model: 'Swift Dzire', plate: 'MH12AB1234', fuel: 'Petrol' },
    { id: '2', brand: 'Honda 2-Wheelers', model: 'Activa 6G', plate: 'MH12XY5678', fuel: 'Petrol' }
  ]);
  const [newBrand, setNewBrand] = useState('');
  const [newModel, setNewModel] = useState('');
  const [newPlate, setNewPlate] = useState('');
  const [newFuel, setNewFuel] = useState('Petrol');
  const [showAddVehicleModal, setShowAddVehicleModal] = useState(false);

  // Saved Payment cards
  const [paymentMethods, setPaymentMethods] = useState([
    { id: '1', type: 'Credit Card', provider: 'HDFC Bank', number: 'xxxx xxxx xxxx 2011', expiry: '12/29' },
    { id: '2', type: 'UPI Handle', provider: 'Paytm UPI', number: '9876543210@paytm', expiry: 'N/A' }
  ]);
  const [newCardProvider, setNewCardProvider] = useState('HDFC Bank');
  const [newCardNumber, setNewCardNumber] = useState('');
  const [newCardExpiry, setNewCardExpiry] = useState('');
  const [showAddCardModal, setShowAddCardModal] = useState(false);

  // Delete Account
  const [deleteInput, setDeleteInput] = useState('');
  const [accountDeletedAlert, setAccountDeletedAlert] = useState(false);

  // OTP Verification overlay states
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [otpSuccess, setOtpSuccess] = useState(false);
  const [pendingAction, setPendingAction] = useState<any>(null); // State container to apply changes after OTP verification!

  const handleTriggerOtp = (e: React.FormEvent, actionType: 'profile' | 'password' | 'notifications') => {
    e.preventDefault();
    setPendingAction(actionType);
    setOtpValue('');
    setOtpError(false);
    setOtpSuccess(false);
    setShowOtpModal(true);
  };

  const handleVerifyOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpValue === '1234') {
      setOtpSuccess(true);
      setOtpError(false);
      setTimeout(() => {
        setShowOtpModal(false);
        if (pendingAction === 'profile') {
          onSaveConfig({ name: profileName, email: profileEmail, phone: profilePhone });
          alert('✓ Profile settings updated successfully under secured OTP clearance.');
        } else if (pendingAction === 'password') {
          setOldPassword('');
          setNewPassword('');
          setConfirmPassword('');
          alert('✓ Password changed successfully.');
        } else if (pendingAction === 'notifications') {
          alert('✓ Saved notification preferences.');
        }
        setPendingAction(null);
      }, 1500);
    } else {
      setOtpError(true);
    }
  };

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBrand || !newModel || !newPlate) return;
    const n = {
      id: String(Date.now()),
      brand: newBrand,
      model: newModel,
      plate: newPlate.toUpperCase().replace(/\s+/g, ''),
      fuel: newFuel
    };
    setLinkedVehicles([...linkedVehicles, n]);
    setNewBrand('');
    setNewModel('');
    setNewPlate('');
    setShowAddVehicleModal(false);
  };

  const handleRemoveVehicle = (id: string) => {
    setLinkedVehicles(linkedVehicles.filter(v => v.id !== id));
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardNumber) return;
    const formattedCard = 'xxxx xxxx xxxx ' + newCardNumber.replace(/\s+/g, '').slice(-4);
    const n = {
      id: String(Date.now()),
      type: 'Credit Card',
      provider: newCardProvider,
      number: formattedCard,
      expiry: newCardExpiry || '12/30'
    };
    setPaymentMethods([...paymentMethods, n]);
    setNewCardNumber('');
    setNewCardExpiry('');
    setShowAddCardModal(false);
  };

  const handleRemoveCard = (id: string) => {
    setPaymentMethods(paymentMethods.filter(p => p.id !== id));
  };

  const handleDeleteAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (deleteInput === 'DELETE') {
      setAccountDeletedAlert(true);
      setTimeout(() => {
        alert('Your credential session has been flagged. Redirecting to login...');
        window.location.reload();
      }, 2000);
    }
  };

  return (
    <div className="space-y-8 font-sans text-left">
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-[#0A1F5C] tracking-tight">Account Settings Portal</h2>
        <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
          <Shield className="w-3.5 h-3.5 text-blue-600" /> Managed profile identities, linkages, and secure SMS OTP credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column (2/3 width): EDITABLE FORMS */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* PROFILE INFORATION */}
          <div className="bg-white border rounded-2xl p-6 space-y-4">
            <h3 className="font-extrabold text-sm text-[#0A1F5C] border-b pb-2 flex items-center gap-2">
              <User className="w-4.5 h-4.5 text-blue-600" /> Core Profile Information
            </h3>

            <form onSubmit={(e) => handleTriggerOtp(e, 'profile')} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
              <div className="space-y-1.5">
                <span className="block text-[10px] font-bold text-slate-400 uppercase">Authorized Name</span>
                <input
                  type="text"
                  required
                  className="w-full px-3.5 py-2.5 border rounded-xl bg-slate-50 focus:border-blue-500 focus:outline-none"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-[10px] font-bold text-slate-400 uppercase">Primary Email Address</span>
                <input
                  type="email"
                  required
                  className="w-full px-3.5 py-2.5 border rounded-xl bg-slate-50 focus:border-blue-500 focus:outline-none"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-[10px] font-bold text-slate-400 uppercase">Mobile Contact ID</span>
                <input
                  type="text"
                  required
                  className="w-full px-3.5 py-2.5 border rounded-xl bg-slate-50 focus:border-blue-500 focus:outline-none"
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-[10px] font-bold text-slate-400 uppercase">Date of Birth (DOB)</span>
                <input
                  type="date"
                  required
                  className="w-full px-3.5 py-2.5 border rounded-xl bg-slate-50 focus:border-blue-500 focus:outline-none"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-[10px] font-bold text-slate-400 uppercase">Insurance Nominee Name</span>
                <input
                  type="text"
                  required
                  className="w-full px-3.5 py-2.5 border rounded-xl bg-slate-50 focus:border-blue-500 focus:outline-none"
                  value={nomineeName}
                  onChange={(e) => setNomineeName(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-[10px] font-bold text-slate-400 uppercase">Nominee Relationship relation</span>
                <select
                  className="w-full px-3.5 py-2.5 border rounded-xl bg-slate-50 focus:outline-none text-[#0A1F5C] font-extrabold"
                  value={nomineeRelation}
                  onChange={(e) => setNomineeRelation(e.target.value)}
                >
                  <option value="Spouse">Spouse / Wife</option>
                  <option value="Father">Father</option>
                  <option value="Mother">Mother</option>
                  <option value="Child">Child</option>
                </select>
              </div>

              <div className="md:col-span-2 pt-2.5 text-right">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#1A3C8F] hover:bg-blue-700 text-white font-extrabold rounded-xl cursor-pointer"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>

          {/* PASSWORD RESET CARD */}
          <div className="bg-white border rounded-2xl p-6 space-y-4">
            <h3 className="font-extrabold text-sm text-[#0A1F5C] border-b pb-2 flex items-center gap-2">
              <Lock className="w-4.5 h-4.5 text-blue-600" /> Change Security Password
            </h3>

            <form onSubmit={(e) => handleTriggerOtp(e, 'password')} className="space-y-4 text-xs font-semibold">
              <div className="space-y-1.5">
                <span className="block text-[10px] font-bold text-slate-400 uppercase">Current Account Password</span>
                <input
                  type="password"
                  placeholder="••••••••"
                  required
                  className="w-full px-3.5 py-2.5 border rounded-xl bg-slate-50 focus:border-blue-500 focus:outline-none"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase">New Account Password</span>
                  <input
                    type="password"
                    placeholder="Min 8 characters"
                    required
                    className="w-full px-3.5 py-2.5 border rounded-xl bg-slate-50 focus:border-blue-500 focus:outline-none"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase">Confirm security password</span>
                  <input
                    type="password"
                    placeholder="Verify characters"
                    required
                    className="w-full px-3.5 py-2.5 border rounded-xl bg-slate-50 focus:border-blue-500 focus:outline-none"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="pt-2 text-right">
                <button
                  type="submit"
                  disabled={newPassword !== confirmPassword || !newPassword}
                  className={`px-5 py-2.5 text-white font-extrabold rounded-xl transition-all ${
                    newPassword === confirmPassword && newPassword ? 'bg-[#1A3C8F] hover:bg-blue-700 cursor-pointer' : 'bg-slate-300 pointer-events-none'
                  }`}
                >
                  Change Account Password
                </button>
              </div>
            </form>
          </div>

          {/* DANGER ZONE STRIP */}
          <div className="bg-red-50 text-red-700 p-6 border-2 border-dashed border-red-200 rounded-3xl space-y-4">
            <div className="text-xs text-left leading-relaxed">
              <strong className="block text-sm font-extrabold text-red-800 tracking-tight flex items-center gap-1.5">
                <AlertTriangle className="w-5 h-5 text-red-600" /> Account Termination (Danger Zone)
              </strong>
              <p className="mt-1 text-red-700/80 font-semibold">
                Deleting this Aditya account permanently clears your secured PDF vaults, payment histories, and links. Active insurance policies will continue in effect with HDFC/Bajaj networks but digital panel access will stop.
              </p>
            </div>

            <form onSubmit={handleDeleteAccount} className="flex flex-col sm:flex-row gap-2.5 items-stretch text-xs">
              <input
                type="text"
                placeholder="Type 'DELETE' to authorize"
                required
                className="flex-1 px-4 py-2.5 bg-white border border-red-200 rounded-xl focus:outline-none focus:border-red-500 text-slate-800 font-bold"
                value={deleteInput}
                onChange={(e) => setDeleteInput(e.target.value)}
              />
              <button
                type="submit"
                disabled={deleteInput !== 'DELETE'}
                className={`px-5 py-2.5 text-white font-extrabold rounded-xl transition-all ${
                  deleteInput === 'DELETE' ? 'bg-red-600 hover:bg-red-800 cursor-pointer shadow-md' : 'bg-red-200 pointer-events-none'
                }`}
              >
                Permanently Clear Account
              </button>
            </form>
          </div>

        </div>

        {/* Right column (1/3 width): NOTIFICATIONS & VEHICLES LIST */}
        <div className="space-y-6">
          
          {/* NOTIFICATION TOGGLE PREFERENCES */}
          <div className="bg-white border rounded-2xl p-5 text-left shadow-sm space-y-4">
            <h4 className="font-extrabold text-xs text-slate-400 uppercase tracking-widest border-b pb-2 mb-2 flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-blue-600" /> Alert Preferences
            </h4>

            <div className="space-y-4 text-xs font-semibold">
              {[
                { title: 'Email Notifications', desc: 'Secure PDF receipt bonds sent to mail.', state: emailNotify, toggle: setEmailNotify },
                { title: 'WhatsApp Push Notifications', desc: 'Surveyor and towing assistance link dispatch.', state: whatsappNotify, toggle: setWhatsappNotify },
                { title: 'SMS Direct Notifications', desc: 'Immediate billing notification messages.', state: smsNotify, toggle: setSmsNotify },
                { title: 'Strategic Offer Alerts', desc: 'Commercial NCB bonus promotional discount emails.', state: offersNotify, toggle: setOffersNotify }
              ].map((pref, idx) => (
                <div key={idx} className="flex justify-between items-start gap-4">
                  <div className="space-y-0.5">
                    <span className="block font-bold text-slate-800 leading-snug">{pref.title}</span>
                    <span className="block text-[10.5px] text-slate-400 font-medium">{pref.desc}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => pref.toggle(!pref.state)}
                    className={`w-9 h-5 rounded-full p-0.5 focus:outline-none flex transition-colors cursor-pointer ${
                      pref.state ? 'bg-[#16A34A] justify-end' : 'bg-slate-350 justify-start'
                    }`}
                  >
                    <span className="w-4 h-4 bg-white rounded-full shadow-md" />
                  </button>
                </div>
              ))}

              {/* Day input number */}
              <div className="space-y-1.5 pt-2 text-left border-t">
                <span className="block text-[10px] font-bold text-slate-400 uppercase">Trigger upcoming reminders days</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    className="w-16 px-2 py-1 bg-slate-50 border rounded text-center text-xs font-bold text-[#0A1F5C]"
                    value={renewalDays}
                    onChange={(e) => setRenewalDays(Number(e.target.value))}
                  />
                  <span className="text-[11px] text-slate-400 font-medium">days prior to policy contract expiration.</span>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => handleTriggerOtp(e as any, 'notifications')}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-black rounded-lg text-center cursor-pointer"
              >
                Save Notification Alerts
              </button>
            </div>
          </div>

          {/* LINKED STATE VEHICLES */}
          <div className="bg-white border rounded-2xl p-5 text-left shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b pb-2 mb-2">
              <h4 className="font-extrabold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5 animate-fadeIn">
                <Car className="w-4 h-4 text-blue-600" /> Linked Vehicles ({linkedVehicles.length})
              </h4>
              <button
                onClick={() => setShowAddVehicleModal(true)}
                className="p-1 hover:bg-blue-50 text-blue-600 rounded"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              {linkedVehicles.map(v => (
                <div key={v.id} className="p-3 bg-slate-50 border rounded-xl flex justify-between items-center">
                  <div className="space-y-0.5 text-left font-semibold">
                    <strong className="block text-slate-800 text-[12px]">{v.brand} {v.model}</strong>
                    <span className="block font-mono text-[10.5px] text-slate-450 uppercase">{v.plate} &bull; {v.fuel}</span>
                  </div>

                  <button
                    onClick={() => handleRemoveVehicle(v.id)}
                    className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* SAVED PAYMENT METHODS */}
          <div className="bg-white border rounded-2xl p-5 text-left shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b pb-2 mb-2">
              <h4 className="font-extrabold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-blue-600" /> Saved Payment Methods
              </h4>
              <button
                onClick={() => setShowAddCardModal(true)}
                className="p-1 hover:bg-blue-50 text-blue-600 rounded"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              {paymentMethods.map(pm => (
                <div key={pm.id} className="p-3 bg-slate-50 border rounded-xl flex justify-between items-center">
                  <div className="space-y-0.5 text-left font-medium">
                    <strong className="block text-slate-800 text-[11.5px]">{pm.provider}</strong>
                    <span className="block font-mono text-[10px] text-slate-450">{pm.number} &bull; Expiry: {pm.expiry}</span>
                  </div>

                  <button
                    onClick={() => handleRemoveCard(pm.id)}
                    className="p-1 text-slate-350 hover:text-red-500 rounded cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* SECURE POPUP OTP DIALOG MODAL */}
      {showOtpModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-[2000]">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl relative block animate-scaleUp">
            
            <button 
              onClick={() => setShowOtpModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-100">
              <Shield className="w-6 h-6" />
            </div>

            {otpSuccess ? (
              <div className="space-y-3 p-4 animate-fadeIn">
                <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-[#0A1F5C] text-sm">OTP Verified Successfully</h4>
                <p className="text-[11px] text-slate-400">Your configuration upgrades are safely locked into database registry.</p>
              </div>
            ) : (
              <form onSubmit={handleVerifyOtpSubmit} className="space-y-4 text-xs font-semibold text-[#0A1F5C]">
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm">Confirm Changes with Security OTP</h4>
                  <p className="text-[11px] text-slate-450 leading-relaxed font-semibold">
                    We have sent a simulated 4-digit code to your linked phone. Enter <strong className="font-mono text-blue-600 tracking-wider">1234</strong> to verify transaction.
                  </p>
                </div>

                <div className="space-y-2">
                  <input
                    type="password"
                    maxLength={4}
                    required
                    placeholder="Enter digits code..."
                    className="w-full px-4 py-3 bg-slate-50 border focus:border-blue-600 text-center text-sm font-black text-[#0A1F5C] rounded-xl font-mono tracking-[0.5em] focus:outline-none"
                    value={otpValue}
                    onChange={(e) => setOtpValue(e.target.value)}
                  />
                  {otpError && (
                    <span className="block text-[10px] text-red-500 font-bold">Incorrect code input. Try inputting '1234' uploader token.</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#1A3C8F] hover:bg-blue-700 text-white font-extrabold rounded-xl cursor-pointer"
                >
                  Verify Code & Save Changes
                </button>
              </form>
            )}

          </div>
        </div>
      )}

      {/* ADD VEHICLE MODAL */}
      {showAddVehicleModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-[2020]">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-left shadow-2xl relative block animate-scaleUp">
            <button 
              onClick={() => setShowAddVehicleModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
            <h4 className="font-extrabold text-base text-[#0A1F5C] tracking-tight border-b pb-2 mb-4">Link New Vehicle VAHAN Registry</h4>
            
            <form onSubmit={handleAddVehicle} className="space-y-3.5 text-xs font-semibold">
              <div className="space-y-1.5">
                <span className="block text-[10px] text-slate-400">Brand Make Name</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maruti Suzuki, Honda"
                  className="w-full px-3 py-2.5 bg-slate-50 border focus:border-blue-500 focus:outline-none rounded-xl"
                  value={newBrand}
                  onChange={(e) => setNewBrand(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <span className="block text-[10px] text-slate-400">Model Name</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Swift, City"
                  className="w-full px-3 py-2.5 bg-slate-50 border focus:border-blue-500 focus:outline-none rounded-xl"
                  value={newModel}
                  onChange={(e) => setNewModel(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <span className="block text-[10px] text-slate-400">Plate Number</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. MH12AB1234"
                  className="w-full px-3 py-2.5 bg-slate-50 border focus:border-blue-500 focus:outline-none rounded-xl font-mono uppercase"
                  value={newPlate}
                  onChange={(e) => setNewPlate(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <span className="block text-[10px] text-slate-400">Fuel Type</span>
                <select
                  className="w-full px-3 py-2.5 bg-slate-50 border rounded-xl"
                  value={newFuel}
                  onChange={(e) => setNewFuel(e.target.value)}
                >
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric (EV)</option>
                  <option value="CNG">CNG</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl cursor-pointer mt-2"
              >
                Bind Vehicle Linkage
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADD CARD MODAL */}
      {showAddCardModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-[2020]">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-left shadow-2xl relative block animate-scaleUp">
            <button 
              onClick={() => setShowAddCardModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
            <h4 className="font-extrabold text-base text-[#0A1F5C] tracking-tight border-b pb-2 mb-4">Add Saved Card Account</h4>
            
            <form onSubmit={handleAddCard} className="space-y-3.5 text-xs font-semibold">
              <div className="space-y-1.5">
                <span className="block text-[10px] text-slate-400">Card Issuer Provider</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. HDFC Bank, ICICI, SBI"
                  className="w-full px-3 py-2.5 bg-slate-50 border focus:border-blue-550 focus:outline-none rounded-xl"
                  value={newCardProvider}
                  onChange={(e) => setNewCardProvider(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <span className="block text-[10px] text-slate-400">Card Number (16 Digits)</span>
                <input
                  type="text"
                  maxLength={19}
                  required
                  placeholder="4000 1234 5678 9010"
                  className="w-full px-3 py-2.5 bg-slate-50 border focus:border-blue-550 focus:outline-none rounded-xl font-mono"
                  value={newCardNumber}
                  onChange={(e) => setNewCardNumber(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <span className="block text-[10px] text-slate-400">Expiration date</span>
                <input
                  type="text"
                  maxLength={5}
                  required
                  placeholder="MM/YY e.g. 12/29"
                  className="w-full px-3 py-2.5 bg-slate-50 border focus:border-blue-550 focus:outline-none rounded-xl font-mono"
                  value={newCardExpiry}
                  onChange={(e) => setNewCardExpiry(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl cursor-pointer mt-2"
              >
                Save Payment Account
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
