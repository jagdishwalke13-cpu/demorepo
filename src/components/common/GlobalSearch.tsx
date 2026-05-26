/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { 
  Search, 
  Sparkles, 
  ChevronRight, 
  CornerDownLeft, 
  X, 
  FileText, 
  Wrench, 
  HelpCircle,
  Shield, 
  MapPin, 
  CheckCircle,
  FileSearch2,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'pages' | 'garages' | 'faqs' | 'policies';
  path: string;
  badge?: string;
  icon?: React.ReactNode;
}

export const GlobalSearch: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'pages' | 'garages' | 'faqs' | 'policies'>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  
  const { policies } = useApp();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Set up event listeners for keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('amis-open-search', handleCustomOpen);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('amis-open-search', handleCustomOpen);
    };
  }, []);

  // Soft focus on open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
    }
  }, [isOpen]);

  // Comprehensive static data indexing for search capabilities
  const searchIndex: SearchItem[] = useMemo(() => {
    const items: SearchItem[] = [
      // == PAGES ==
      {
        id: 'p-home',
        title: 'Home & VAHAN Plate Query',
        subtitle: 'Aditya Motor portal homepage — check vehicle registrations on the unified VAHAN database.',
        category: 'pages',
        path: '/',
        badge: 'Core'
      },
      {
        id: 'p-quote',
        title: 'Get Free Motor Quote',
        subtitle: 'Instant calculator of Third Party, Comprehensive, Zero Depreciation policies with custom IDV tuning.',
        category: 'pages',
        path: '/quote',
        badge: 'Calculator'
      },
      {
        id: 'p-garage',
        title: 'Cashless Garage Locator Map',
        subtitle: 'Search Pune, Mumbai, Bangalore network repair shops offering direct cashless insurance claim surveys.',
        category: 'pages',
        path: '/garage-locator',
        badge: 'Workshops'
      },
      {
        id: 'p-dashboard',
        title: 'Customer Claim Hub & Policy Vault',
        subtitle: 'Manage your active vehicles, submit accident files, upload invoices, and check review statuses.',
        category: 'pages',
        path: '/dashboard',
        badge: 'Account'
      },
      {
        id: 'p-blog',
        title: 'Insurance Wisdom Knowledge Hub',
        subtitle: 'Expert tips on avoiding claims rejections, car maintenance guides, and regulatory IRDAI rule breakdowns.',
        category: 'pages',
        path: '/blog',
        badge: 'Insights'
      },
      {
        id: 'p-about',
        title: 'About Aditya Motor Team',
        subtitle: 'Company story, core vision, regulatory intermediate statements, and Baner Pune executive leadership team.',
        category: 'pages',
        path: '/about',
        badge: 'Company'
      },
      {
        id: 'p-contact',
        title: 'Connect with Grievance Officer',
        subtitle: 'Support phone numbers, support emails, Pune corporate office address, and contact feedback form.',
        category: 'pages',
        path: '/contact',
        badge: 'Support'
      },
      {
        id: 'p-faq',
        title: 'FAQ Motor Shield Helpdesk',
        subtitle: 'Answers to No Claim Bonus, IDV calculation, third party rules, and roadside assistance questions.',
        category: 'pages',
        path: '/faq',
        badge: 'Help'
      },
      {
        id: 'p-privacy',
        title: 'Privacy and Protection Policy',
        subtitle: 'How we secure client mobile records, encrypt credit card checkouts, and comply with IRDAI rules.',
        category: 'pages',
        path: '/privacy',
        badge: 'Legal'
      },
      {
        id: 'p-terms',
        title: 'Terms of Use & License Agreements',
        subtitle: 'Eligibility requirements, Pune court arbitration terms, cancellation payouts, and claim warranties.',
        category: 'pages',
        path: '/terms',
        badge: 'Legal'
      },
      {
        id: 'p-sitemap',
        title: 'Full Visual Site Index Mapping',
        subtitle: 'Structured visual chart of all automobile insurance offerings, legal clauses, and active support guides.',
        category: 'pages',
        path: '/sitemap',
        badge: 'SEO Index'
      },

      // == COOPERATIVE MOCK GARAGES ==
      {
        id: 'g-amis',
        title: 'Aditya Premium Auto Care',
        subtitle: 'Baner Road, opposite TechPark Building, Pune - 411045. Rating: 4.8★. Key insurers: HDFC, Bajaj, Tata, ICICI.',
        category: 'garages',
        path: '/garage-locator?select=gar-01',
        badge: 'Pune'
      },
      {
        id: 'g-sai',
        title: 'Sai Motor Works & Denting',
        subtitle: 'SB Road, near Shivaji Nagar, Pune - 411016. Rating: 4.4★. Key insurers: ICICI Lombard, Acko, SBI.',
        category: 'garages',
        path: '/garage-locator?select=gar-02',
        badge: 'Pune'
      },
      {
        id: 'g-metro',
        title: 'Metro Speed 24/7 Collision Care',
        subtitle: 'Sakinaka Junction, Mumbai - 400072. Rating: 4.9★. Open 24/7. EV battery support. All insurers covered.',
        category: 'garages',
        path: '/garage-locator?select=gar-03',
        badge: 'Mumbai'
      },
      {
        id: 'g-deccan',
        title: 'Deccan Cargo Carriage Workshop',
        subtitle: 'Pimpri Chinchwad, Pune - 411019. Rating: 4.2★. Commercial vehicles and heavy truck collision towing specialists.',
        category: 'garages',
        path: '/garage-locator?select=gar-04',
        badge: 'Pimpri'
      },

      // == KEY FAQs ==
      {
        id: 'f-docs',
        title: 'FAQ: What documents are needed to file a claims file?',
        subtitle: 'Driving License copy, RC smartcard registration, insurance copy, and neat photo uploads of damaged panels.',
        category: 'faqs',
        path: '/faq?q=documents',
        badge: 'Claims'
      },
      {
        id: 'f-ncb',
        title: 'FAQ: Can I transfer my No Claim Bonus (NCB) discount?',
        subtitle: 'Yes! NCB belongs to you, not the car. Obtain an NCB certificate from your old vehicle provider to save up to 50%.',
        category: 'faqs',
        path: '/faq?q=ncb',
        badge: 'Bonuses'
      },
      {
        id: 'f-cashless',
        title: 'FAQ: How long does a cashless surveyor settlement check take?',
        subtitle: 'Typically within 4 hours. Once the surveyor signs the cashless claim, repair work commences immediately with no client cash.',
        category: 'faqs',
        path: '/faq?q=cashless',
        badge: 'Process'
      },
      {
        id: 'f-idv',
        title: 'FAQ: What is IDV and how is depreciation scaled?',
        subtitle: 'Insured Declared Value is the maximum sum insured of the car, matching manufacturer billing minus statutory year-wear charts.',
        category: 'faqs',
        path: '/faq?q=idv',
        badge: 'Pricing'
      }
    ];

    // == COALESCED USER POLICIES (DYNAMIC FROM APP STATE) ==
    policies.forEach(policy => {
      items.push({
        id: `pol-${policy.id}`,
        title: `Policy Receipt: ${policy.makeModel} (${policy.plateNumber})`,
        subtitle: `Policy #${policy.policyNo} — Sum Insured Premium ₹${policy.premiumPaid.toLocaleString('en-IN')}. Expires on ${policy.endDate}.`,
        category: 'policies',
        path: `/dashboard?policy=${policy.id}`,
        badge: policy.status
      });
    });

    return items;
  }, [policies]);

  // Filter criteria execution
  const filteredItems = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    
    return searchIndex.filter(item => {
      // Category lock
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Content matched
      if (normalizedQuery === '') return true;
      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.subtitle.toLowerCase().includes(normalizedQuery) ||
        item.badge?.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query, selectedCategory, searchIndex]);

  // Reset active cursor index upon search edits
  useEffect(() => {
    setActiveIndex(0);
  }, [query, selectedCategory]);

  const handleSelect = (item: SearchItem) => {
    setIsOpen(false);
    navigate(item.path);
  };

  // Keyboard navigation overrides within open panel
  const handlePanelKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(prev => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(prev => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[activeIndex]) {
        handleSelect(filteredItems[activeIndex]);
      }
    }
  };

  return (
    <>
      {/* Floating Spotlight Launcher Button in Header is matched via Header clicks, or user press Cmd+K */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-[10vh] px-4">
            
            {/* Backdrop glassmorphism background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs cursor-pointer"
              onClick={() => setIsOpen(false)}
            />

            {/* Spotlight Container Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -20 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-150 overflow-hidden flex flex-col max-h-[60vh]"
              onKeyDown={handlePanelKeyDown}
            >
              
              {/* Search Header input bar */}
              <div className="flex items-center gap-3 px-6 py-4.5 border-b border-gray-150 relative">
                <Search className="w-5 h-5 text-gray-400 shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search policies, garages, help questions, quotes..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-slate-800 text-sm focus:ring-0 placeholder-gray-400 font-semibold"
                />
                
                <div className="flex items-center gap-1.5 font-sans">
                  <span className="hidden sm:inline-flex items-center text-[10px] text-gray-400 bg-gray-100 hover:bg-gray-150 border px-1.5 py-0.5 rounded-md font-bold">ESC</span>
                  <button 
                    onClick={() => setIsOpen(false)} 
                    className="p-1 hover:bg-gray-100 text-gray-400 hover:text-gray-700 rounded-md transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Categories Navigation Badges */}
              <div className="flex px-4 py-2 bg-slate-50 border-b border-gray-100 overflow-x-auto gap-1">
                {(['all', 'pages', 'garages', 'faqs', 'policies'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-xxs tracking-wider font-poppins font-extrabold uppercase px-3 py-1 rounded-full border transition-all cursor-pointer ${
                      selectedCategory === cat 
                        ? 'bg-[#0A1F5C] text-white border-[#0A1F5C] shadow-sm' 
                        : 'bg-white text-gray-500 border-gray-200 hover:text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {cat === 'all' ? '🔍 All Results' : cat === 'pages' ? '📄 Pages' : cat === 'garages' ? '🛠️ Workshops' : cat === 'faqs' ? '❓ FAQs' : '🛡️ My Policies'}
                  </button>
                ))}
              </div>

              {/* Search Results list layout */}
              <div ref={listRef} className="flex-grow overflow-y-auto p-3 max-h-[35vh] space-y-1">
                {filteredItems.length === 0 ? (
                  <div className="text-center py-10 space-y-2 font-poppins">
                    <span className="text-2xl block">🔍</span>
                    <p className="text-sm font-bold text-[#0A1F5C]">No matches for "{query}"</p>
                    <p className="text-xs text-gray-400">Try modifying spelling or looking under other categories tabs above.</p>
                  </div>
                ) : (
                  filteredItems.map((item, index) => {
                    const isSelected = activeIndex === index;
                    
                    // Assign category-specific icons on-the-fly
                    let categoryIcon = <FileText className="w-4.5 h-4.5 text-blue-500" />;
                    if (item.category === 'garages') {
                      categoryIcon = <Wrench className="w-4.5 h-4.5 text-amber-500" />;
                    } else if (item.category === 'faqs') {
                      categoryIcon = <HelpCircle className="w-4.5 h-4.5 text-cyan-500" />;
                    } else if (item.category === 'policies') {
                      categoryIcon = <Shield className="w-4.5 h-4.5 text-emerald-500" />;
                    }

                    return (
                      <div
                        key={item.id}
                        onClick={() => handleSelect(item)}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={`flex items-start gap-4 p-3 rounded-xl transition-all cursor-pointer border select-none ${
                          isSelected 
                            ? 'bg-blue-50/70 border-blue-200 shadow-xs' 
                            : 'bg-transparent border-transparent'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${isSelected ? 'bg-white shadow-xs text-blue-600' : 'bg-slate-100 text-gray-500'} transition-colors shrink-0`}>
                          {categoryIcon}
                        </div>
                        
                        <div className="flex-grow text-left space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-extrabold text-[#051A4C]">{item.title}</span>
                            {item.badge && (
                              <span className={`text-[9px] font-bold px-2 py-0.25 rounded-md border tracking-wider uppercase inline-block ${
                                item.badge === 'Active' 
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                                  : 'bg-blue-50 text-blue-700 border-blue-100'
                              }`}>
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xxs sm:text-xs text-gray-500 font-medium leading-relaxed font-sans line-clamp-1 sm:line-clamp-2">
                            {item.subtitle}
                          </p>
                        </div>

                        <ChevronRight className={`w-4 h-4 self-center text-gray-300 transition-transform shrink-0 ${isSelected ? 'translate-x-1 text-blue-500' : ''}`} />
                      </div>
                    );
                  })
                )}
              </div>

              {/* Spotlight Statusbar Footer */}
              <div className="px-6 py-3 bg-slate-50 border-t border-gray-150 flex items-center justify-between text-xxs font-bold text-gray-400">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1"><span className="text-slate-600">↑↓</span> Navigate</span>
                  <span className="flex items-center gap-1 font-mono"><CornerDownLeft className="w-3 h-3 text-slate-500" /> Select</span>
                </div>
                <div>
                  Featured results count: <span className="text-slate-600 font-extrabold font-mono">{filteredItems.length}</span>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
