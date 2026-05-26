/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './store/AppContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';

// Pages
import { HomePage } from './pages/Home';
import { QuotePage } from './pages/Quote';
import { VehicleSearchPage } from './pages/VehicleSearch';
import { DashboardPage } from './pages/Dashboard';
import { LoginPage } from './pages/Login';
import { RegisterPage } from './pages/Register';
import { VerifyEmailPage } from './pages/VerifyEmail';
import { ForgotPasswordPage } from './pages/ForgotPassword';
import { FAQPage, AboutPage, ContactPage, PrivacyPage, TermsPage, SitemapPage } from './pages/SupportPages';
import { GarageLocatorPage } from './pages/GarageLocator';
import { BlogPage } from './pages/Blog';
import { NotFoundPage } from './pages/NotFound';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-[#F8FAFF]">
          
          {/* Main Global Header Navigation */}
          <Header />

          {/* Dynamic Main Body Content */}
          <main className="flex-grow">
            <Routes>
              {/* Primary landing path */}
              <Route path="/" element={<HomePage />} />
              
              {/* Quote Premium Calculator */}
              <Route path="/quote" element={<QuotePage />} />
              <Route path="/get-quote" element={<QuotePage />} />
              
              {/* India Ministry VAHAN plate checkups */}
              <Route path="/vehicle-lookup" element={<VehicleSearchPage />} />
              <Route path="/vehicle-search" element={<VehicleSearchPage />} />
              
              {/* Personal Policy claims hub */}
              <Route path="/dashboard" element={<DashboardPage />} />
              
              {/* Client Auth Gate with simulated Code verification */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/verify-email" element={<VerifyEmailPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/auth" element={<Navigate to="/login" replace />} />
              
              {/* Support accordion pages */}
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/sitemap" element={<SitemapPage />} />
              
              {/* Informational pages */}
              <Route path="/garage-locator" element={<GarageLocatorPage />} />
              <Route path="/blog" element={<BlogPage />} />
              
              {/* Fallback boundary */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          {/* Core regulatory compliance footer */}
          <Footer />

        </div>
      </Router>
    </AppProvider>
  );
}
