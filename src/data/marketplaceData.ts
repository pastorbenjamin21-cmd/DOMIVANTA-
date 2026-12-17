export type VerificationStatus = 'Verified' | 'Under review';

export interface VerificationCheck {
  label: string;
  status: 'Passed' | 'In progress';
  detail: string;
}

export interface VerificationRecord {
  reviewer: string;
  reviewerRole: string;
  verifiedAt: string;
  revalidationDue: string;
  scopeSummary: string;
  limitsDisclosure: string;
  checks: VerificationCheck[];
}

export interface PropertyListing {
  id: string;
  refCode: string;
  title: string;
  location: string;
  country: 'Nigeria' | 'Ghana' | "Côte d'Ivoire" | 'Senegal';
  listingType: 'For sale' | 'Commercial rent' | 'Residential rent';
  currency: 'NGN' | 'GHS' | 'XOF';
  priceDisplay: string;
  priceNumeric: number;
  status: VerificationStatus;
  updatedLabel: string;
  responsibleParty: string;
  partyRegNo: string;
  imageUrl: string;
  imageAlt: string;
  specs: string;
  titleDocument: string;
  description: string;
  featured: boolean;
  verification: VerificationRecord;
}

export interface InvestmentOpportunity {
  id: string;
  refCode: string;
  title: string;
  location: string;
  country: 'Nigeria' | 'Ghana' | "Côte d'Ivoire" | 'Senegal';
  sponsor: string;
  sponsorRegNo: string;
  status: VerificationStatus;
  currency: 'NGN' | 'GHS' | 'XOF';
  minimumAmount: number;
  minimumDisplay: string;
  projectedYieldPct: number;
  projectedDisplay: string;
  termMonths: number;
  committedPct: number;
  totalUnits: number;
  unitsLeft: number;
  imageUrl: string;
  imageAlt: string;
  assetClass: string;
  payoutSchedule: string;
  escrowBank: string;
  keyRisks: string[];
  featured: boolean;
  verification: VerificationRecord;
}

export interface CurrencyCoverage {
  code: string;
  country: string;
  regulatorContext: string;
  settlementRail: string;
}

export interface HeroSlide {
  id: string;
  city: string;
  country: string;
  title: string;
  verificationNote: string;
  imageUrl: string;
  imageAlt: string;
}

export const HERO_MEDIA = {
  imageUrl: '/src/assets/images/hero_lagos_mixed_use_1797511207388.jpg',
  imageAlt: 'Contemporary mixed-use residential development in Lagos, Nigeria',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-lagos',
    city: 'Lagos',
    country: 'Nigeria',
    title: 'Victoria Island & Lekki Mixed-Use',
    verificationNote: 'Title, permits, and developer identity checked before listing',
    imageUrl: '/src/assets/images/hero_lagos_mixed_use_1797511207388.jpg',
    imageAlt: 'Contemporary mixed-use residential development in Lagos, Nigeria',
  },
  {
    id: 'slide-accra',
    city: 'Accra',
    country: 'Ghana',
    title: 'Airport Residential Courtyard Avenue',
    verificationNote: 'Lands Commission title search and municipal permits on file',
    imageUrl: '/src/assets/images/hero_accra_skyline_residences_1797511499277.jpg',
    imageAlt: 'Contemporary luxury residential apartment buildings in Airport Residential, Accra, Ghana',
  },
  {
    id: 'slide-abidjan',
    city: 'Abidjan',
    country: "Côte d'Ivoire",
    title: 'Ébrié Lagoon Waterfront Residences',
    verificationNote: 'Notarized ACD title and OHADA SPV escrow governance verified',
    imageUrl: '/src/assets/images/hero_abidjan_lagoon_tower_1797511500042.jpg',
    imageAlt: 'Modern waterfront glass and concrete residences overlooking the lagoon in Abidjan',
  },
  {
    id: 'slide-abuja',
    city: 'Abuja',
    country: 'Nigeria',
    title: 'Maitama Travertine Courtyard Estate',
    verificationNote: 'AGIS Certificate of Occupancy and boundary survey confirmed',
    imageUrl: '/src/assets/images/hero_abuja_courtyard_estate_1797511501105.jpg',
    imageAlt: 'Upscale modern residential estate with courtyard gardens in Maitama, Abuja, Nigeria',
  },
  {
    id: 'slide-dakar',
    city: 'Dakar',
    country: 'Senegal',
    title: 'Almadies Atlantic Corniche Residences',
    verificationNote: 'Titre Foncier registry extract and coastal conformity verified',
    imageUrl: '/src/assets/images/hero_dakar_atlantic_promenade_1797511502401.jpg',
    imageAlt: 'Modernist white coastal residences overlooking the Atlantic ocean in Dakar, Senegal',
  },
];

