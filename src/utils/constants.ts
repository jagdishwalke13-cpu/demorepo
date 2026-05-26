/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Vehicle, InsurancePlan, Policy, Claim } from '../types';

export const INDIAN_RTOS = [
  { code: 'MH-12', city: 'Pune, Maharashtra' },
  { code: 'DL-03', city: 'South Delhi, Delhi' },
  { code: 'KA-03', city: 'Indiranagar, Bengaluru, Karnataka' },
  { code: 'HR-26', city: 'Gurugram, Haryana' },
  { code: 'MH-02', city: 'Mumbai West, Maharashtra' },
  { code: 'TN-01', city: 'Chennai Central, Tamil Nadu' },
  { code: 'TS-09', city: 'Khairatabad, Hyderabad, Telangana' },
  { code: 'WB-02', city: 'Kolkata, West Bengal' },
  { code: 'GJ-01', city: 'Ahmedabad, Gujarat' },
  { code: 'UP-16', city: 'Noida, Uttar Pradesh' }
];

export const VEHICLE_BRANDS = {
  '4wheeler': [
    { name: 'Maruti Suzuki', models: ['Swift', 'Baleno', 'Brezza', 'Ertiga', 'Grand Vitara'] },
    { name: 'Hyundai', models: ['i20', 'Creta', 'Verna', 'Venue', 'Alcazar'] },
    { name: 'Tata Motors', models: ['Nexon', 'Altroz', 'Punch', 'Harrier', 'Safari'] },
    { name: 'Mahindra', models: ['Thar', 'XUV700', 'Scorpio-N', 'Bolero'] },
    { name: 'Honda', models: ['City', 'Amaze', 'Elevate'] },
    { name: 'Toyota', models: ['Fortuner', 'Innova Hycross', 'Glanza'] },
    { name: 'Kia', models: ['Seltos', 'Sonet', 'Carens'] }
  ],
  '2wheeler': [
    { name: 'Hero MotoCorp', models: ['Splendor Plus', 'HF Deluxe', 'Passion Pro', 'Xpulse 200'] },
    { name: 'Honda 2-Wheelers', models: ['Activa 6G', 'Shine', 'SP 125', 'Dio'] },
    { name: 'TVS Motor', models: ['Jupiter', 'Apache RTR 160', 'Ntorq 125', 'Raider'] },
    { name: 'Bajaj Auto', models: ['Pulsar 150', 'Pulsar NS200', 'Platina', 'Chetak EV'] },
    { name: 'Royal Enfield', models: ['Classic 350', 'Bullet 350', 'Hunter 350', 'Meteor 350'] },
    { name: 'Yamaha', models: ['R15 V4', 'MT-15 V2', 'FZS FI'] }
  ],
  'commercial': [
    { name: 'Tata Motors Truck', models: ['Ace Gold (Chota Hathi)', 'Yodha Pickup', 'Ultra', 'Signa'] },
    { name: 'Ashok Leyland', models: ['Dost+', 'Bada Dost', 'Partner'] },
    { name: 'Mahindra Commercial', models: ['Bolero Pik-Up', 'Jeeto', 'Supro'] },
    { name: 'Eicher', models: ['Pro 2049', 'Pro 3019'] }
  ]
};

