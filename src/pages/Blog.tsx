/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { SeoHelper } from '../components/common/SEOHelper';
import { 
  Calendar, 
  Clock, 
  ChevronRight, 
  BookOpen, 
  Search, 
  Tag, 
  Share2, 
  ThumbsUp, 
  X, 
  Bookmark,
  Sparkles,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { createBreadcrumbSchema, createWebPageSchema, toPublicUrl } from '../utils/seo';

// Interfaces
interface Article {
  id: string;
  title: string;
  excerpt: string;
  contentHtml: React.ReactNode; // Detailed full rich article layout
  category: 'Tips' | 'News' | 'Guides' | 'Claim Stories' | 'Legal';
  date: string;
  readTime: string;
  imageUrl: string;
  author: string;
  likes: number;
}

// 6 sample articles requested by the user
const BLOG_ARTICLES: Article[] = [
  {
    id: 'art-01',
    title: '10 Things That Void Your Car Insurance Claim',
    excerpt: 'Think your comprehensive policy covers everything? Think again. From secondary damages to delayed reporting, learn the critical errors that trigger immediate rejection of claims from surveyors.',
    category: 'Tips',
    date: 'April 20, 2026',
    readTime: '6 min read',
    imageUrl: '🚙',
    author: 'Aditya Kumar (CEO)',
    likes: 245,
    contentHtml: (
      <div className="space-y-4">
        <p className="lead font-medium text-slate-700">Filing a motor claim can seem simple, but insurers function under strict guidelines regulated by IRDAI. Committing major or minor errors during or after a breakdown can void your entire payout. Here is the list of top 10 things you must avoid:</p>
        
        <ol className="list-decimal list-inside space-y-3 pl-2 text-slate-600">
          <li><strong>Driving without a valid physical or digital license:</strong> If your license is expired or of the wrong vehicle class, your claim is instantly disqualified.</li>
          <li><strong>Delay in notifying Aditya’s desk:</strong> IRDAI advises registering motor accident losses within 24–48 hours. Delayed logging without police backing may trigger claims exclusion.</li>
          <li><strong>Consequential Damage:</strong> If you restart or force-crank your flooded engine, causing hydrostatic lock, the insurer will deny coverage for the subsequent engine damage.</li>
          <li><strong>Unlawful Commercial usage:</strong> Using a private registration white plate car as a commercial taxi instantly voids indemnity clauses.</li>
          <li><strong>Unapproved Fuel Modification:</strong> Adding CNG kits or LPG tanks without RTO endorsement and prior insurer notification is an illegal contract breach.</li>
          <li><strong>Refusing or avoiding blood-alcohol checks:</strong> Claims involving driving under the influence are strictly rejected, including criminal charges.</li>
          <li><strong>Overloading beyond payload limits:</strong> Heavy vehicles or commercial cabs packed above capacity violate basic safety laws.</li>
          <li><strong>Towing uncertified heavy weight:</strong> Hooking trailing weights that cause stability damage without explicit towing add-ons.</li>
          <li><strong>Inaccurate IDV representation on prior renewal:</strong> Providing falsified NCB certificates of previous years.</li>
          <li><strong>Repairing without surveyor inspect clearance:</strong> Dismantling parts before an authorized surveyor documents damage factors.</li>
        </ol>

        <div className="bg-red-50 border border-red-200 p-4 rounded-xl text-xs text-red-900 flex items-start gap-2.5 mt-4">
          <ShieldAlert className="w-5 h-5 shrink-0 text-red-650" />
          <span>💡 <strong>Quick Fix:</strong> In case of an accident on Pune/Mumbai roads, do active photography, file a GD or FIR, and immediately upload them to the Aditya Safe Document Vault on your Personal Dashboard. Doing this secures your payout eligibility!</span>
        </div>
      </div>
    )
  },
  {
    id: 'art-02',
    title: "How to Calculate Your Car's IDV in 2024",
    category: 'Guides',
    excerpt: 'Insured Declared Value is the maximum amount your insurer will pay in case of theft or total wreckage. Setting this value incorrectly can cost you lakhs. Here is our step-by-step masterclass.',
    date: 'May 12, 2026',
    readTime: '8 min read',
    imageUrl: '📊',
    author: 'Rajesh Gupta (CTO)',
    likes: 182,
    contentHtml: (
      <div className="space-y-4 text-slate-600">
        <p>IDV (Insured Declared Value) serves as the legal current market valuation of your vehicle. It is calculated by taking the manufacturer's listed selling price and subtracting standard age-based depreciation percentages specified by Indian insurance directives.</p>
        
        <h4 className="font-bold text-[#0A1F5C] text-sm pt-2">Standard Depreciation Grid under Indian Tariff Rules:</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border border-slate-100 rounded-xl overflow-hidden font-medium">
            <thead className="bg-[#F8FAFF] text-[#0A1F5C] font-bold">
              <tr>
                <th className="p-3">Vehicle Age Bracket</th>
                <th className="p-3">Fixed Depreciation Deduction %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="p-2.5">Up to 6 Months</td><td className="p-2.5 font-bold text-slate-800">5%</td></tr>
              <tr><td className="p-2.5">6 Months to 1 Year</td><td className="p-2.5 font-bold text-slate-800">15%</td></tr>
              <tr><td className="p-2.5">1 Year to 2 Years</td><td className="p-2.5 font-bold text-slate-800">20%</td></tr>
              <tr><td className="p-2.5">2 Years to 3 Years</td><td className="p-2.5 font-bold text-slate-800">30%</td></tr>
              <tr><td className="p-2.5">3 Years to 4 Years</td><td className="p-2.5 font-bold text-slate-800">40%</td></tr>
              <tr><td className="p-2.5">4 Years to 5 Years</td><td className="p-2.5 font-bold text-slate-800">50%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="font-sans">For vehicles older than 5 years, the IDV is determined based on mutual agreement between the owner and Aditya Motor Services, usually through an independent surveyor's valuation. Setting a lower IDV reduces your monthly premium by up to 10%, but exposes you to severe financial loss in case of complete vehicle theft.</p>
      </div>
    )
  },
  {
    id: 'art-03',
    title: 'New Traffic Rules 2024 — What Drivers Must Know',
    category: 'News',
    excerpt: 'The Ministry of Road Transport is introducing severe penalty structural increases and automated AI speed detection grids. Check the revised fine amounts to stay legally clear and protect your license.',
    date: 'May 22, 2026',
    readTime: '5 min read',
    imageUrl: '🚨',
    author: 'Priya Sharma (Operations)',
    likes: 412,
    contentHtml: (
      <div className="space-y-4 text-slate-600">
        <p>The revised Indian Motor Vehicles Act introduces massive fine scales and electronic speed traps monitored automatically via telemetry highway sensors. Here is the fast track guide of the 2024/2026 penalties you must review:</p>
        
        <ul className="list-disc list-inside space-y-2.5 text-xs sm:text-sm pl-2">
          <li><strong>Driving Over Speed Limits:</strong> Fines increased from ₹400 to <strong>₹1,000 - ₹2,000</strong> plus license suspension on repeating occurrences.</li>
          <li><strong>Drunk Driving:</strong> Imprisonment up to 6 months and/or a heavy penalty up to <strong>₹10,000</strong> for the first offense.</li>
          <li><strong>Driving without valid Insurances:</strong> Fine is fixed at <strong>₹2,000</strong> and/or 3 months imprisonment.</li>
          <li><strong>Not wearing standard helmets (Two Wheeler):</strong> <strong>₹1,000 fine</strong> and temporary 3 Month license suspension.</li>
          <li><strong>Using handheld phones while driving:</strong> Fines capped at <strong>₹5,000</strong> for standard passenger cars.</li>
        </ul>

        <div className="bg-blue-50 p-4 border border-blue-150 rounded-xl text-xs text-slate-700">
          ℹ️ <strong>Digital Copy Check:</strong> Showing physical hardcopies is no longer mandatory. You can legally display registration and active policy records via government-app Digilocker or directly using your Aditya Wallet screens.
        </div>
      </div>
    )
  },
  {
    id: 'art-04',
    title: 'Zero Depreciation vs Regular — Which is Better?',
    category: 'Tips',
    excerpt: 'Is the 15% extra premium for Zero Dep cover worth the investment? We compare claim examples side-by-side to show you how a plastic bumper replacement can wipe out massive out-of-pocket costs.',
    date: 'May 25, 2026',
    readTime: '7 min read',
    imageUrl: '🛡️',
    author: 'Aditya Kumar (CEO)',
    likes: 319,
    contentHtml: (
      <div className="space-y-4 text-slate-600">
        <p>When selecting a plan, users are often confused by the "Zero Depreciation" add-on. Here is a realistic scenario comparing a bumper damage claim on a mid-size SUV (under 2 years old) with a repair invoice of ₹30,000:</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-red-50/50 border border-red-100 rounded-2xl">
            <h5 className="font-bold text-red-900 border-b border-red-200/50 pb-1.5 md:text-sm text-xs">Standard Comprehensive Policy</h5>
            <ul className="space-y-1.5 text-xs text-red-800 mt-2">
              <li>• Insurer pays glass parts (100%)</li>
              <li>• Insurer pays plastic/rubber (only 50%)</li>
              <li>• Fiber glass parts deducted (30%)</li>
              <li>• Out-of-pocket payment: <strong>₹12,500</strong></li>
            </ul>
          </div>
          <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl">
            <h5 className="font-bold text-emerald-900 border-b border-emerald-250/50 pb-1.5 md:text-sm text-xs">Zero-Dep Premium Cover</h5>
            <ul className="space-y-1.5 text-xs text-emerald-800 mt-2">
              <li>• Insurer pays body parts (100%)</li>
              <li>• Insurer pays plastic parts (100%)</li>
              <li>• Insurer pays fiber glass (100%)</li>
              <li>• Out-of-pocket payment: <strong>₹0 + mandatory file deductible</strong></li>
            </ul>
          </div>
        </div>

        <p>If your vehicle is less than 5 years old, buying the Zero Depreciation add-on is a necessary shield. It immediately protects your bank savings against expensive bumper or fiber replacements.</p>
      </div>
    )
  },
  {
    id: 'art-05',
    title: 'How to File a Motor Claim Online — Step by Step',
    category: 'Guides',
    excerpt: 'A complete walkthrough of filing digital motor insurance claims. We cover everything from click-to-photo guidelines, claim desk surveyor checks, to direct cashless garage approvals.',
    date: 'May 26, 2026',
    readTime: '10 min read',
    imageUrl: '📲',
    author: 'Meena Patel (Customer Relations)',
    likes: 295,
    contentHtml: (
      <div className="space-y-4 text-slate-600">
        <p>Going through an accident is intense, but filing a claim doesnâ€™t have to be. We have consolidated our digital claim pipeline into a few transparent steps:</p>
        
        <div className="space-y-3.5">
          <div className="flex gap-3 items-start">
            <span className="w-6 h-6 bg-[#2563EB] text-white shrink-0 font-bold rounded-full flex items-center justify-center text-xs">1</span>
            <div>
              <p className="font-bold text-[#0A1F5C] text-xs sm:text-sm">Secure the Scene & Snap Photos</p>
              <p className="text-xs text-slate-500 mt-0.5">Ensure vehicle passenger safety. Take detailed, high-contrast photos showing license numbers, impact angles, and third-party damages.</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-6 h-6 bg-[#2563EB] text-white shrink-0 font-bold rounded-full flex items-center justify-center text-xs">2</span>
            <div>
              <p className="font-bold text-[#0A1F5C] text-xs sm:text-sm">Log in and Initiate the claim</p>
              <p className="text-xs text-slate-500 mt-0.5">Navigate to your Aditya Motor Dashboard, select the damaged vehicle, and click "File a Claim". Fill in the date, time, and accident narration.</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-6 h-6 bg-[#2563EB] text-white shrink-0 font-bold rounded-full flex items-center justify-center text-xs">3</span>
            <div>
              <p className="font-bold text-[#0A1F5C] text-xs sm:text-sm">Book Partner Cashless towing</p>
              <p className="text-xs text-slate-500 mt-0.5">Select a cashless garage from our map locator. Aditya’s customer assistance team will coordinate a roadside towing truck to transport your vehicle safely.</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-6 h-6 bg-[#2563EB] text-white shrink-0 font-bold rounded-full flex items-center justify-center text-xs">4</span>
            <div>
              <p className="font-bold text-[#0A1F5C] text-xs sm:text-sm">Direct Surveyor Approval</p>
              <p className="text-xs text-slate-500 mt-0.5">Once the surveyor validates the digital repair sheet, parts orders begin. Over 95% of claims on our system receive approval without manual signature iterations.</p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'art-06',
    title: 'Top 5 Mistakes to Avoid When Buying Car Insurance',
    category: 'Tips',
    excerpt: 'Are you buying policies purely based on lowest premium results? You might be leaving critical coverages out. From hiding driving records to skipping add-ons, avoid these common traps.',
    date: 'May 26, 2026',
    readTime: '6 min read',
    imageUrl: '🛑',
    author: 'Meena Patel (Customer Relations)',
    likes: 418,
    contentHtml: (
      <div className="space-y-4 text-slate-600">
        <p>Purchasing motor insurance is often done in a hurry, which leads to major exposure when accidents occur. Here are the top 5 mistakes premium owners make:</p>
        
        <ol className="list-decimal list-inside space-y-3 pl-2 text-xs sm:text-sm">
          <li><strong>Hiding previous claim history:</strong> Concealing claims to cheat and obtain a higher No Claim Bonus (NCB) can lead to complete policy cancellation during surveyor checks.</li>
          <li><strong>Selecting the lowest IDV:</strong> Setting your car value artificially low lowers the policy cost slightly, but leaves you short by lakhs if the vehicle is stolen.</li>
          <li><strong>Skipping Consumables Cover:</strong> Insurers do not cover lubricating oils, coolant, coolant filters, or AC gas in standard claims. Adding this tiny rider saves you thousands during engine work.</li>
          <li><strong>Forgetting Personal Accident cover:</strong> The mandatory personal accident coverage provides financial protection for the driver; skipping this is illegal and risky.</li>
          <li><strong>Not reading boundaries on third-party property damage:</strong> Standard packages limit liability payouts; upgrading to comprehensive protects against massive public liabilities.</li>
        </ol>
      </div>
    )
  }
];

export const BlogPage: React.FC = () => {
  // Query state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Tips' | 'News' | 'Guides' | 'Claim Stories' | 'Legal'>('All');
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);
  
  // Simulated article bookmarks
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [articleLikes, setArticleLikes] = useState<Record<string, number>>({});

  const categories = ['All', 'Tips', 'News', 'Guides', 'Claim Stories', 'Legal'];

  // Incremental like function
  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setArticleLikes(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  // Bookmark toggle
  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Filter logic
  const filteredArticles = useMemo(() => {
    return BLOG_ARTICLES.filter(article => {
      // Category filter
      if (selectedCategory !== 'All' && article.category.toLowerCase() !== selectedCategory.toLowerCase()) {
        return false;
      }
      // Text search
      const q = searchQuery.toLowerCase().trim();
      if (q) {
        const titleMatch = article.title.toLowerCase().includes(q);
        const excerptMatch = article.excerpt.toLowerCase().includes(q);
        const categoryMatch = article.category.toLowerCase().includes(q);
        const authorMatch = article.author.toLowerCase().includes(q);
        if (!titleMatch && !excerptMatch && !categoryMatch && !authorMatch) {
          return false;
        }
      }
      return true;
    });
  }, [searchQuery, selectedCategory]);

  const blogSchema = [
    createWebPageSchema({
      name: 'Motor Insurance Blog',
      path: '/blog',
      description:
        'Read guides, claim tips, renewal advice, and vehicle insurance explainers for Indian drivers and riders.'
    }),
    createBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' }
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Aditya Motor Blog',
      url: toPublicUrl('/blog'),
      description:
        'Expert articles on motor insurance, claims, renewals, road rules, and coverage decisions in India.',
      blogPost: BLOG_ARTICLES.map((article) => ({
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.excerpt,
        datePublished: article.date,
        author: {
          '@type': 'Person',
          name: article.author
        }
      }))
    }
  ];

  return (
    <div className="bg-[#F8FAFF] min-h-screen pb-16">
      <SeoHelper
        title="Motor Insurance Blog and Claim Guides"
        description="Explore motor insurance guides, claim tips, legal updates, and renewal advice for Indian vehicle owners."
        keywords="motor insurance blog, claim guide, car insurance tips, vehicle insurance articles, road rules India"
        canonicalPath="/blog"
        schema={blogSchema}
      />
      
      {/* 1. HERO BANNER */}
      <div className="bg-gradient-to-r from-[#0A1F5C] via-[#1A3C8F] to-[#2563EB] text-white py-14 px-4 relative overflow-hidden text-center">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -ml-20 -mt-20 pointer-events-none" />
        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <span className="inline-flex items-center gap-1 bg-white/10 text-yellow-300 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> Motor Shield Knowledge Hub
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-poppins tracking-tight">The Aditya Motor Blog</h1>
          <p className="text-blue-100 max-w-xl mx-auto text-sm md:text-base font-medium">
            Stay legally safe, make smart purchase decisons, and avoid regulatory claim traps with masterclass guides from leading Indian survey professionals.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-xl border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Real-time filter category tabs */}
          <div className="flex flex-wrap gap-1.5 items-center justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as any)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer select-none ${
                  selectedCategory === cat 
                    ? 'bg-[#2563EB] text-white shadow-md' 
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-[#0A1F5C]'
                }`}
              >
                {cat === 'All' ? '📚 View All' : cat}
              </button>
            ))}
          </div>

          {/* Quick search input */}
          <div className="relative w-full md:w-72">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search articles & guides..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#2563EB] text-xs font-semibold"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

        </div>
      </div>

      {/* 2. ARTICLES GRID */}
      <div className="max-w-7xl mx-auto px-4 mt-8">
        
        {filteredArticles.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-3xl p-16 text-center space-y-4">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
            <div>
              <p className="text-base font-bold text-[#0A1F5C]">No articles matched "{searchQuery}"</p>
              <p className="text-gray-500 text-xs mt-1">Try testing other categories or checking spelling.</p>
            </div>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="px-4 py-2.5 bg-[#0a1f5c] text-white font-bold text-xs rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => {
              const isBookmarked = bookmarkedIds.includes(article.id);
              const totalLikes = article.likes + (articleLikes[article.id] || 0);
              
              return (
                <motion.article
                  key={article.id}
                  layoutId={`article-${article.id}`}
                  className="bg-white rounded-3xl overflow-hidden border border-gray-150 shadow-xs hover:shadow-lg transition-all flex flex-col"
                >
                  {/* Aspect Card Thumbnail */}
                  <div className="h-44 bg-gradient-to-tr from-[#1A3C8F]/10 to-[#2563EB]/10 flex items-center justify-center relative border-b border-gray-100 select-none">
                    <span className="text-5xl">{article.imageUrl}</span>
                    
                    {/* Category Badge absolute */}
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#0A1F5C] font-black text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-sm border border-gray-100">
                      {article.category}
                    </span>

                    {/* Bookmark handle */}
                    <button
                      onClick={(e) => toggleBookmark(article.id, e)}
                      className={`absolute top-4 right-4 p-1.5 rounded-full transition-all bg-white hover:scale-105 shadow-sm border border-gray-100 ${
                        isBookmarked ? 'text-[#2563EB] fill-current' : 'text-gray-400 hover:text-slate-700'
                      }`}
                      title={isBookmarked ? 'Bookmarked' : 'Add to reading list'}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      
                      {/* Meta Date & Read Time */}
                      <div className="flex items-center gap-3 text-xxs font-extrabold text-gray-400 uppercase tracking-wide">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {article.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {article.readTime}
                        </span>
                      </div>

                      {/* Heading */}
                      <h3 className="text-[#0A1F5C] font-black font-poppins text-base leading-snug hover:text-[#2563EB] transition-colors cursor-pointer" onClick={() => setReadingArticle(article)}>
                        {article.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>

                    </div>

                    {/* Bottom strip actions */}
                    <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                      
                      {/* Author */}
                      <div className="text-xxs sm:text-xs">
                        <span className="text-gray-400 block font-medium uppercase text-[8px]">Expert Writer</span>
                        <span className="font-extrabold text-[#0D246C]">{article.author}</span>
                      </div>

                      {/* Read More button */}
                      <button
                        onClick={() => setReadingArticle(article)}
                        style={{ display: 'inline-flex', alignItems: 'center' }}
                        className="py-1.5 px-3 bg-blue-50 text-[#2563EB] hover:bg-[#2563EB] hover:text-white font-bold text-xs rounded-xl transition-all gap-1 cursor-pointer"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>

                    </div>

                  </div>

                </motion.article>
              );
            })}
          </div>
        )}

      </div>

      {/* 3. EXPANDABLE READING OVERLAY */}
      <AnimatePresence>
        {readingArticle && (
          <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4">
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setReadingArticle(null)}
              className="fixed inset-0 bg-black"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-150 relative z-50 flex flex-col max-h-[85vh] font-sans"
            >
              
              {/* Header block */}
              <div className="p-6 bg-[#0A1F5C] text-white relative">
                <button
                  onClick={() => setReadingArticle(null)}
                  className="absolute top-5 right-5 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all cursor-pointer"
                  aria-label="Close reading view"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="space-y-2 text-left pr-10">
                  <span className="bg-[#2563EB] text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded">
                    {readingArticle.category}
                  </span>
                  
                  <h2 className="text-xl md:text-2xl font-black font-poppins text-white leading-tight">
                    {readingArticle.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 font-medium">
                    <span>By <strong>{readingArticle.author}</strong></span>
                    <span>•</span>
                    <span>{readingArticle.date}</span>
                    <span>•</span>
                    <span>{readingArticle.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Rich contents area */}
              <div className="p-6 md:p-8 overflow-y-auto leading-relaxed text-left flex-1 custom-scrollbar">
                
                {/* Dynamically render rich content structure from mock database */}
                {readingArticle.contentHtml}

              </div>

              {/* Share & Feedback actions footer */}
              <div className="p-4 bg-slate-50 border-t border-gray-150 flex items-center justify-between select-none">
                <button
                  onClick={(e) => handleLike(readingArticle.id, e)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 active:scale-95 transition-all"
                >
                  <ThumbsUp className="w-4 h-4 text-blue-500 fill-current" />
                  <span>Recommend ({readingArticle.likes + (articleLikes[readingArticle.id] || 0)})</span>
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Interstellar link copied to clipboard: ' + window.location.href);
                  }}
                  className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-100 transition-all"
                >
                  <Share2 className="w-4 h-4 text-gray-500" />
                  <span>Share Article</span>
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