export const PROPERTY_LISTINGS: PropertyListing[] = [
  {
    id: 'prop-lekki-terrace',
    refCode: 'PROP-NG-401',
    title: 'Lekki Phase 1 4-Bed Terrace',
    location: 'Lagos, Nigeria',
    country: 'Nigeria',
    listingType: 'For sale',
    currency: 'NGN',
    priceDisplay: 'NGN 185,000,000',
    priceNumeric: 185000000,
    status: 'Verified',
    updatedLabel: 'Updated 2 days ago',
    responsibleParty: 'Crestline Homes Ltd',
    partyRegNo: 'RC 1482910',
    imageUrl: '/src/assets/images/prop_lekki_terrace_1797511208801.jpg',
    imageAlt: '4-bedroom terrace home in Lekki Phase 1, Lagos',
    specs: '4 Beds · 4.5 Baths · 340 sqm',
    titleDocument: "Governor's Consent (Lagos State Land Registry)",
    description:
      'Corner-piece modern terrace residence off Admiralty Way with dedicated borehole treatment, solar-hybrid inverter readiness, and verified drainage setback clearance.',
    featured: true,
    verification: {
      reviewer: 'Adebayo Ogunleye',
      reviewerRole: 'Senior Legal & Title Reviewer',
      verifiedAt: '2026-12-14 10:15 WAT',
      revalidationDue: '2027-03-14',
      scopeSummary:
        'Title search at Alausa Land Registry, physical site inspection, survey coordinate match, and seller corporate mandate verified.',
      limitsDisclosure:
        'DOMIVANTA confirms title registration and seller authority as of the verification timestamp. Physical structural warranties remain the responsibility of Crestline Homes Ltd.',
      checks: [
        {
          label: 'Land Registry Title Search',
          status: 'Passed',
          detail: "Governor's Consent Ref LAG/2024/8841 confirmed clear of encumbrances.",
        },
        {
          label: 'LASBCA Building Approval',
          status: 'Passed',
          detail: 'Completion certificate and stage inspection sign-offs reviewed.',
        },
        {
          label: 'Seller Corporate Identity',
          status: 'Passed',
          detail: 'CAC status report and board resolution authorizing sale verified.',
        },
        {
          label: 'Site & Boundary Match',
          status: 'Passed',
          detail: 'Survey plan coordinates matched on-site via physical inspection.',
        },
      ],
    },
  },
  {
    id: 'prop-east-legon',
    refCode: 'PROP-GH-218',
    title: 'East Legon Courtyard Apartments',
    location: 'Accra, Ghana',
    country: 'Ghana',
    listingType: 'For sale',
    currency: 'GHS',
    priceDisplay: 'GHS 2,450,000',
    priceNumeric: 2450000,
    status: 'Verified',
    updatedLabel: 'Updated 4 days ago',
    responsibleParty: 'Volta Urban Living',
    partyRegNo: 'CS 094182021',
    imageUrl: '/src/assets/images/prop_east_legon_apartments_1797511208454.jpg',
    imageAlt: 'Contemporary apartment building in East Legon, Accra',
    specs: '3 Beds · 3 Baths · 195 sqm',
    titleDocument: 'Lands Commission Land Title Certificate (Greater Accra)',
    description:
      'Low-density courtyard apartment unit near A&C Mall featuring cross-ventilated balconies, metered backup generator, and 24-hour estate security.',
    featured: true,
    verification: {
      reviewer: 'Kwame Mensah-Bonsu',
      reviewerRole: 'Ghana Title & Compliance Lead',
      verifiedAt: '2026-12-12 14:40 GMT',
      revalidationDue: '2027-03-12',
      scopeSummary:
        'Lands Commission official search, Accra Metropolitan Assembly permit, and developer corporate standing verified.',
      limitsDisclosure:
        'Verification does not constitute an appraisal of future resale value or rental occupancy. Service charge budgets are developer-provided.',
      checks: [
        {
          label: 'Lands Commission Search',
          status: 'Passed',
          detail: '99-year leasehold interest confirmed free of competing claims.',
        },
        {
          label: 'Municipal Development Permit',
          status: 'Passed',
          detail: 'AMA building permit and fire safety certificate on file.',
        },
        {
          label: 'Developer KYC & Mandate',
          status: 'Passed',
          detail: 'Registrar General filings and director IDs verified.',
        },
      ],
    },
  },
  {
    id: 'prop-ikoyi-office',
    refCode: 'PROP-NG-512',
    title: 'Ikoyi Boutique Office Floor',
    location: 'Lagos, Nigeria',
    country: 'Nigeria',
    listingType: 'Commercial rent',
    currency: 'NGN',
    priceDisplay: 'NGN 28,000,000 / yr',
    priceNumeric: 28000000,
    status: 'Under review',
    updatedLabel: 'Updated 1 day ago',
    responsibleParty: 'Bourdillon Realty',
    partyRegNo: 'RC 884210',
    imageUrl: '/src/assets/images/prop_ikoyi_office_1797511208635.jpg',
    imageAlt: 'Modern commercial office suite in Ikoyi, Lagos',
    specs: '420 sqm Open Floor · 8 Parking Bays',
    titleDocument: 'Certificate of Occupancy (Revalidation Pending)',
    description:
      'Grade-A commercial floor plate off Bourdillon Road with raised flooring, fiber ducting, and dual-feed power metering.',
    featured: true,
    verification: {
      reviewer: 'Chidinma Nwosu',
      reviewerRole: 'Commercial Compliance Analyst',
      verifiedAt: '2026-12-16 09:05 WAT',
      revalidationDue: '2026-12-23',
      scopeSummary:
        'Agency letting authority confirmed; awaiting updated fire safety renewal and landlord tax clearance certificate.',
      limitsDisclosure:
        'Currently marked Under review. Lease commitments cannot be finalized through DOMIVANTA escrow until pending safety checks clear.',
      checks: [
        {
          label: 'Landlord Letting Mandate',
          status: 'Passed',
          detail: 'Signed power of attorney from registered freeholder verified.',
        },
        {
          label: 'Commercial Zoning Clearance',
          status: 'Passed',
          detail: 'Ikoyi commercial mixed-use approval confirmed.',
        },
        {
          label: 'Annual Fire & Lift Certificate',
          status: 'In progress',
          detail: 'Awaiting 2026 Lagos State Fire Service inspection renewal upload.',
        },
      ],
    },
  },
  {
    id: 'prop-maitama-villa',
    refCode: 'PROP-NG-603',
    title: 'Maitama Ambassadorial Villa',
    location: 'Abuja, Nigeria',
    country: 'Nigeria',
    listingType: 'For sale',
    currency: 'NGN',
    priceDisplay: 'NGN 420,000,000',
    priceNumeric: 420000000,
    status: 'Verified',
    updatedLabel: 'Updated 5 days ago',
    responsibleParty: 'Zuma Capital Properties',
    partyRegNo: 'RC 1104822',
    imageUrl: '/src/assets/images/bldg_abuja_villa_1797511400770.jpg',
    imageAlt: 'Detached residential villa in Maitama, Abuja',
    specs: '5 Beds · Staff Quarters · 850 sqm Plot',
    titleDocument: 'AGIS Certificate of Occupancy',
    description:
      'Detached contemporary villa in central Maitama with AGIS-verified C of O, gated perimeter, and mature landscaped courtyard.',
    featured: false,
    verification: {
      reviewer: 'Adebayo Ogunleye',
      reviewerRole: 'Senior Legal & Title Reviewer',
      verifiedAt: '2026-12-10 16:30 WAT',
      revalidationDue: '2027-03-10',
      scopeSummary:
        'AGIS search, FCDA development control sign-off, and beneficial ownership records verified.',
      limitsDisclosure:
        'Utility connection balances are confirmed at closing. Buyer conducts independent mechanical snagging prior to handover.',
      checks: [
        {
          label: 'AGIS Title Verification',
          status: 'Passed',
          detail: 'FCDA/AGIS file search completed with zero caveats.',
        },
        {
          label: 'Development Control Sign-off',
          status: 'Passed',
          detail: 'Approved building plan matches built footprint.',
        },
      ],
    },
  },
  {
    id: 'prop-cocody-residence',
    refCode: 'PROP-CI-119',
    title: 'Cocody Riviera Golf Duplex',
    location: 'Abidjan, Côte d\'Ivoire',
    country: "Côte d'Ivoire",
    listingType: 'For sale',
    currency: 'XOF',
    priceDisplay: 'XOF 165,000,000',
    priceNumeric: 165000000,
    status: 'Verified',
    updatedLabel: 'Updated 3 days ago',
    responsibleParty: 'Lagune Capital Immobilier',
    partyRegNo: 'CI-ABJ-2019-B-4410',
    imageUrl: '/src/assets/images/bldg_cocody_duplex_1797511401295.jpg',
    imageAlt: 'Residential duplex in Cocody Riviera Golf, Abidjan',
    specs: '4 Beds · Private Terrace · 310 sqm',
    titleDocument: 'ACD (Arrêté de Concession Définitive)',
    description:
      'Notarized ACD-backed residence in Cocody Riviera Golf with dual access road, fiber internet, and private courtyard garden.',
    featured: false,
    verification: {
      reviewer: 'Mariam Kouyaté',
      reviewerRole: 'Francophone OHADA Legal Counsel',
      verifiedAt: '2026-12-13 11:20 GMT',
      revalidationDue: '2027-03-13',
      scopeSummary:
        'Notarial deed and Conservation Foncière ACD registry verified in Abidjan.',
      limitsDisclosure:
        'Notarial transfer taxes (droits d’enregistrement) are payable separately at signing.',
      checks: [
        {
          label: 'Conservation Foncière ACD Check',
          status: 'Passed',
          detail: 'Definitive concession decree confirmed without mortgage liens.',
        },
        {
          label: 'Notary Escrow Mandate',
          status: 'Passed',
          detail: 'Partner notary office Maître Koné confirmed representation.',
        },
      ],
    },
  },
  {
    id: 'prop-cantonments-lease',
    refCode: 'PROP-GH-305',
    title: 'Cantonments Garden Suites',
    location: 'Accra, Ghana',
    country: 'Ghana',
    listingType: 'Residential rent',
    currency: 'GHS',
    priceDisplay: 'GHS 32,000 / mo',
    priceNumeric: 32000,
    status: 'Verified',
    updatedLabel: 'Updated 6 days ago',
    responsibleParty: 'Gold Coast Estates',
    partyRegNo: 'CS 041292018',
    imageUrl: '/src/assets/images/bldg_cantonments_suites_1797511401320.jpg',
    imageAlt: 'Garden residential suites in Cantonments, Accra',
    specs: '2 Beds · Serviced · 145 sqm',
    titleDocument: 'Verified Landlord Leasehold & Tenancy Template',
    description:
      'Quiet embassy-district serviced apartment with transparent service charge schedule and standardized Rent Act compliant tenancy.',
    featured: false,
    verification: {
      reviewer: 'Kwame Mensah-Bonsu',
      reviewerRole: 'Ghana Title & Compliance Lead',
      verifiedAt: '2026-12-10 09:45 GMT',
      revalidationDue: '2027-03-10',
      scopeSummary:
        'Freehold/leasehold ownership and property management authorization verified.',
      limitsDisclosure:
        'Utility deposits and refundable security deposits are detailed inside the standardized lease schedule.',
      checks: [
        {
          label: 'Landlord Ownership Check',
          status: 'Passed',
          detail: 'Registered title matches lessor entity.',
        },
        {
          label: 'Standardized Lease Review',
          status: 'Passed',
          detail: 'Notice periods and deposit terms checked against Ghana Rent Act.',
        },
      ],
    },
  },
  {
    id: 'prop-almadies-coastal',
    refCode: 'PROP-SN-142',
    title: 'Almadies Oceanfront Residences',
    location: 'Dakar, Senegal',
    country: 'Senegal',
    listingType: 'For sale',
    currency: 'XOF',
    priceDisplay: 'XOF 245,000,000',
    priceNumeric: 245000000,
    status: 'Verified',
    updatedLabel: 'Updated 2 days ago',
    responsibleParty: 'Atlantique Patrimoine SA',
    partyRegNo: 'SN-DKR-2021-B-9102',
    imageUrl: '/src/assets/images/bldg_dakar_coastal_tower_1797511402251.jpg',
    imageAlt: 'Oceanfront residential tower in Almadies, Dakar, Senegal',
    specs: '3 Beds · Sea Terrace · 230 sqm',
    titleDocument: 'Titre Foncier (Conservation Foncière de Dakar)',
    description:
      'Curved modernist coastal apartment overlooking the Atlantic in Les Almadies with solar-backed microgrid, underground parking, and notarized Titre Foncier.',
    featured: false,
    verification: {
      reviewer: 'Mariam Kouyaté',
      reviewerRole: 'Francophone OHADA Legal Counsel',
      verifiedAt: '2026-12-14 15:10 GMT',
      revalidationDue: '2027-03-14',
      scopeSummary:
        'Titre Foncier extract, coastal setback clearance, and co-ownership règlement de copropriété verified.',
      limitsDisclosure:
        'Notarial registration fees and syndic co-ownership charges apply upon title transfer.',
      checks: [
        {
          label: 'Titre Foncier Registry Extract',
          status: 'Passed',
          detail: 'État des droits réels confirmed free of mortgages or seizures.',
        },
        {
          label: 'Coastal Setback & Building Permit',
          status: 'Passed',
          detail: 'Certificate of conformity issued by Dakar urban planning authority.',
        },
      ],
    },
  },
  {
    id: 'prop-vi-retail-plaza',
    refCode: 'PROP-NG-708',
    title: 'Adeola Odeku Retail & Office Plaza',
    location: 'Lagos, Nigeria',
    country: 'Nigeria',
    listingType: 'Commercial rent',
    currency: 'NGN',
    priceDisplay: 'NGN 42,000,000 / yr',
    priceNumeric: 42000000,
    status: 'Verified',
    updatedLabel: 'Updated 3 days ago',
    responsibleParty: 'Eko Commercial Trust',
    partyRegNo: 'RC 992104',
    imageUrl: '/src/assets/images/bldg_victoria_island_retail_1797511402093.jpg',
    imageAlt: 'Modern commercial retail and office plaza in Victoria Island, Lagos',
    specs: '580 sqm Flagship Suite · 14 Parking Bays',
    titleDocument: 'Lagos State Certificate of Occupancy',
    description:
      'Double-height ground-to-mezzanine retail and corporate suite on Adeola Odeku with shaded pedestrian colonnade, dual transformers, and verified commercial lease covenants.',
    featured: false,
    verification: {
      reviewer: 'Chidinma Nwosu',
      reviewerRole: 'Commercial Compliance Analyst',
      verifiedAt: '2026-12-13 14:20 WAT',
      revalidationDue: '2027-03-13',
      scopeSummary:
        'Commercial C of O, Lagos State Fire Service clearance, and facility management SLA verified.',
      limitsDisclosure:
        'Diesel/power service charge reconciliation is audited quarterly against meter readings.',
      checks: [
        {
          label: 'Commercial Title & Authority',
          status: 'Passed',
          detail: 'Landlord corporate mandate and Lagos C of O confirmed.',
        },
        {
          label: 'Fire & Life Safety Certificate',
          status: 'Passed',
          detail: '2026/2027 commercial fire compliance certificate verified.',
        },
      ],
    },
  },
];