// Seed Indian VAHAN Mock Database for immediate user search satisfaction!
export const MOCK_VAHAN_DB: Record<string, Vehicle> = {
  'MH-12-GP-1234': {
    plateNumber: 'MH-12-GP-1234',
    ownerName: 'Rahul Anand Sharma',
    make: 'Tata Motors',
    model: 'Nexon',
    variant: 'XZ+ Lux Dark Edition',
    vehicleType: '4wheeler',
    manufacturingYear: 2023,
    engineNumber: 'REVOTORQ15D12XXX',
    chassisNumber: 'MAT623478NEXXXXXX',
    fuelType: 'Diesel',
    rtoLocation: 'Pune, Maharashtra (MH-12)',
    registrationDate: '12-Apr-2023'
  },
  'DL-03-CY-5678': {
    plateNumber: 'DL-03-CY-5678',
    ownerName: 'Priya Narang',
    make: 'Hyundai',
    model: 'Creta',
    variant: 'SX (O) IVT',
    vehicleType: '4wheeler',
    manufacturingYear: 2022,
    engineNumber: 'G4FLNL892XXX',
    chassisNumber: 'MALB481AANYXXXXXX',
    fuelType: 'Petrol',
    rtoLocation: 'South Delhi, Delhi (DL-03)',
    registrationDate: '24-Jan-2022'
  },
  'KA-03-MM-9999': {
    plateNumber: 'KA-03-MM-9999',
    ownerName: 'KV Sridhar Swamy',
    make: 'Honda 2-Wheelers',
    model: 'Activa 6G',
    variant: 'DLX Deluxe',
    vehicleType: '2wheeler',
    manufacturingYear: 2024,
    engineNumber: 'JF91E8421XXX',
    chassisNumber: 'ME4JF913OCXXXXXX',
    fuelType: 'Petrol',
    rtoLocation: 'Indiranagar, Bengaluru, Karnataka (KA-03)',
    registrationDate: '18-Feb-2024'
  },
  'HR-26-BR-0011': {
    plateNumber: 'HR-26-BR-0011',
    ownerName: 'Aditya Choudhary',
    make: 'Royal Enfield',
    model: 'Classic 350',
    variant: 'Signals Edition Marsh Grey',
    vehicleType: '2wheeler',
    manufacturingYear: 2021,
    engineNumber: 'J3A25F012XXX',
    chassisNumber: 'ME3J3A5C9LXXXXXX',
    fuelType: 'Petrol',
    rtoLocation: 'Gurugram, Haryana (HR-26)',
    registrationDate: '09-Sep-2021'
  },
  'MH-02-EE-8888': {
    plateNumber: 'MH-02-EE-8888',
    ownerName: 'Amitabh J. Mehta',
    make: 'Mahindra',
    model: 'XUV700',
    variant: 'AX7 Luxury Pack AWD d',
    vehicleType: '4wheeler',
    manufacturingYear: 2023,
    engineNumber: 'mHawk22L12XXX',
    chassisNumber: 'MA1XX700CDXXXXXX',
    fuelType: 'Diesel',
    rtoLocation: 'Mumbai West, Maharashtra (MH-02)',
    registrationDate: '05-Dec-2023'
  },
  'TS-09-EV-4321': {
    plateNumber: 'TS-09-EV-4321',
    ownerName: 'Shruti Reddy',
    make: 'Tata Motors',
    model: 'Nexon',
    variant: 'EV Max Empress Edition',
    vehicleType: '4wheeler',
    manufacturingYear: 2024,
    engineNumber: '3PHASE_AC_MOTOR_XXX',
    chassisNumber: 'MAT74839EVXXXXXX',
    fuelType: 'EV',
    rtoLocation: 'Khairatabad, Hyderabad, Telangana (TS-09)',
    registrationDate: '01-May-2024'
  },
  'WB-02-TT-4040': {
    plateNumber: 'WB-02-TT-4040',
    ownerName: 'Sengupta Logistics',
    make: 'Tata Motors Truck',
    model: 'Yodha Pickup',
    variant: '4x4 Crew Cab',
    vehicleType: 'commercial',
    manufacturingYear: 2022,
    engineNumber: 'TATA_SP_2A_DICR',
    chassisNumber: 'MAT615302YODXXXXXX',
    fuelType: 'Diesel',
    rtoLocation: 'Kolkata, West Bengal (WB-02)',
    registrationDate: '11-Nov-2021'
  }
};

