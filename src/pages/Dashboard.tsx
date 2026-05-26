/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { SeoHelper } from '../components/common/SEOHelper';
import { Policy, Claim } from '../types';
import { 
  Home, FileText, RefreshCw, PlusCircle, Car, ShieldAlert, FileUp, CreditCard, 
  Settings, LogOut, Menu, User, CheckCircle2, Award, Clock, ArrowRight, Download, 
  Calendar, Info, Shield, HelpCircle, ChevronRight, UploadCloud, Trash, Check, X 
} from 'lucide-react';

// Subcomponents
import { DashboardOverview } from '../components/dashboard/DashboardOverview';
import { MyPoliciesOrder } from '../components/dashboard/MyPolicies';
import { PolicyDetail } from '../components/dashboard/PolicyDetail';
import { ClaimCenter } from '../components/dashboard/ClaimCenter';
import { AccountSettings } from '../components/dashboard/AccountSettings';

export const DashboardPage: React.FC = () => {
  const { user, policies, claims, renewPolicy, fileClaim, updateClaimStatus, logout } = useApp();
  const navigate = useNavigate();

  // Profile name state shared dynamically across panels
  const [profileName, setProfileName] = useState(user?.name || 'Rahul Anand Sharma');

  // Navigation tab state: 'overview' | 'policies' | 'renewals' | 'vehicles' | 'claims' | 'documents' | 'payments' | 'settings'
  const [activeTab, setActiveTab] = useState<string>('overview');
  
  // Policy details modal / view transition
  const [selectedPolicyId, setSelectedPolicyId] = useState<string | null>(null);

  // Mobile navigation bottom sheet / hamburger menu active
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Simulated Document Vault local states
  const [vaultDocuments, setVaultDocuments] = useState([
    { id: 'v-1', name: 'Driving_License_Rahul.pdf', size: '1.4 MB', category: 'Driving Licence', date: '12-Apr-2025' },
    { id: 'v-2', name: 'RC_Certificate_Nexon.pdf', size: '2.8 MB', category: 'Registration Certificate', date: '14-Apr-2025' },
    { id: 'v-3', name: 'Previous_Insurance_HDFC.pdf', size: '1.1 MB', category: 'Old Policy Book', date: '20-Mar-2024' }
  ]);
  const [vaultUploading, setVaultUploading] = useState(false);
  const [vaultFileName, setVaultFileName] = useState('');
  const [vaultCategory, setVaultCategory] = useState('Driving Licence');

  // Checkout Payment uploader states for active quote / renewal
  const [checkoutPolicy, setCheckoutPolicy] = useState<Policy | null>(null);
  const [paymentChoice, setPaymentChoice] = useState<'upi' | 'card'>('upi');
  const [upiId, setUpiId] = useState('rahul.sharma@paytm');
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Historical Payment Receipts
  const [paymentLogs, setPaymentLogs] = useState([
    { id: 'tx-1', makeModel: 'Maruti Swift Dzire', plate: 'MH12AB1234', amount: 8240, method: 'UPI Handle', date: '14-Mar-2024', status: 'Success' },
    { id: 'tx-2', makeModel: 'Honda Activa 6G', plate: 'MH12XY5678', amount: 714, method: 'Credit Card', date: '01-Jul-2024', status: 'Success' }
  ]);

  // Combined Active Policies lookup
  // Maps standard requested policies: Swift Dzire and Activa to show up seamlessly alongside context policies
  const seedPolicies = useMemo(() => {
    return [
      {
        id: 'pol-swift-dzire',
        policyNo: 'HDFC-2024-XY-12345',
        planName: 'Comprehensive',
        vehicleType: '4wheeler' as const,
        plateNumber: 'MH12AB1234',
        makeModel: 'Maruti Swift Dzire',
        premiumPaid: 8240,
        startDate: '15-Mar-2024',
        endDate: '14-Mar-2025', // Expiration in 2025
        status: 'Active' as const,
        ownerName: 'Rahul Anand Sharma'
      },
      {
        id: 'pol-activa-6g',
        policyNo: 'BAL-2024-AB-98765',
        planName: 'Third Party',
        vehicleType: '2wheeler' as const,
        plateNumber: 'MH12XY5678',
        makeModel: 'Honda Activa 6G',
        premiumPaid: 714,
        startDate: '01-Jul-2024',
        endDate: '30-Jun-2025',
        status: 'Active' as const,
        ownerName: 'Rahul Anand Sharma'
      }
    ];
  }, []);

  const allPolicesMerged = useMemo(() => {
    const filteredContext = policies.filter(p => !seedPolicies.some(s => s.plateNumber === p.plateNumber));
    return [...seedPolicies, ...filteredContext];
  }, [policies, seedPolicies]);

  // Single policy focus
  const focusedPolicy = useMemo(() => {
    return allPolicesMerged.find(p => p.id === selectedPolicyId) || null;
  }, [allPolicesMerged, selectedPolicyId]);

  // Handle uploader trigger for renewal
  const handleTriggerRenewalCheckout = (polId: string) => {
    const matchedPol = allPolicesMerged.find(p => p.id === polId);
    if (matchedPol) {
      setCheckoutPolicy(matchedPol);
      setPaymentSuccess(false);
    }
  };

  const handleCheckoutPaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutPolicy) return;
    setIsPaying(true);

    setTimeout(() => {
      setIsPaying(false);
      setPaymentSuccess(true);
      
      // Update actual policy term state
      if (checkoutPolicy.id === 'pol-swift-dzire' || checkoutPolicy.id === 'pol-activa-6g') {
        // Local simulation overrides: change the target details to +1 year forward!
        checkoutPolicy.endDate = '14-Mar-2026';
        checkoutPolicy.startDate = '15-Mar-2025';
      } else {
        renewPolicy(checkoutPolicy.id);
      }

      // Append receipt log
      const newTx = {
        id: `tx-${Date.now()}`,
        makeModel: checkoutPolicy.makeModel,
        plate: checkoutPolicy.plateNumber,
        amount: checkoutPolicy.premiumPaid,
        method: paymentChoice === 'upi' ? 'UPI auto' : 'Saved card',
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-'),
        status: 'Success'
      };
      setPaymentLogs(prev => [newTx, ...prev]);

      setTimeout(() => {
        setCheckoutPolicy(null);
        setActiveTab('overview');
      }, 1800);
    }, 2000);
  };

  // Document Vault handler
  const handleVaultFileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vaultFileName.trim()) return;

    setVaultUploading(true);
    setTimeout(() => {
      const newDoc = {
        id: `v-${Date.now()}`,
        name: vaultFileName.replace(/\s+/g, '_') + '.pdf',
        size: `${(Math.random() * 2 + 0.4).toFixed(1)} MB`,
        category: vaultCategory,
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-')
      };

      setVaultDocuments(prev => [newDoc, ...prev]);
      setVaultFileName('');
      setVaultUploading(false);
      alert('✓ Document filed securely to audit folder.');
    }, 1200);
  };

  // Sidebar navigation options
  const navLinks = [
    { id: 'overview', label: 'Dashboard Overview', icon: Home },
    { id: 'policies', label: 'My Policies', icon: FileText },
    { id: 'renewals', label: 'Renewals Due', icon: RefreshCw, alert: true },
    { id: 'new_quote', label: 'New Quote', icon: PlusCircle, action: () => navigate('/quote') },
    { id: 'vehicles', label: 'My Vehicles', icon: Car },
    { id: 'claims', label: 'Claim Center', icon: ShieldAlert },
    { id: 'documents', label: 'Documents', icon: FileUp },
    { id: 'payments', label: 'Payment History', icon: CreditCard },
    { id: 'settings', label: 'Account Settings', icon: Settings },
  ];

  const handleLinkClick = (link: typeof navLinks[0]) => {
    setMobileMenuOpen(false);
    if (link.action) {
      link.action();
    } else {
      setSelectedPolicyId(null); // Clear any specific details
      setActiveTab(link.id);
    }
  };

  const handleLogoutTrigger = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      <SeoHelper
        title="Customer Dashboard"
        description="Manage policies, renewals, claims, and documents in your Aditya Motor Insurance Services dashboard."
        canonicalPath="/dashboard"
        robots="noindex, nofollow"
      />
        
        {/* GLOBAL ALIGNMENT ROW */}
      <div className="flex flex-col lg:flex-row gap-6 relative items-start">
        
        {/* DESKTOP SIDEBAR PANEL (240px wide) */}
        <aside className="hidden lg:block w-60 flex-shrink-0 bg-white border border-slate-200 rounded-2xl p-5 text-left h-fit sticky top-24 self-start shadow-sm">
          {/* Avatar details */}
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5 mb-5">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full font-black text-base flex items-center justify-center border border-blue-100">
              {profileName ? profileName[0] : 'U'}
            </div>
            <div className="truncate max-w-[130px]">
              <span className="block text-[10px] text-slate-400 font-bold uppercase leading-none">Holder</span>
              <strong className="block text-slate-800 text-xs font-extrabold truncate" title={profileName}>{profileName}</strong>
              <span className="block text-[9px] text-slate-400 font-mono">AMIS-HOLDER-9023</span>
            </div>
          </div>

          {/* Navigation link stacks */}
          <nav className="space-y-1">
            {navLinks.map(link => {
              const LinkIcon = link.icon;
              const isActive = activeTab === link.id && !selectedPolicyId;
              
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link)}
                  className={`w-full p-3 text-xs font-bold rounded-xl flex justify-between items-center transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-[#1A3C8F] text-white shadow-md shadow-blue-200/50 font-black' 
                      : 'hover:bg-slate-50 text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <LinkIcon className="w-4 h-4 flex-shrink-0" />
                    {link.label}
                  </span>
                  {link.alert && (
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                  )}
                </button>
              );
            })}

            <button
              onClick={handleLogoutTrigger}
              className="w-full p-3 text-xs font-bold rounded-xl flex items-center gap-2.5 text-rose-500 hover:bg-rose-50/50 hover:text-rose-700 transition-colors cursor-pointer border-t border-slate-50 mt-2"
            >
              <LogOut className="w-4 h-4" /> Secure Log Out
            </button>
          </nav>
        </aside>

        {/* MOBILE BOTTOM NAVIGATION BAR & TOP BAR CONTROLS */}
        <div className="lg:hidden w-full flex items-center justify-between bg-white border border-slate-200 rounded-xl p-3.5 mb-2 shadow-xs">
          <div className="flex items-center gap-3 text-left">
            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-extrabold text-sm">
              R
            </div>
            <div>
              <p className="text-[9px] text-slate-400 font-bold uppercase leading-none">Holdings Workspace</p>
              <p className="text-xs font-black text-slate-850 truncate max-w-[120px]">{profileName}</p>
            </div>
          </div>

          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center gap-1.5 font-bold text-xs cursor-pointer text-slate-700"
          >
            <Menu className="w-4 h-4" /> Menu Utilities
          </button>
        </div>

        {/* COMPONENT OUTLINE AREA */}
        <div className="flex-grow w-full lg:max-w-[calc(100%-256px)] bg-slate-50/20">
          
          {/* RENDER POLICIES DETAIL PREFERENCE OVERRIDE */}
          {selectedPolicyId && focusedPolicy ? (
            <PolicyDetail
              policy={focusedPolicy}
              claims={claims}
              onBackToList={() => setSelectedPolicyId(null)}
              onRenewPolicy={handleTriggerRenewalCheckout}
            />
          ) : (
            <>
              {/* TAB OVERVIEW */}
              {activeTab === 'overview' && (
                <DashboardOverview
                  policies={allPolicesMerged}
                  claims={claims}
                  onTabChange={(tab) => {
                    setSelectedPolicyId(null);
                    setActiveTab(tab);
                  }}
                  onRenewPolicy={handleTriggerRenewalCheckout}
                  onViewPolicyDetails={(p) => setSelectedPolicyId(p.id)}
                  onFileClaimSelect={(p) => {
                    setSelectedPolicyId(null);
                    setActiveTab('claims');
                  }}
                />
              )}

              {/* TAB POLICIES */}
              {activeTab === 'policies' && (
                <MyPoliciesOrder
                  policies={allPolicesMerged}
                  onViewPolicyDetails={(p) => setSelectedPolicyId(p.id)}
                  onRenewPolicyHandler={handleTriggerRenewalCheckout}
                />
              )}

              {/* TAB RENEWALS */}
              {activeTab === 'renewals' && (
                <div className="space-y-6 text-left animate-fadeIn">
                  <div>
                    <h2 className="text-xl md:text-2xl font-extrabold text-[#0A1F5C] tracking-tight">Policies Pending Renewal</h2>
                    <p className="text-xs text-slate-500 mt-1">Review, authorize coverage terms, and renew expiring contracts instantly.</p>
                  </div>

                  {/* Expiration cards alerts */}
                  <div className="bg-orange-50 text-orange-900 p-5 rounded-2xl border border-orange-200/60 text-xs font-semibold leading-relaxed">
                    <strong className="text-sm font-extrabold text-orange-800 block mb-1">⚠️ SWIFT DZIRE MATURITY OVERDRAFT:</strong>
                    Your HDFC Ergo comprehensive cover for plate <strong className="font-mono">MH12AB1234</strong> drops in 23 days (14 March 2025). Safe-keeping claims free NCB reward of <strong className="text-emerald-600">35% discount</strong> applies under early checkout.
                  </div>

                  {/* Items pending */}
                  <div className="space-y-4">
                    {allPolicesMerged.filter(p => p.plateNumber === 'MH12AB1234' || p.status === 'Expired').map(pol => (
                      <div key={pol.id} className="bg-white border hover:shadow-md p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
                        <div className="text-left space-y-1">
                          <span className="inline-block bg-orange-50 text-orange-600 font-bold px-2 py-0.5 rounded text-[10px]">
                            RENEWAL INTENSE &lt;30d
                          </span>
                          <h4 className="font-extrabold text-slate-800 text-sm tracking-tight">{pol.makeModel} | <span className="font-mono text-slate-500">{pol.plateNumber}</span></h4>
                          <p className="text-[10px] text-slate-400">Current Expiration Expiry: {pol.endDate} &bull; Policy No: {pol.policyNo}</p>
                        </div>

                        <div className="text-left md:text-right text-xs">
                          <span className="block text-[8px] font-bold text-slate-400 uppercase">Renewal annual rate</span>
                          <strong className="block text-slate-800 text-base font-black">₹{pol.premiumPaid.toLocaleString('en-IN')}</strong>
                          <button
                            onClick={() => handleTriggerRenewalCheckout(pol.id)}
                            className="mt-2 text-xs font-black bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl h-8 cursor-pointer shadow"
                          >
                            Proceed to Instant Checkout &rarr;
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB VEHICLES */}
              {activeTab === 'vehicles' && (
                <div className="space-y-6 text-left animate-fadeIn">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-xl md:text-2xl font-extrabold text-[#0A1F5C] tracking-tight font-sans">Sovereign Linked Vehicles Ledger</h2>
                      <p className="text-xs text-slate-500 mt-1">Manage, verify VAHAN links, or link companion vehicles to Aditya profiles.</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('settings')}
                      className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                    >
                      + Manage in Settings
                    </button>
                  </div>

                  {/* Plates Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { brand: 'Maruti Suzuki', model: 'Swift Dzire VXI', plate: 'MH12AB1234', fuel: 'Petrol', status: 'Active Policy', color: 'bg-emerald-50 text-emerald-600 border border-emerald-100' },
                      { brand: 'Honda 2-Wheelers', model: 'Activa 6G DLX', plate: 'MH12XY5678', fuel: 'Petrol', status: 'Active Policy', color: 'bg-emerald-50 text-emerald-600 border border-emerald-100' }
                    ].map((veh, i) => (
                      <div key={i} className="bg-white border rounded-2xl p-5 space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <span className="text-[10px] bg-[#0A1F5C] text-white font-mono font-black border px-2.5 py-0.5 rounded leading-none">
                              {veh.plate}
                            </span>
                            <h4 className="font-extrabold text-slate-800 text-sm mt-2">{veh.brand} {veh.model}</h4>
                            <p className="text-[10px] text-slate-400 font-bold">Fuel category class: {veh.fuel} &bull; VAHAN database linked</p>
                          </div>
                          
                          <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${veh.color}`}>
                            {veh.status}
                          </span>
                        </div>

                        <div className="bg-slate-50 p-3.5 rounded-xl border flex justify-between items-center text-xs leading-none">
                          <span className="text-slate-400 font-bold">Aditya smart telemetry diagnostics</span>
                          <span className="text-[#1A3C8F] font-black">100% Ok</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB CLAIMS */}
              {activeTab === 'claims' && (
                <ClaimCenter
                  policies={allPolicesMerged}
                  claims={claims}
                  onFileClaim={(c) => {
                    fileClaim(c);
                    alert('✓ Claim registered dynamically onto the dashboard claims list!');
                  }}
                />
              )}

              {/* TAB DOCUMENTS */}
              {activeTab === 'documents' && (
                <div className="space-y-6 text-left animate-fadeIn">
                  <div>
                    <h2 className="text-xl md:text-2xl font-extrabold text-[#0A1F5C] tracking-tight">Secure Vault Documents</h2>
                    <p className="text-xs text-slate-500 mt-1">Keep personal driving authorization certificates backed up for fast surveyor checks.</p>
                  </div>

                  {/* Form attachment uploader uploader */}
                  <form onSubmit={handleVaultFileSubmit} className="p-5 bg-blue-50/20 border rounded-2xl flex flex-col md:flex-row gap-4 items-end text-xs font-semibold text-[#0A1F5C]">
                    <div className="flex-1 w-full text-left space-y-1.5">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Document File Name</span>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 text-slate-800 font-bold"
                        placeholder="e.g. My_Identity_Adhar_Card"
                        value={vaultFileName}
                        onChange={(e) => setVaultFileName(e.target.value)}
                      />
                    </div>

                    <div className="w-full md:w-56 text-left space-y-1.5">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase">Document Class</span>
                      <select
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none"
                        value={vaultCategory}
                        onChange={(e) => setVaultCategory(e.target.value)}
                      >
                        <option value="Driving Licence">Driving Licence</option>
                        <option value="Registration Certificate">Registration Certificate</option>
                        <option value="Old Policy Book">Old Policy Book</option>
                        <option value="Identity Proofs">Identity Proofs</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={vaultUploading}
                      className="px-5 py-2.5 bg-[#1A3C8F] hover:bg-blue-700 text-white font-extrabold rounded-xl h-10 w-full md:w-auto justify-center flex items-center gap-1.5 cursor-pointer text-xs"
                    >
                      <UploadCloud className="w-4 h-4" /> {vaultUploading ? 'Uploading...' : 'Upload File to Vault'}
                    </button>
                  </form>

                  {/* Vault Table Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {vaultDocuments.map(doc => (
                      <div key={doc.id} className="bg-white border rounded-xl p-4 flex flex-col justify-between hover:border-blue-200 transition-all text-xs font-semibold">
                        <div>
                          <span className="inline-block bg-slate-100 text-slate-500 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase mb-2">
                            {doc.category}
                          </span>
                          <h4 className="font-mono text-[#0A1F5C] truncate block" title={doc.name}>{doc.name}</h4>
                          <p className="text-[10.5px] text-slate-400 font-medium">Uploaded: {doc.date} &bull; Size: {doc.size}</p>
                        </div>

                        <div className="flex justify-between items-center mt-5 border-t pt-2 w-full text-[11px] font-bold text-slate-500">
                          <span className="text-green-600 flex items-center gap-0.5">✓ Secured</span>
                          <button
                            onClick={() => setVaultDocuments(vaultDocuments.filter(v => v.id !== doc.id))}
                            className="p-1 hover:bg-slate-150 text-slate-400 hover:text-red-500 rounded cursor-pointer"
                          >
                            <Trash className="w-4 h-4 text-slate-400" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB PAYMENTS */}
              {activeTab === 'payments' && (
                <div className="space-y-6 text-left animate-fadeIn">
                  <div>
                    <h2 className="text-xl md:text-2xl font-extrabold text-[#0A1F5C] tracking-tight">Billing and Payment Statement Logs</h2>
                    <p className="text-xs text-slate-500 mt-1">Download official tax invoices or retrieve corporate premium auto-debit statements.</p>
                  </div>

                  <div className="border rounded-2xl overflow-hidden font-semibold text-xs bg-white">
                    <div className="bg-[#F8FAFF] border-b p-4 grid grid-cols-1 md:grid-cols-4 font-extrabold text-[#0A1F5C]">
                      <span>Vehicle / Contract Description</span>
                      <span>Disbursement Date</span>
                      <span>Transaction ID / Mode</span>
                      <span>Total Premium Paid</span>
                    </div>

                    <div className="divide-y">
                      {paymentLogs.map((log) => (
                        <div key={log.id} className="p-4 grid grid-cols-1 md:grid-cols-4 gap-2 items-center text-slate-600 hover:bg-slate-50/50">
                          <div className="text-left font-bold space-y-1">
                            <span className="text-slate-800 text-[11.5px] block">{log.makeModel}</span>
                            <span className="font-mono text-[10px] text-slate-450 uppercase">{log.plate}</span>
                          </div>
                          <span>{log.date}</span>
                          <div className="space-y-0.5 leading-none">
                            <span className="font-mono text-slate-500 font-bold">TXN{log.id.slice(-8).toUpperCase()}</span>
                            <span className="block text-[10px] text-slate-400 font-medium">via {log.method}</span>
                          </div>
                          <div className="flex justify-between items-center pr-2">
                            <strong className="text-slate-800">₹{log.amount.toLocaleString('en-IN')}</strong>
                            <button
                              onClick={() => alert(`Invoices statement PDF for transaction TXN${log.id.slice(-8).toUpperCase()} has been pushed to browser download folder.`)}
                              className="px-3 py-1.5 hover:bg-slate-100 border border-slate-205 rounded font-black text-[#1A3C8F] flex items-center gap-1 cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5" /> Bond Receipt
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB SETTINGS */}
              {activeTab === 'settings' && (
                <AccountSettings
                  policies={allPolicesMerged}
                  onSaveConfig={(updated) => {
                    // Update settings
                    if (updated.name) {
                      setProfileName(updated.name);
                    }
                  }}
                />
              )}
            </>
          )}

        </div>

      </div>

      {/* SECURE ONLINE PAYMENT GATEWAY CHECKOUT MODAL POPUP */}
      {checkoutPolicy && (
        <div className="fixed inset-0 bg-[#0A1F5C]/80 backdrop-blur-xs flex items-center justify-center p-4 z-[3000]">
          <div className="bg-white rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl relative block text-left animate-scaleUp">
            
            <div className="bg-[#1A3C8F] text-white p-5 flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-black text-blue-200">Simulated Payment Gateway</span>
                <h4 className="font-black text-sm tracking-tight flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-blue-200" /> Premium Cashless Checkout
                </h4>
              </div>
              <button
                onClick={() => setCheckoutPolicy(null)}
                className="w-8 h-8 rounded-full hover:bg-white/10 text-white flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            {paymentSuccess ? (
              <div className="p-8 text-center space-y-4 animate-fadeIn">
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto border-2 border-green-200 shadow-md">
                  <CheckCircle2 className="w-9 h-9 animate-bounce" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-[#0A1F5C] text-sm">Premium Payment Successful!</h4>
                  <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                    Your {checkoutPolicy.makeModel} policy contract record has been renewed for 1 additional year (valid till 14 March 2026). Check invoices.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCheckoutPaymentSubmit} className="p-6 space-y-5 text-xs font-semibold text-[#0A1F5C]">
                
                <div className="bg-slate-50 p-3.5 border rounded-xl divide-y text-xs text-left">
                  <div className="flex justify-between pb-2">
                    <span className="text-slate-400">Coverage Target:</span>
                    <strong className="text-slate-800">{checkoutPolicy.makeModel}</strong>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-slate-400">Total Premium Due:</span>
                    <strong className="text-base text-blue-600 font-extrabold">₹{checkoutPolicy.premiumPaid.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Choose payment auto-debit:</span>
                  <div className="grid grid-cols-2 gap-3">
                    
                    <button
                      type="button"
                      onClick={() => setPaymentChoice('upi')}
                      className={`p-3 border rounded-xl flex items-center justify-center gap-2 font-bold cursor-pointer transition-all ${
                        paymentChoice === 'upi' ? 'border-primary bg-[#1A3C8F]/5 text-[#1A3C8F]' : 'border-slate-200'
                      }`}
                    >
                      UPI Handle ID
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentChoice('card')}
                      className={`p-3 border rounded-xl flex items-center justify-center gap-2 font-bold cursor-pointer transition-all ${
                        paymentChoice === 'card' ? 'border-primary bg-[#1A3C8F]/5 text-[#1A3C8F]' : 'border-slate-200'
                      }`}
                    >
                      Saved Credit Card
                    </button>

                  </div>
                </div>

                {paymentChoice === 'upi' ? (
                  <div className="space-y-1 text-left">
                    <span className="block text-[10.5px] text-slate-400">Enter UPI ID Handle</span>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2.5 border rounded-xl focus:outline-none focus:border-blue-600 bg-slate-50 font-bold"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                    />
                  </div>
                ) : (
                  <div className="p-3.5 bg-slate-50 border rounded-xl space-y-1.5 text-left text-xs">
                    <span className="block text-[9px] text-slate-400 uppercase font-black">Authorized Credit Account:</span>
                    <p className="font-extrabold text-[#0A1F5C]">HDFC Priority Credit Card</p>
                    <p className="font-mono text-[10.5px] text-slate-450 leading-none">xxxx xxxx xxxx 2011 &bull; Valid: 12/29</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isPaying}
                  className="w-full py-3.5 bg-[#16A34A] hover:bg-green-700 text-white font-extrabold rounded-xl transition-all cursor-pointer shadow flex items-center justify-center gap-1.5"
                >
                  {isPaying ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Verifying OTP Securely...
                    </>
                  ) : (
                    `Authorize Payment (₹${checkoutPolicy.premiumPaid})`
                  )}
                </button>

              </form>
            )}

          </div>
        </div>
      )}

      {/* POPUP FULL MOBILE MODAL LIST DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#0A1F5C]/80 backdrop-blur-xs flex items-center justify-center p-4 z-[4000]">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-left relative block shadow-2xl animate-scaleUp">
            
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-4 top-4 hover:bg-slate-100 p-1 rounded-full cursor-pointer text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h4 className="font-extrabold text-base text-[#0A1F5C] tracking-tight border-b pb-2 mb-4">Aditya Portal Menu Navigations</h4>
            
            <div className="space-y-1.5 text-xs font-semibold">
              {navLinks.map(link => {
                const LinkIcon = link.icon;
                const isActive = activeTab === link.id && !selectedPolicyId;
                
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link)}
                    className={`w-full p-3.5 rounded-xl flex justify-between items-center transition-all cursor-pointer text-left ${
                      isActive ? 'bg-[#1A3C8F] text-white font-black' : 'hover:bg-slate-50 text-slate-650'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <LinkIcon className="w-4 h-4" />
                      {link.label}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-40" />
                  </button>
                );
              })}

              <button
                onClick={() => { setMobileMenuOpen(false); handleLogoutTrigger(); }}
                className="w-full p-3.5 rounded-xl flex items-center gap-2.5 text-red-500 hover:bg-red-50 hover:text-red-700 font-bold border-t border-slate-55 mt-2"
              >
                <LogOut className="w-4 h-4" /> Secure Log Out
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