export const INVESTMENT_OPPORTUNITIES: InvestmentOpportunity[] = [
  {
    id: 'inv-vi-waterfront',
    refCode: 'DMV-NG-104',
    title: 'Victoria Island Waterfront',
    location: 'Lagos, Nigeria',
    country: 'Nigeria',
    sponsor: 'Meridian Developments',
    sponsorRegNo: 'RC 1029384',
    status: 'Verified',
    currency: 'NGN',
    minimumAmount: 500000,
    minimumDisplay: 'NGN 500,000',
    projectedYieldPct: 15.2,
    projectedDisplay: '15.2% p.a.',
    termMonths: 24,
    committedPct: 68,
    totalUnits: 1000,
    unitsLeft: 320,
    imageUrl: '/src/assets/images/inv_vi_waterfront_1797511209929.jpg',
    imageAlt: 'Victoria Island Waterfront Residences development',
    assetClass: 'Mid-rise Waterfront Residential Build-to-Sell',
    payoutSchedule: 'Quarterly construction updates; capital + return at exit',
    escrowBank: 'Meridian Trustees / Stanbic Escrow Account',
    featured: true,
    keyRisks: [
      'Construction material inflation in NGN could compress developer net margins or require contingency drawdowns.',
      'Exit proceeds depend on unit off-take velocity at completion; fractional holdings are illiquid during the 24-month term.',
      'Projected 15.2% p.a. yield is an estimate derived from feasibility assumptions and is not guaranteed.',
    ],
    verification: {
      reviewer: 'Adebayo Ogunleye',
      reviewerRole: 'Senior Legal & Title Reviewer',
      verifiedAt: '2026-12-15 11:30 WAT',
      revalidationDue: '2027-03-15',
      scopeSummary:
        'SPV incorporation, Lagos State C of O, piling & structural permits, independent quantity surveyor budget, and trustee escrow agreement reviewed.',
      limitsDisclosure:
        'Verification confirms legal structure and independent cost audit as of Dec 2026. It does not insure against market downturns or force majeure delays.',
      checks: [
        {
          label: 'SPV & Trustee Escrow Structure',
          status: 'Passed',
          detail: 'Investor funds held in ring-fenced trustee escrow released on milestone sign-off.',
        },
        {
          label: 'Land Title & Planning Permit',
          status: 'Passed',
          detail: 'Lagos State C of O and LASPPPA planning permit verified.',
        },
        {
          label: 'Independent QS Cost Audit',
          status: 'Passed',
          detail: 'Bill of quantities and 12% contingency reserve audited by external QS firm.',
        },
        {
          label: 'Developer Track Record',
          status: 'Passed',
          detail: '3 prior Lagos residential deliveries inspected and confirmed.',
        },
      ],
    },
  },
  {
    id: 'inv-abidjan-logistics',
    refCode: 'DMV-CI-209',
    title: 'Abidjan Logistics Hub',
    location: "Abidjan, Côte d'Ivoire",
    country: "Côte d'Ivoire",
    sponsor: 'Lagune Capital',
    sponsorRegNo: 'CI-ABJ-2020-B-7721',
    status: 'Verified',
    currency: 'XOF',
    minimumAmount: 250000,
    minimumDisplay: 'XOF 250,000',
    projectedYieldPct: 13.8,
    projectedDisplay: '13.8% p.a.',
    termMonths: 36,
    committedPct: 42,
    totalUnits: 1000,
    unitsLeft: 580,
    imageUrl: '/src/assets/images/inv_abidjan_logistics_1797511209455.jpg',
    imageAlt: 'Abidjan Logistics and Business Hub',
    assetClass: 'Industrial Cold-Chain & Warehousing Yield Asset',
    payoutSchedule: 'Semi-annual rental distribution in XOF',
    escrowBank: 'Société Générale Côte d’Ivoire Escrow',
    featured: true,
    keyRisks: [
      'Tenant concentration risk across three primary import-export logistics anchor tenants.',
      'Cross-border investors outside the WAEMU zone assume XOF/EUR-to-home currency conversion differences.',
      'Projected 13.8% p.a. return assumes 92% average warehouse occupancy and timely lease renewals.',
    ],
    verification: {
      reviewer: 'Mariam Kouyaté',
      reviewerRole: 'Francophone OHADA Legal Counsel',
      verifiedAt: '2026-12-11 15:00 GMT',
      revalidationDue: '2027-03-11',
      scopeSummary:
        'OHADA SPV articles, industrial zone concession title, pre-lease anchor agreements, and environmental clearance verified.',
      limitsDisclosure:
        'Yield projections reflect current signed anchor lease rates and historical operating expenses; occupancy is not guaranteed.',
      checks: [
        {
          label: 'Industrial Concession Title',
          status: 'Passed',
          detail: 'PK24 industrial park lease & building permit verified.',
        },
        {
          label: 'Anchor Pre-Lease Contracts',
          status: 'Passed',
          detail: '65% of warehouse bay area pre-committed under 5-year leases.',
        },
        {
          label: 'OHADA SPV Governance',
          status: 'Passed',
          detail: 'Independent statutory auditor appointed for semi-annual reporting.',
        },
      ],
    },
  },
  {
    id: 'inv-airport-suites',
    refCode: 'DMV-GH-088',
    title: 'Airport Residential Suites',
    location: 'Accra, Ghana',
    country: 'Ghana',
    sponsor: 'Gold Coast Estates',
    sponsorRegNo: 'CS 041292018',
    status: 'Under review',
    currency: 'GHS',
    minimumAmount: 5000,
    minimumDisplay: 'GHS 5,000',
    projectedYieldPct: 14.5,
    projectedDisplay: '14.5% p.a.',
    termMonths: 18,
    committedPct: 81,
    totalUnits: 500,
    unitsLeft: 95,
    imageUrl: '/src/assets/images/prop_east_legon_apartments_1797511208454.jpg',
    imageAlt: 'Airport Residential Mixed-Use in Accra',
    assetClass: 'Serviced Short-Stay Hospitality Conversion',
    payoutSchedule: 'Quarterly net operating income distribution',
    escrowBank: 'Ecobank Ghana Custodial Account (Pending Final Mandate)',
    featured: true,
    keyRisks: [
      'Currently Under review: final custodial bank indemnity amendment is undergoing compliance verification.',
      'Hospitality occupancy fluctuates seasonally around business travel cycles in Accra.',
      'Projected 14.5% p.a. yield is an estimate and capital is at risk.',
    ],
    verification: {
      reviewer: 'Kwame Mensah-Bonsu',
      reviewerRole: 'Ghana Title & Compliance Lead',
      verifiedAt: '2026-12-16 13:10 GMT',
      revalidationDue: '2026-12-28',
      scopeSummary:
        'Land title and structural audit passed; final escrow bank indemnity addendum under active review.',
      limitsDisclosure:
        'While Under review, investors may review terms and join the priority waitlist, but capital transfers are paused until Verified status is granted.',
      checks: [
        {
          label: 'Lands Commission Title Deed',
          status: 'Passed',
          detail: 'Airport Residential plot leasehold confirmed.',
        },
        {
          label: 'Refurbishment Cost Schedule',
          status: 'Passed',
          detail: 'Fixed-price contractor agreement reviewed.',
        },
        {
          label: 'Custodial Escrow Addendum',
          status: 'In progress',
          detail: 'Final countersignature from custodial bank awaited.',
        },
      ],
    },
  },
  {
    id: 'inv-yaba-student',
    refCode: 'DMV-NG-122',
    title: 'Yaba Tech Corridor Student Lofts',
    location: 'Lagos, Nigeria',
    country: 'Nigeria',
    sponsor: 'Oakbridge Urban Fund',
    sponsorRegNo: 'RC 1660291',
    status: 'Verified',
    currency: 'NGN',
    minimumAmount: 250000,
    minimumDisplay: 'NGN 250,000',
    projectedYieldPct: 16.0,
    projectedDisplay: '16.0% p.a.',
    termMonths: 30,
    committedPct: 54,
    totalUnits: 800,
    unitsLeft: 368,
    imageUrl: '/src/assets/images/bldg_yaba_student_lofts_1797511401991.jpg',
    imageAlt: 'Yaba Tech Corridor Student Lofts in Lagos',
    assetClass: 'Purpose-Built Student & Young Professional Housing',
    payoutSchedule: 'Annual academic-cycle rental payout',
    escrowBank: 'Access Trustees Ring-Fenced Account',
    featured: false,
    keyRisks: [
      'Academic calendar shifts can affect lease renewal timing.',
      'Maintenance and power-generation costs in NGN require active facility budgeting.',
    ],
    verification: {
      reviewer: 'Chidinma Nwosu',
      reviewerRole: 'Commercial Compliance Analyst',
      verifiedAt: '2026-12-09 16:45 WAT',
      revalidationDue: '2027-03-09',
      scopeSummary:
        'Title, building permit, operating budget, and facility operator agreement verified.',
      limitsDisclosure:
        'Projected 16.0% p.a. distribution depends on maintaining >88% occupancy across 120 bed spaces.',
      checks: [
        {
          label: 'Title & Building Permit',
          status: 'Passed',
          detail: 'Registered conveyance and Lagos State building approval on file.',
        },
        {
          label: 'Operator SLA Audit',
          status: 'Passed',
          detail: '3-year hostel management contract with capped fee verified.',
        },
      ],
    },
  },
  {
    id: 'inv-dakar-hospitality',
    refCode: 'DMV-SN-315',
    title: 'Almadies Atlantic Serviced Residences',
    location: 'Dakar, Senegal',
    country: 'Senegal',
    sponsor: 'Atlantique Patrimoine SA',
    sponsorRegNo: 'SN-DKR-2021-B-9102',
    status: 'Verified',
    currency: 'XOF',
    minimumAmount: 300000,
    minimumDisplay: 'XOF 300,000',
    projectedYieldPct: 14.2,
    projectedDisplay: '14.2% p.a.',
    termMonths: 36,
    committedPct: 61,
    totalUnits: 900,
    unitsLeft: 351,
    imageUrl: '/src/assets/images/bldg_dakar_coastal_tower_1797511402251.jpg',
    imageAlt: 'Almadies Atlantic Serviced Residences in Dakar, Senegal',
    assetClass: 'Coastal Executive Serviced Apartments',
    payoutSchedule: 'Quarterly net rental distribution in XOF',
    escrowBank: 'CBAO Attijariwafa Custodial Account',
    featured: false,
    keyRisks: [
      'Corporate expatriate and diplomatic lease renewals drive seasonal occupancy variance.',
      'Coastal exterior maintenance budgets require dedicated sinking-fund reserves.',
      'Projected 14.2% p.a. yield is an estimate based on current corporate tenancy benchmarks.',
    ],
    verification: {
      reviewer: 'Mariam Kouyaté',
      reviewerRole: 'Francophone OHADA Legal Counsel',
      verifiedAt: '2026-12-14 16:00 GMT',
      revalidationDue: '2027-03-14',
      scopeSummary:
        'Titre Foncier title deed, OHADA SPV articles, corporate hospitality management agreement, and escrow mandate verified.',
      limitsDisclosure:
        'Distributions are paid quarterly in XOF net of property management fees and local withholding tax.',
      checks: [
        {
          label: 'Titre Foncier Registry Search',
          status: 'Passed',
          detail: 'Dakar Conservation Foncière extract confirmed free of mortgages.',
        },
        {
          label: 'Hospitality Operator Audit',
          status: 'Passed',
          detail: 'Audited 3-year occupancy history and corporate lease pipeline reviewed.',
        },
      ],
    },
  },
  {
    id: 'inv-adeola-commercial',
    refCode: 'DMV-NG-148',
    title: 'Adeola Odeku Commercial Core',
    location: 'Lagos, Nigeria',
    country: 'Nigeria',
    sponsor: 'Eko Commercial Trust',
    sponsorRegNo: 'RC 992104',
    status: 'Verified',
    currency: 'NGN',
    minimumAmount: 1000000,
    minimumDisplay: 'NGN 1,000,000',
    projectedYieldPct: 15.8,
    projectedDisplay: '15.8% p.a.',
    termMonths: 36,
    committedPct: 74,
    totalUnits: 600,
    unitsLeft: 156,
    imageUrl: '/src/assets/images/bldg_victoria_island_retail_1797511402093.jpg',
    imageAlt: 'Adeola Odeku Commercial Core plaza in Victoria Island, Lagos',
    assetClass: 'Grade-A Retail & Corporate Office Yield Asset',
    payoutSchedule: 'Semi-annual commercial lease income distribution',
    escrowBank: 'Stanbic IBTC Trustees Ring-Fenced Escrow',
    featured: false,
    keyRisks: [
      'Commercial tenant rollover risk upon 3-year corporate lease expiries.',
      'Energy and facility service costs require strict pass-through metering.',
      'Projected 15.8% p.a. distribution is an estimate and capital remains at risk.',
    ],
    verification: {
      reviewer: 'Chidinma Nwosu',
      reviewerRole: 'Commercial Compliance Analyst',
      verifiedAt: '2026-12-15 14:15 WAT',
      revalidationDue: '2027-03-15',
      scopeSummary:
        'Lagos State commercial C of O, executed anchor retail leases, fire safety clearance, and trustee collection account verified.',
      limitsDisclosure:
        'Secondary transfer of SPV units is subject to board approval and matched buyer liquidity.',
      checks: [
        {
          label: 'Commercial C of O & Survey',
          status: 'Passed',
          detail: 'Alausa registry search confirmed clean commercial title.',
        },
        {
          label: 'Anchor Tenant Lease Audit',
          status: 'Passed',
          detail: '82% of net lettable area leased to verified banking & retail tenants.',
        },
      ],
    },
  },
];

