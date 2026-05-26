/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Policy, Claim, InsurancePlan, QuoteInput } from '../types';
import { INITIAL_MOCK_POLICIES, INITIAL_MOCK_CLAIMS } from '../utils/constants';

interface AppContextType {
  user: User | null;
  policies: Policy[];
  claims: Claim[];
  quoteInput: QuoteInput | null;
  generatedPlans: InsurancePlan[] | null;
  selectedPlan: InsurancePlan | null;
  login: (name: string, email: string, phone: string) => void;
  logout: () => void;
  setQuoteDetails: (input: QuoteInput, plans: InsurancePlan[]) => void;
  selectPlan: (plan: InsurancePlan | null) => void;
  purchasePolicy: (plan: InsurancePlan, input: QuoteInput) => Policy;
  renewPolicy: (policyId: string) => void;
  fileClaim: (claim: Omit<Claim, 'claimNo' | 'status' | 'timeline'>) => Claim;
  updateClaimStatus: (claimNo: string, nextStatus: Claim['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize user. If none, start with a pre-created demo to make the app's dashboard instantly populated but log-outable
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('amis_user');
    if (saved) return JSON.parse(saved);
    // Initial premium default client credentials (consistent with seed VAHAN policies)
    const demoUser = {
      id: 'usr-901',
      name: 'Rahul Anand Sharma',
      email: 'rahul.sharma@gmail.com',
      phone: '+91 98765 43210'
    };
    localStorage.setItem('amis_user', JSON.stringify(demoUser));
    return demoUser;
  });

  const [policies, setPolicies] = useState<Policy[]>(() => {
    const saved = localStorage.getItem('amis_policies');
    if (saved) return JSON.parse(saved);
    return INITIAL_MOCK_POLICIES;
  });

  const [claims, setClaims] = useState<Claim[]>(() => {
    const saved = localStorage.getItem('amis_claims');
    if (saved) return JSON.parse(saved);
    return INITIAL_MOCK_CLAIMS;
  });

  const [quoteInput, setQuoteInput] = useState<QuoteInput | null>(() => {
    const saved = localStorage.getItem('amis_quote_input');
    return saved ? JSON.parse(saved) : null;
  });

  const [generatedPlans, setGeneratedPlans] = useState<InsurancePlan[] | null>(() => {
    const saved = localStorage.getItem('amis_generated_plans');
    return saved ? JSON.parse(saved) : null;
  });

  const [selectedPlan, setSelectedPlan] = useState<InsurancePlan | null>(() => {
    const saved = localStorage.getItem('amis_selected_plan');
    return saved ? JSON.parse(saved) : null;
  });

  // Sync to localstorage
  useEffect(() => {
    localStorage.setItem('amis_policies', JSON.stringify(policies));
  }, [policies]);

  useEffect(() => {
    localStorage.setItem('amis_claims', JSON.stringify(claims));
  }, [claims]);

  const login = (name: string, email: string, phone: string) => {
    const loggedUser: User = {
      id: `usr-${Math.floor(Math.random() * 900) + 100}`,
      name,
      email,
      phone
    };
    setUser(loggedUser);
    localStorage.setItem('amis_user', JSON.stringify(loggedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('amis_user');
    // Clear quote temporary progress (leave histories untouched)
    setQuoteInput(null);
    setGeneratedPlans(null);
    setSelectedPlan(null);
    localStorage.removeItem('amis_quote_input');
    localStorage.removeItem('amis_generated_plans');
    localStorage.removeItem('amis_selected_plan');
  };

  const setQuoteDetails = (input: QuoteInput, plans: InsurancePlan[]) => {
    setQuoteInput(input);
    setGeneratedPlans(plans);
    localStorage.setItem('amis_quote_input', JSON.stringify(input));
    localStorage.setItem('amis_generated_plans', JSON.stringify(plans));
  };

  const selectPlan = (plan: InsurancePlan | null) => {
    setSelectedPlan(plan);
    if (plan) {
      localStorage.setItem('amis_selected_plan', JSON.stringify(plan));
    } else {
      localStorage.removeItem('amis_selected_plan');
    }
  };

  const purchasePolicy = (plan: InsurancePlan, input: QuoteInput): Policy => {
    const newPolicy: Policy = {
      id: `pol-${Math.floor(Math.random() * 9000) + 1000}`,
      policyNo: `POL-AMIS-${Math.floor(Math.random() * 9000000) + 1000000}`,
      planName: plan.name,
      vehicleType: input.vehicleType,
      plateNumber: input.plateNumber || 'TBO (To Be Obtained)',
      makeModel: input.makeModel,
      premiumPaid: plan.totalPremium,
      startDate: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-'),
      endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-'),
      status: 'Active',
      ownerName: input.ownerName
    };

    setPolicies(prev => [newPolicy, ...prev]);
    return newPolicy;
  };

  const renewPolicy = (policyId: string) => {
    setPolicies(prev =>
      prev.map(p => {
        if (p.id === policyId) {
          // Push end date one more year
          const currEndDateStr = p.endDate.replace(/-/g, ' ');
          const parsedDate = new Date(Date.parse(currEndDateStr));
          const futureYear = isNaN(parsedDate.getTime()) ? new Date().getFullYear() + 1 : parsedDate.getFullYear() + 1;
          const monthShort = isNaN(parsedDate.getTime()) 
            ? 'May' 
            : parsedDate.toLocaleString('en-IN', { month: 'short' });
          const dayStr = isNaN(parsedDate.getTime()) 
            ? '25' 
            : String(parsedDate.getDate()).padStart(2, '0');
          
          return {
            ...p,
            status: 'Active',
            endDate: `${dayStr}-${monthShort}-${futureYear}`
          };
        }
        return p;
      })
    );
  };

  const fileClaim = (claimData: Omit<Claim, 'claimNo' | 'status' | 'timeline'>): Claim => {
    const ticketNo = `CLM-AMIS-2026-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    const freshClaim: Claim = {
      ...claimData,
      claimNo: ticketNo,
      status: 'Initiated',
      timeline: [
        { title: 'Claim Form Filed', date: 'Today', description: 'Immediate claim digital submittal completed.', completed: true },
        { title: 'Digital Evaluation', date: 'Processing', description: 'Verifying vehicle images and RTO specs.', completed: false },
        { title: 'Claim Settlement', date: 'TBA', description: 'Aditya cashless garage verification payout.', completed: false }
      ]
    };

    setClaims(prev => [freshClaim, ...prev]);
    return freshClaim;
  };

  const updateClaimStatus = (claimNo: string, nextStatus: Claim['status']) => {
    setClaims(prev =>
      prev.map(c => {
        if (c.claimNo === claimNo) {
          return {
            ...c,
            status: nextStatus
          };
        }
        return c;
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        policies,
        claims,
        quoteInput,
        generatedPlans,
        selectedPlan,
        login,
        logout,
        setQuoteDetails,
        selectPlan,
        purchasePolicy,
        renewPolicy,
        fileClaim,
        updateClaimStatus
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside an AppProvider');
  }
  return context;
};
