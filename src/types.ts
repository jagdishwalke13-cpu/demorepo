/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type VehicleType = '2wheeler' | '4wheeler' | 'commercial';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  token?: string;
}

export interface Vehicle {
  plateNumber: string;
  ownerName: string;
  make: string;
  model: string;
  variant: string;
  vehicleType: VehicleType;
  manufacturingYear: number;
  engineNumber: string;
  chassisNumber: string;
  fuelType: 'Petrol' | 'Diesel' | 'EV' | 'CNG';
  rtoLocation: string;
  registrationDate: string;
}

export interface Coverages {
  thirdParty: boolean; // Mandated component
  comprehensive: boolean;
  zeroDepreciation: boolean; // Addon
  engineProtection: boolean; // Addon
  roadsideAssistance: boolean; // Addon
  consumablesCover: boolean; // Addon
  personalAccidentCover: boolean; // Standard
}

export interface QuoteInput {
  vehicleType: VehicleType;
  plateNumber: string;
  makeModel: string;
  manufacturingYear: number;
  rtoLocation: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  prevPolicyExpired: boolean;
  coverages: Coverages;
}

export interface InsurancePlan {
  id: string;
  name: string; // "Eco Shield", "Smart Protec", "Elite Pro"
  provider: string; // Aditya Motor Insurance
  rating: number; // e.g., 4.9
  claimsRatio: string; // e.g., "99.2%"
  idv: number; // Insured Declared Value in INR
  basePremium: number; // base annual price in INR
  addonsPrice: number; // aggregate cost of addons
  totalPremium: number; // overall premium
  features: string[];
  cashlessGaragesCount: number;
}

export interface Policy {
  id: string;
  policyNo: string;
  planName: string;
  vehicleType: VehicleType;
  plateNumber: string;
  makeModel: string;
  premiumPaid: number;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Pending Renewal' | 'Expired';
  ownerName: string;
  isClaimsFree?: boolean;
}

export interface Claim {
  claimNo: string;
  policyNo: string;
  plateNumber: string;
  amountClaimed: number;
  incidentDate: string;
  incidentType: string;
  description: string;
  status: 'Initiated' | 'In Progress' | 'Document Verification' | 'Approved' | 'Settled' | 'Rejected';
  estimatedSettlementDate?: string;
  documentsUploaded: { name: string; type: string; url?: string }[];
  timeline: { title: string; date: string; description: string; completed: boolean }[];
}

export interface VahanSearchResult {
  found: boolean;
  vehicle?: Vehicle;
  message?: string;
}