export interface InvestorFaqItem {
  question: string;
  answer: string;
}

export const INVESTOR_FAQS: InvestorFaqItem[] = [
  {
    question: 'How is investor capital protected before construction milestones?',
    answer:
      'Committed capital is held inside a ring-fenced custodial or trustee escrow account—never a developer’s general operating account. Funds are released strictly in tranches after an independent quantity surveyor and DOMIVANTA compliance officer verify milestone evidence.',
  },
  {
    question: 'What is the difference between Verified and Under review opportunities?',
    answer:
      'Verified assets have completed legal title searches, corporate standing verification, financial model review, and custodial escrow setup. Opportunities marked Under review allow you to inspect preliminary terms and join a priority waitlist, with capital transfers paused until all open compliance checks pass.',
  },
  {
    question: 'Are projected annual yields guaranteed?',
    answer:
      'No. All projected percentages (e.g., 13.8%–16.0% p.a.) are forward-looking estimates derived from construction cost audits or executed lease assumptions. Real estate investments carry capital, liquidity, occupancy, and currency risks.',
  },
  {
    question: 'Which currencies can I invest and receive distributions in?',
    answer:
      'Opportunities are denominated in local West African currencies—NGN (Nigeria), GHS (Ghana), and XOF (Côte d’Ivoire & Senegal)—matching the underlying property’s rental or sale revenue so investors avoid hidden FX mismatches.',
  },
];