// Simple Premium Calculation helper based on IDV and user configurations
export const calculatePremiumForPlan = (
  vehicleType: string,
  year: number,
  baseValue: number, // input IDV or estimated market value
  coverages: {
    thirdParty: boolean;
    comprehensive: boolean;
    zeroDepreciation: boolean;
    engineProtection: boolean;
    roadsideAssistance: boolean;
    consumablesCover: boolean;
    personalAccidentCover: boolean;
  }
): InsurancePlan[] => {
  // 1. Calculate realistic IDV based on age of vehicle
  const currentYear = 2026;
  const age = Math.max(0, currentYear - year);
  let depreciationFactor = 1.0;
  if (age === 0) depreciationFactor = 0.95;
  else if (age === 1) depreciationFactor = 0.8;
  else if (age === 2) depreciationFactor = 0.7;
  else if (age === 3) depreciationFactor = 0.6;
  else depreciationFactor = Math.max(0.3, 0.5 - (age - 3) * 0.05);

  const estimatedIdv = Math.round(baseValue * depreciationFactor);

  // 2. Base Premium rates
  let baseRate = 0.02; // 2% of IDV for 4-wheelers
  if (vehicleType === '2wheeler') baseRate = 0.015; // 1.5% for 2-wheelers
  else if (vehicleType === 'commercial') baseRate = 0.035; // 3.5% for trucks

  const baseComprePremium = Math.round(estimatedIdv * baseRate);
  
  // Government Mandated Third Party liability premiums in India (2026 typical scales)
  const thirdPartyPremiums: Record<string, number> = {
    '2wheeler': 1200,
    '4wheeler': 3400,
    'commercial': 8900
  };
  const standardThirdParty = thirdPartyPremiums[vehicleType] || 3000;

  // Addons unit prices (INR)
  const addonPrices = {
    zeroDepreciation: vehicleType === '2wheeler' ? 350 : 2200,
    engineProtection: vehicleType === '2wheeler' ? 180 : 1200,
    roadsideAssistance: vehicleType === '2wheeler' ? 120 : 600,
    consumablesCover: vehicleType === '2wheeler' ? 100 : 800,
    personalAccidentCover: 375 // standard INR 375 for 15L PA cover
  };

  // Compute specific premium parts
  let activeAddonsPrice = 0;
  if (coverages.zeroDepreciation) activeAddonsPrice += addonPrices.zeroDepreciation;
  if (coverages.engineProtection) activeAddonsPrice += addonPrices.engineProtection;
  if (coverages.roadsideAssistance) activeAddonsPrice += addonPrices.roadsideAssistance;
  if (coverages.consumablesCover) activeAddonsPrice += addonPrices.consumablesCover;
  if (coverages.personalAccidentCover) activeAddonsPrice += addonPrices.personalAccidentCover;

  // Compile 3 custom plans: Standard, Shield Plus, Elite Max
  const planData = [
    {
      id: 'plan-basic',
      name: 'Eco Shield (Basic Liability)',
      provider: 'Aditya Motor Insurance',
      rating: 4.5,
      claimsRatio: '98.4%',
      idv: coverages.comprehensive ? estimatedIdv : 0,
      basePremium: standardThirdParty,
      addonsPrice: coverages.personalAccidentCover ? addonPrices.personalAccidentCover : 0,
      features: [
        'Mandatory Third Party Injury & Property Cover (up to ₹7.5 Lakhs)',
        'Legal Personal Accident Cover of ₹15 Lakhs for Owner-Driver',
        'Tax savings under Section 80D (where applicable)',
        'Instant digital policy copy'
      ],
      cashlessGaragesCount: 3200
    },
    {
      id: 'plan-comprehensive',
      name: 'Smart Protect (Comprehensive)',
      provider: 'Aditya Motor Insurance',
      rating: 4.8,
      claimsRatio: '99.2%',
      idv: estimatedIdv,
      basePremium: standardThirdParty + baseComprePremium,
      addonsPrice: activeAddonsPrice,
      features: [
        'Complete Third Party Damage Cover',
        'Own Vehicle Damage protection (covers theft, fires, accidents)',
        'Personal Accident Cover included',
        'Includes all selected basic add-ons',
        'Free roadside puncture recovery & basic support'
      ],
      cashlessGaragesCount: 6500
    },
    {
      id: 'plan-premium',
      name: 'Aditya Elite Pro (Maximum Addons Dedicated)',
      provider: 'Aditya Motor Insurance',
      rating: 4.9,
      claimsRatio: '99.7%',
      idv: Math.round(estimatedIdv * 1.05), // slightly enhanced IDV support
      basePremium: Math.round((standardThirdParty + baseComprePremium) * 1.1),
      addonsPrice: Math.round((activeAddonsPrice + addonPrices.zeroDepreciation + addonPrices.engineProtection) * 0.9), // package discount
      features: [
        'Full Multi-Vehicle Complete Shield',
        'Included Zero-Depreciation Addon (bumper-to-bumper 100% payouts)',
        'Engine & Gearbox safe water-ingress shielding',
        'Highest cash allowance + key replacement worth ₹65,000',
        'Elite 24/7 dedicated Claims Priority Relationship Manager'
      ],
      cashlessGaragesCount: 9400
    }
  ];

  return planData.map(plan => ({
    ...plan,
    totalPremium: plan.basePremium + plan.addonsPrice
  }));
};