export const CURRENCY_COVERAGE: CurrencyCoverage[] = [
  {
    code: 'NGN',
    country: 'Nigeria',
    regulatorContext: 'CAC · State Land Registries · Trustee Escrow',
    settlementRail: 'NIBSS Instant / Ring-fenced Trustee Account',
  },
  {
    code: 'GHS',
    country: 'Ghana',
    regulatorContext: 'Registrar General · Lands Commission',
    settlementRail: 'GhIPSS / Custodial Bank Escrow',
  },
  {
    code: 'XOF',
    country: "Côte d'Ivoire & WAEMU",
    regulatorContext: 'OHADA · Conservation Foncière · Notary Act',
    settlementRail: 'BCEAO / Partner Notary Escrow',
  },
  {
    code: 'SLE',
    country: 'Sierra Leone',
    regulatorContext: 'OARG Registry · Local Counsel Review',
    settlementRail: 'Verified Bank Settlement',
  },
  {
    code: 'LRD',
    country: 'Liberia',
    regulatorContext: 'LBR · Liberia Land Authority',
    settlementRail: 'Verified Bank Settlement',
  },
  {
    code: 'GMD',
    country: 'The Gambia',
    regulatorContext: 'Ministry of Lands · Registrar of Companies',
    settlementRail: 'Verified Bank Settlement',
  },
];

export interface PropertyFlowConfig {
  id: 'purchase' | 'commercial' | 'rentals' | 'developments';
  label: string;
  headline: string;
  summary: string;
  steps: { number: string; title: string; detail: string }[];
  propertyIds: string[];
  investmentIds: string[];
}

export const PROPERTY_FLOWS: PropertyFlowConfig[] = [
  {
    id: 'purchase',
    label: 'Direct Purchase',
    headline: 'Title-first acquisition across Lagos, Abuja, Abidjan, and Dakar',
    summary:
      'Every outright residential purchase moves through registry search, boundary confirmation, and ring-fenced closing before funds leave escrow.',
    steps: [
      {
        number: '01',
        title: 'Registry Search',
        detail: 'Confirm C of O, ACD, or Titre Foncier clear of liens.',
      },
      {
        number: '02',
        title: 'Site & Survey Match',
        detail: 'Verify physical plot coordinates and building approvals.',
      },
      {
        number: '03',
        title: 'Escrow Closing',
        detail: 'Release purchase funds only against executed transfer deeds.',
      },
    ],
    propertyIds: [
      'prop-lekki-terrace',
      'prop-maitama-villa',
      'prop-cocody-residence',
      'prop-almadies-coastal',
    ],
    investmentIds: [],
  },
  {
    id: 'commercial',
    label: 'Commercial & Logistics',
    headline: 'Grade-A offices, retail plazas, and pre-leased logistics hubs',
    summary:
      'Inspect commercial floor plates and industrial yield assets backed by fire compliance, corporate mandates, and institutional lease covenants.',
    steps: [
      {
        number: '01',
        title: 'Zoning & Safety Audit',
        detail: 'Verify commercial use permit, fire safety, and power feed.',
      },
      {
        number: '02',
        title: 'Mandate & Lease Check',
        detail: 'Confirm lessor authority and transparent service charges.',
      },
      {
        number: '03',
        title: 'Standardized Execution',
        detail: 'Sign audited commercial lease or SPV allocation documents.',
      },
    ],
    propertyIds: ['prop-vi-retail-plaza', 'prop-ikoyi-office'],
    investmentIds: ['inv-abidjan-logistics'],
  },
  {
    id: 'rentals',
    label: 'Managed & Diaspora Stays',
    headline: 'Turnkey apartments and serviced student residences in Accra & Lagos',
    summary:
      'Standardized tenancy terms, verified landlord identity, and transparent facility SLAs built for resident professionals and diaspora owners.',
    steps: [
      {
        number: '01',
        title: 'Landlord Verification',
        detail: 'Confirm registered ownership and management authority.',
      },
      {
        number: '02',
        title: 'Transparent Fee Schedule',
        detail: 'Lock service charges, deposits, and notice terms upfront.',
      },
      {
        number: '03',
        title: 'Protected Move-In',
        detail: 'Escrowed rent released after key handover and snagging check.',
      },
    ],
    propertyIds: ['prop-cantonments-lease', 'prop-east-legon'],
    investmentIds: ['inv-yaba-student'],
  },
  {
    id: 'developments',
    label: 'New Developments',
    headline: 'Milestone-gated residential and hospitality builds under active review',
    summary:
      'Track construction progress, independent quantity surveyor budgets, and trustee-protected capital disbursements across West Africa.',
    steps: [
      {
        number: '01',
        title: 'QS Budget Audit',
        detail: 'Independent review of bill of quantities and contingency.',
      },
      {
        number: '02',
        title: 'Trustee Escrow',
        detail: 'Capital ring-fenced and released strictly by build stage.',
      },
      {
        number: '03',
        title: 'Quarterly Revalidation',
        detail: 'On-site progress reports and re-verification every 90 days.',
      },
    ],
    propertyIds: [],
    investmentIds: ['inv-vi-waterfront', 'inv-airport-suites', 'inv-yaba-student'],
  },
];

export function formatMoney(amount: number, currency: 'NGN' | 'GHS' | 'XOF'): string {
  return `${currency} ${amount.toLocaleString('en-US')}`;
}

export const CONTACT_INFO = {
  whatsappDisplay: '07069026283',
  whatsappIntl: '2347069026283',
  whatsappFormatted: '+234 706 902 6283',
  email: 'ekeobibenjamin16@gmail.com',
  deskHours: 'Mon–Sat · 08:00–18:00 WAT',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappIntl}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export type FaqCategory =
  | 'Verification & Titles'
  | 'Buying & Renting'
  | 'Fractional Investing'
  | 'Escrow & Payouts'
  | 'Developers & Sellers';

export interface GeneralFaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  'Verification & Titles',
  'Buying & Renting',
  'Fractional Investing',
  'Escrow & Payouts',
  'Developers & Sellers',
];

export const GENERAL_FAQS: GeneralFaqItem[] = [
  {
    id: 'faq-ver-1',
    category: 'Verification & Titles',
    question: 'What does DOMIVANTA check before marking a property or offering "Verified"?',
    answer:
      'Every asset undergoes a multi-stage legal and physical audit conducted by a named DOMIVANTA reviewer: official land registry searches (such as Alausa Land Registry, AGIS, Ghana Lands Commission, or Conservation Foncière), building or zoning permit checks, survey coordinate matching on-site, and seller or developer corporate standing (CAC, Registrar General, or OHADA filings).',
  },
  {
    id: 'faq-ver-2',
    category: 'Verification & Titles',
    question: 'What is the difference between "Verified" and "Under review"?',
    answer:
      'Verified means all required title, permit, corporate identity, and escrow documents passed review as of the published timestamp. Under review means intake documents were received or a 90-day revalidation is in progress—you can inspect preliminary documentation and join a priority waitlist, but no closing funds or investment capital are released until Verified status is granted.',
  },
  {
    id: 'faq-ver-3',
    category: 'Verification & Titles',
    question: 'How long does a Verified status remain valid?',
    answer:
      'Verified records are scheduled for mandatory revalidation every 90 days (or sooner if a title renewal, fire safety certificate, or construction milestone expires). Each dossier publishes both the exact verification timestamp and the next revalidation due date.',
  },
  {
    id: 'faq-ver-4',
    category: 'Verification & Titles',
    question: 'Which West African title systems does DOMIVANTA audit?',
    answer:
      'Our regional legal teams review Certificate of Occupancy (C of O) and Governor’s Consent in Nigeria (Lagos & Abuja AGIS), Lands Commission Land Title Certificates in Ghana, Arrêté de Concession Définitive (ACD) in Côte d’Ivoire, and Titre Foncier extracts in Senegal.',
  },
  {
    id: 'faq-buy-1',
    category: 'Buying & Renting',
    question: 'How do I make an enquiry or book a physical property inspection?',
    answer:
      'Open any property card via "Inspect listing" to log an inspection request with your preferred date, or enquire directly with our transaction desk via WhatsApp on 07069026283 or email at ekeobibenjamin16@gmail.com quoting the property reference code (e.g. PROP-NG-401).',
  },
  {
    id: 'faq-buy-2',
    category: 'Buying & Renting',
    question: 'Can diaspora buyers complete title verification and viewings remotely?',
    answer:
      'Yes. Diaspora buyers can review the full Verification Evidence Ledger remotely, request a live video walkthrough or appoint an authorized representative via our WhatsApp enquiry desk (07069026283), and close through ring-fenced escrow against executed transfer deeds.',
  },
  {
    id: 'faq-buy-3',
    category: 'Buying & Renting',
    question: 'Are commercial and residential rental service charges disclosed upfront?',
    answer:
      'Yes. All listed rentals publish transparent service charge budgets, landlord letting mandates, and standardized tenancy or commercial lease schedules before any deposit is placed.',
  },
  {
    id: 'faq-inv-1',
    category: 'Fractional Investing',
    question: 'How do fractional property investments work on DOMIVANTA?',
    answer:
      'Eligible projects are structured inside dedicated project SPVs or custodial trustee frameworks. Investors reserve one or more units starting from the listed minimum (for example NGN 250,000, GHS 5,000, or XOF 250,000) and receive transparent quarterly compliance and construction progress reports.',
  },
  {
    id: 'faq-inv-2',
    category: 'Fractional Investing',
    question: 'Are projected annual yields guaranteed?',
    answer:
      'No. Projected returns (such as 13.8%–16.0% p.a.) are forward-looking estimates derived from audited bills of quantities or signed lease covenants. Real estate carries capital, construction, occupancy, liquidity, and local currency risks.',
  },
  {
    id: 'faq-inv-3',
    category: 'Fractional Investing',
    question: 'Can I exit or sell my fractional units early?',
    answer:
      'Fractional development holdings are generally illiquid until the project exit horizon (typically 18–36 months). Secondary transfers of SPV units are only possible subject to SPV board approval and matched buyer demand.',
  },
  {
    id: 'faq-esc-1',
    category: 'Escrow & Payouts',
    question: 'Who holds buyer deposits and investor commitments?',
    answer:
      'Funds are held inside ring-fenced trustee or custodial bank accounts—never a developer or agent’s personal or general operating account. Disbursements occur strictly upon verified title handover or independent quantity surveyor stage sign-offs.',
  },
  {
    id: 'faq-esc-2',
    category: 'Escrow & Payouts',
    question: 'Which currencies are supported for settlements and payouts?',
    answer:
      'Transactions are denominated in the asset’s native West African currency—NGN (Nigeria), GHS (Ghana), and XOF (Côte d’Ivoire & Senegal)—with compliance coverage extending across SLE, LRD, and GMD so yields match underlying rental or sale cashflows.',
  },
  {
    id: 'faq-esc-3',
    category: 'Escrow & Payouts',
    question: 'What should I do if an agent asks for cash or off-platform transfer?',
    answer:
      'Do not transfer funds outside verified custodial escrow instructions. Immediately use "Report suspicious activity" in the footer or contact Compliance directly via WhatsApp (07069026283) or email (ekeobibenjamin16@gmail.com) so we can place an immediate hold on the listing.',
  },
  {
    id: 'faq-dev-1',
    category: 'Developers & Sellers',
    question: 'How do developers or property owners submit an asset for listing?',
    answer:
      'Select "Develop" or "Sell property" from the home page (or "Submit development" / "List a property" inside the dedicated flows) to open a guided intake dossier with your corporate RC/TIN number and title details. You can also reach our onboarding team at ekeobibenjamin16@gmail.com or 07069026283.',
  },
  {
    id: 'faq-dev-2',
    category: 'Developers & Sellers',
    question: 'Can a developer self-approve their own Verified badge?',
    answer:
      'No. Self-certification is strictly prohibited. All listings enter as Under review and only display a Verified badge after named DOMIVANTA legal and compliance analysts sign off on registry extracts and corporate mandates.',
  },
];

export type PolicyId =
  | 'terms'
  | 'privacy'
  | 'cookies'
  | 'aml-kyc'
  | 'escrow'
  | 'risks'
  | 'verification-policy'
  | 'acceptable-use';

export interface PolicyClauseGroup {
  heading: string;
  paragraphs: string[];
}

export interface MarketplacePolicy {
  id: PolicyId;
  shortLabel: string;
  title: string;
  effectiveDate: string;
  appliesTo: string;
  summary: string;
  clauses: PolicyClauseGroup[];
}