// Seed initial Active Mock Policies for Dashboard view on fresh start
export const INITIAL_MOCK_POLICIES: Policy[] = [
  {
    id: 'pol-9023',
    policyNo: 'POL-AMIS-4839210',
    planName: 'Smart Protect (Comprehensive)',
    vehicleType: '4wheeler',
    plateNumber: 'MH-12-GP-1234',
    makeModel: 'Tata Motors Nexon XZ+',
    premiumPaid: 18450,
    startDate: '15-May-2025',
    endDate: '14-May-2026',
    status: 'Active',
    ownerName: 'Rahul Anand Sharma',
    isClaimsFree: true
  },
  {
    id: 'pol-5832',
    policyNo: 'POL-AMIS-0921473',
    planName: 'Eco Shield (Basic Liability)',
    vehicleType: '2wheeler',
    plateNumber: 'LA-03-MM-9999',
    makeModel: 'Honda Activa 6G',
    premiumPaid: 1575,
    startDate: '20-Jun-2024',
    endDate: '19-Jun-2025', 
    status: 'Expired', // Perfect flag for interactive prompt to "Renew now"!
    ownerName: 'Rahul Anand Sharma',
    isClaimsFree: false
  }
];

// Seed initial claims
export const INITIAL_MOCK_CLAIMS: Claim[] = [
  {
    claimNo: 'CLM-AMIS-2026-0042',
    policyNo: 'POL-AMIS-4839210',
    plateNumber: 'MH-12-GP-1234',
    amountClaimed: 24500,
    incidentDate: '10-Apr-2026',
    incidentType: 'Rear-end Bumper Dent (Aesthetic accident)',
    description: 'Bumper damaged while waiting at Hinjawadi chowk traffic light by a tailgating hatchback vehicle.',
    status: 'Approved',
    estimatedSettlementDate: '28-May-2026',
    documentsUploaded: [
      { name: 'RC_Copy_Nexon.pdf', type: 'Registration Certificate' },
      { name: 'Driving_License_Rahul.pdf', type: 'Driving Licence' },
      { name: 'Accident_Bumper_Photo.jpg', type: 'Crash Evidence photo' }
    ],
    timeline: [
      { title: 'Claim Intimation Received', date: '10-Apr-2026', description: 'Rahul Sharma filed details via app.', completed: true },
      { title: 'Digital Surveyor Assigned', date: '11-Apr-2026', description: 'Assigned AI surveyor & verified car photo damages.', completed: true },
      { title: 'Document Verification', date: '14-Apr-2026', description: 'RC, license and insurance policy confirmed.', completed: true },
      { title: 'Claim Status Approved', date: '25-Apr-2026', description: 'Repair estimate from Aditya Cashless Service Garage matched standard pricing.', completed: true },
      { title: 'BalaJi Workshop Disbursement', date: 'Pending', description: 'Direct payment to Balaji Tata Motors Cashless workshop.', completed: false }
    ]
  }
];