export const MARKETPLACE_POLICIES: MarketplacePolicy[] = [
  {
    id: 'terms',
    shortLabel: 'Terms of Service',
    title: 'Platform Terms of Use',
    effectiveDate: 'December 17, 2026',
    appliesTo: 'All buyers, tenants, investors, developers, and property owners',
    summary:
      'Governs access to the DOMIVANTA verified real estate marketplace, verification boundaries, escrow mandates, and regional transaction responsibilities across West Africa.',
    clauses: [
      {
        heading: '1. Role of DOMIVANTA as Verification & Coordination Platform',
        paragraphs: [
          'DOMIVANTA operates a verification-first property listing and fractional investment marketplace across Nigeria, Ghana, Côte d’Ivoire, Senegal, Sierra Leone, Liberia, and The Gambia.',
          'While DOMIVANTA conducts independent title, permit, and corporate standing checks prior to publishing a Verified badge, property sellers, landlords, and project sponsors remain legally responsible for physical construction delivery, habitability warranties, and post-closing representations.',
        ],
      },
      {
        heading: '2. Eligibility & Account Accuracy',
        paragraphs: [
          'Users must be at least 18 years old and legally capable of entering binding real estate or SPV subscription agreements in their jurisdiction.',
          'You agree to provide truthful identity, corporate registration, and contact details when submitting inspection requests, reserving fractional units, or onboarding assets.',
        ],
      },
      {
        heading: '3. Prohibition of Self-Certification & Off-Escrow Circumvention',
        paragraphs: [
          'No agent, seller, or developer may alter verification timestamps, forge registry references, or claim Verified status without signed sign-off from a named DOMIVANTA compliance analyst.',
          'Parties introduced through DOMIVANTA may not solicit off-platform cash deposits or bypass designated custodial escrow settlement rails during an active verified transaction.',
        ],
      },
      {
        heading: '4. Modifications & Governing Framework',
        paragraphs: [
          'Transactions settle under the applicable property and corporate laws of the asset’s host jurisdiction (including Nigerian State Land Registries, Ghana Lands Commission, and OHADA Uniform Acts).',
        ],
      },
    ],
  },
  {
    id: 'privacy',
    shortLabel: 'Privacy Policy',
    title: 'Privacy & Data Protection Policy',
    effectiveDate: 'December 17, 2026',
    appliesTo: 'Platform visitors, enquirers, KYC applicants, and account holders',
    summary:
      'Explains how DOMIVANTA collects, processes, safeguards, and retains personal and corporate compliance records in alignment with West African data protection laws (including NDPA & Ghana DPA).',
    clauses: [
      {
        heading: '1. Data We Collect',
        paragraphs: [
          'Account and enquiry details: full name, email address, phone/WhatsApp number, user role, preferred viewing dates, and messages submitted through inspection or investment forms.',
          'Compliance & KYC records: government-issued identification, CAC/Registrar General/OHADA corporate extracts, and title documents submitted for onboarding or fractional allocation.',
        ],
      },
      {
        heading: '2. Purpose & Lawful Basis of Processing',
        paragraphs: [
          'We process personal information strictly to coordinate verified property viewings, prepare custodial escrow documentation, perform mandatory anti-money-laundering screening, and respond to WhatsApp or email enquiries.',
          'DOMIVANTA does not sell user contact details to third-party marketing brokers or ad networks.',
        ],
      },
      {
        heading: '3. Retention & Local Device Storage',
        paragraphs: [
          'Statutory KYC and escrow audit logs are retained in accordance with financial compliance obligations. Session preferences, saved listings, and local form drafts remain stored on your browser until cleared.',
        ],
      },
      {
        heading: '4. Your Data Rights & Privacy Contact',
        paragraphs: [
          'You may request access to, correction of, or deletion of personal enquiry data (subject to statutory anti-fraud retention requirements) by emailing ekeobibenjamin16@gmail.com or messaging 07069026283.',
        ],
      },
    ],
  },
  {
    id: 'cookies',
    shortLabel: 'Cookie Policy',
    title: 'Cookie & Local Storage Policy',
    effectiveDate: 'December 17, 2026',
    appliesTo: 'All web application users',
    summary:
      'Details essential browser storage and cookies used to keep saved listings, session state, and enquiry drafts working reliably without invasive tracking.',
    clauses: [
      {
        heading: '1. Essential Functional Storage',
        paragraphs: [
          'DOMIVANTA uses essential browser localStorage keys (such as saved property IDs, logged inspection references, unit allocation drafts, and signed-in session state) so your marketplace activity persists across page reloads.',
        ],
      },
      {
        heading: '2. No Third-Party Behavioral Ad Trackers',
        paragraphs: [
          'We do not embed third-party cross-site advertising cookies or sell browsing telemetry.',
        ],
      },
      {
        heading: '3. Managing Browser Storage',
        paragraphs: [
          'You can clear site storage or block cookies at any time in your browser settings. Clearing local storage resets saved properties and local session state on your device.',
        ],
      },
    ],
  },
  {
    id: 'aml-kyc',
    shortLabel: 'AML / KYC Policy',
    title: 'Anti-Money Laundering & KYC Compliance Policy',
    effectiveDate: 'December 17, 2026',
    appliesTo: 'Buyers, fractional investors, property owners, and developers',
    summary:
      'Establishes mandatory identity verification, beneficial ownership transparency, and source-of-funds controls across NGN, GHS, XOF, SLE, LRD, and GMD corridors.',
    clauses: [
      {
        heading: '1. Customer & Sponsor Due Diligence',
        paragraphs: [
          'All developers and property sellers undergo corporate registry verification (CAC, Registrar General, or OHADA RCCM) and beneficial owner identity checks prior to listing approval.',
          'Investors reserving fractional units and outright buyers closing through escrow must complete identity verification before capital disbursement or title transfer.',
        ],
      },
      {
        heading: '2. Prohibition of Anonymous Cash & Third-Party Funding',
        paragraphs: [
          'Escrow and trustee accounts accept traceable bank transfers matching the verified buyer or SPV subscriber name. Unverified cash deposits or anonymous third-party transfers are rejected and returned.',
        ],
      },
      {
        heading: '3. Suspicious Activity Reporting',
        paragraphs: [
          'Any user who encounters forged title instruments, unauthorized payment demands, or suspected fraud must escalate immediately via "Report suspicious activity" or our direct compliance line (07069026283 / ekeobibenjamin16@gmail.com).',
        ],
      },
    ],
  },
  {
    id: 'escrow',
    shortLabel: 'Escrow & Refunds',
    title: 'Escrow Settlement, Disbursement & Refund Policy',
    effectiveDate: 'December 17, 2026',
    appliesTo: 'Property purchases, rental bookings, and fractional project SPVs',
    summary:
      'Defines how purchase deposits and investor capital are ring-fenced in trustee or custodial accounts and released strictly upon verified milestones or title handover.',
    clauses: [
      {
        heading: '1. Ring-Fenced Custodial Accounts',
        paragraphs: [
          'Client funds are never commingled with DOMIVANTA corporate operating funds or transferred directly to a developer’s discretionary account prior to verification sign-off.',
        ],
      },
      {
        heading: '2. Milestone-Gated & Deed-Gated Releases',
        paragraphs: [
          'For direct property purchases, closing funds release only against executed transfer deeds, confirmed registry filings, and snagging sign-off.',
          'For development SPVs, capital releases strictly in tranches certified by an independent Quantity Surveyor and DOMIVANTA compliance officer.',
        ],
      },
      {
        heading: '3. Under-Review Holds & Cancellation Refunds',
        paragraphs: [
          'Assets marked "Under review" remain on funding hold; priority waitlist reservations require zero capital transfer until Verified status is granted.',
          'If a verified listing fails pre-closing title revalidation or a sponsor withdraws prior to deed execution, escrowed buyer commitments are refunded to the originating bank account less verified bank transfer charges.',
        ],
      },
    ],
  },
  {
    id: 'risks',
    shortLabel: 'Risk Disclosures',
    title: 'Real Estate & Fractional Investment Risk Disclosures',
    effectiveDate: 'December 17, 2026',
    appliesTo: 'All prospective and active fractional real estate investors',
    summary:
      'Plain-language summary of capital, liquidity, construction, tenant occupancy, and local currency risks associated with property participation.',
    clauses: [
      {
        heading: '1. Capital at Risk & Non-Guaranteed Returns',
        paragraphs: [
          'Fractional real estate investments are not bank deposits and are not capital-guaranteed. Projected annual yields (e.g., 13.8%–16.0% p.a.) are forward-looking estimates derived from construction budgets or current lease rates and may not be achieved.',
        ],
      },
      {
        heading: '2. Illiquidity & Holding Horizon',
        paragraphs: [
          'Development and yield SPV allocations typically span 18 to 36 months. There is no guaranteed secondary market for early exit prior to asset sale, refinancing, or maturity.',
        ],
      },
      {
        heading: '3. Construction, Cost Inflation & Occupancy Variance',
        paragraphs: [
          'Building material price movements, permitting delays, or lower-than-projected commercial/residential tenant occupancy can extend timelines or reduce net distributable income.',
        ],
      },
      {
        heading: '4. Local Currency Denomination',
        paragraphs: [
          'Investments are denominated in NGN, GHS, or XOF matching underlying property revenues. Investors funding from or converting into foreign currencies assume exchange-rate risk.',
        ],
      },
    ],
  },
  {
    id: 'verification-policy',
    shortLabel: 'Verification Standards',
    title: 'Verification Standards & 90-Day Revalidation Policy',
    effectiveDate: 'December 17, 2026',
    appliesTo: 'All listings and offerings displayed on DOMIVANTA',
    summary:
      'Explains the exact documentary audit criteria behind every Verified badge, mandatory 90-day revalidation expiry, and explicit limits of platform verification.',
    clauses: [
      {
        heading: '1. Four-Pillar Verification Protocol',
        paragraphs: [
          'Every Verified listing requires documented pass results across: (a) Official Land Registry Title Search, (b) Municipal Building/Zoning & Fire Safety Permits, (c) Corporate/Owner Legal Identity & Mandate, and (d) Physical Site & Boundary Coordinate Confirmation.',
        ],
      },
      {
        heading: '2. Named Reviewer Accountability',
        paragraphs: [
          'Every Verification Evidence Ledger publishes the full name, role, and exact timestamp of the compliance analyst who reviewed the file, alongside the scope summary and limits disclosure.',
        ],
      },
      {
        heading: '3. Mandatory 90-Day Revalidation & Automatic Suspension',
        paragraphs: [
          'Verified status automatically expires upon reaching the scheduled revalidation date (typically 90 days) or earlier if a fire certificate, tax clearance, or custodial addendum lapses—reverting the listing to Under review.',
        ],
      },
    ],
  },
  {
    id: 'acceptable-use',
    shortLabel: 'Acceptable Use',
    title: 'Acceptable Use & Whistleblower Protection Policy',
    effectiveDate: 'December 17, 2026',
    appliesTo: 'All platform participants and partners',
    summary:
      'Sets conduct standards for truthful property marketing, respectful enquiries, and protected escalation of suspected misconduct.',
    clauses: [
      {
        heading: '1. Prohibited Conduct',
        paragraphs: [
          'Users may not upload fabricated deeds, misrepresent floor areas or completion status, scrape verification ledgers for unauthorized commercial resale, or harass compliance staff and sellers.',
        ],
      },
      {
        heading: '2. Immediate Listing Suspension',
        paragraphs: [
          'DOMIVANTA reserves the right to place any property or sponsor account on immediate hold upon credible evidence of competing title claims, court injunctions, or off-platform payment solicitation.',
        ],
      },
      {
        heading: '3. Protected Whistleblower Channel',
        paragraphs: [
          'Good-faith reports made through the "Report suspicious activity" form or sent to ekeobibenjamin16@gmail.com / WhatsApp 07069026283 are reviewed confidentially within 4 business hours.',
        ],
      },
    ],
  },
];

export interface ContactChannelPill {
  id: string;
  label: string;
  ariaLabel: string;
  actionType: 'external' | 'properties' | 'invest' | 'trust';
  href?: string;
}

export interface ContactPolicyLink {
  id: string;
  label: string;
  policyId: PolicyId;
}

export interface ContactPageData {
  eyebrow: string;
  primaryEmail: string;
  copyHint: string;
  copiedHint: string;
  columns: {
    enquiriesLabel: string;
    enquiriesEmail: string;
    addressLabel: string;
    addressLine1: string;
    addressLine2: string;
    addressMapUrl: string;
    phoneLabel: string;
    phoneDisplay: string;
    phoneTelHref: string;
  };
  newsletter: {
    heading: string;
    placeholder: string;
    submitAriaLabel: string;
    successMessage: string;
  };
  channelPills: ContactChannelPill[];
  policyLinks: ContactPolicyLink[];
  faqCalloutLabel: string;
  faqBadgeTitle: string;
  copyrightLine: string;
  rightsLine: string;
  wordmark: string;
}

export const CONTACT_PAGE_DATA: ContactPageData = {
  eyebrow: "Let's Talk",
  primaryEmail: CONTACT_INFO.email,
  copyHint: 'Click to copy',
  copiedHint: 'Copied to clipboard',
  columns: {
    enquiriesLabel: 'Verification & Enquiries',
    enquiriesEmail: CONTACT_INFO.email,
    addressLabel: 'Address',
    addressLine1: '14 Adeola Odeku St,',
    addressLine2: 'Victoria Island, Lagos.',
    addressMapUrl:
      'https://www.google.com/maps/search/?api=1&query=14+Adeola+Odeku+St,+Victoria+Island,+Lagos',
    phoneLabel: 'WhatsApp & Phone',
    phoneDisplay: CONTACT_INFO.whatsappDisplay,
    phoneTelHref: `tel:+${CONTACT_INFO.whatsappIntl}`,
  },
  newsletter: {
    heading: 'Join us and subscribe to verified listing & SPV alerts!',
    placeholder: 'Email Address',
    submitAriaLabel: 'Subscribe to DOMIVANTA alerts',
    successMessage: 'Alert subscription confirmed. Verification briefs will arrive in your inbox.',
  },
  channelPills: [
    {
      id: 'whatsapp',
      label: 'WHATSAPP',
      ariaLabel: `Chat with DOMIVANTA on WhatsApp (${CONTACT_INFO.whatsappDisplay}) - Opens in new window`,
      actionType: 'external',
      href: buildWhatsAppUrl('Hello DOMIVANTA, I would like to speak with your verification & enquiry desk.'),
    },
    {
      id: 'email-desk',
      label: 'EMAIL DESK',
      ariaLabel: `Email DOMIVANTA directly at ${CONTACT_INFO.email}`,
      actionType: 'external',
      href: buildMailtoUrl(
        'DOMIVANTA Direct Contact Enquiry',
        'Hello DOMIVANTA,\n\nI would like to enquire about:',
      ),
    },
    {
      id: 'trust-ledger',
      label: 'TRUST LEDGER',
      ariaLabel: 'Open the DOMIVANTA Public Trust Ledger',
      actionType: 'trust',
    },
    {
      id: 'properties',
      label: 'PROPERTIES',
      ariaLabel: 'Browse verified West African properties',
      actionType: 'properties',
    },
    {
      id: 'invest',
      label: 'INVEST SPVS',
      ariaLabel: 'Explore verified fractional investment opportunities',
      actionType: 'invest',
    },
  ],
  policyLinks: [
    { id: 'terms', label: 'Terms & Conditions', policyId: 'terms' },
    { id: 'cookies', label: 'Cookies', policyId: 'cookies' },
    { id: 'privacy', label: 'Privacy Policy', policyId: 'privacy' },
  ],
  faqCalloutLabel: 'Read our FAQ!',
  faqBadgeTitle: 'DOMIVANTA FAQ',
  copyrightLine: '© DOMIVANTA 2026',
  rightsLine: 'ALL RIGHTS RESERVED',
  wordmark: 'DOMIVANTA',
};



