/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceDetail, TeamMember, FAQItem, Testimonial } from './types';

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'company-reg',
    title: 'Company Registration',
    shortDesc: 'Incorporate as high-authority Private Limited or One Person Company (OPC).',
    longDesc: 'Complete corporate registration, including digital signature certificates (DSC), Director Identification Numbers (DIN), name approval (RUN), and filing of Incorporation Form SPICe+ with the Ministry of Corporate Affairs (MCA). We deliver the Certificate of Incorporation, PAN, and TAN directly to you.',
    category: 'registrations',
    checklist: [
      'PAN & Aadhaar of all Directors',
      'Passport-sized photographs',
      'Proof of registered office address (Electricity bill / Rent agreement)',
      'NOC from property owner',
      'Latest bank statement of directors'
    ],
    processingTime: '7 - 10 working days',
    avgFee: '₹6,499 onwards',
    iconName: 'Building'
  },
  {
    id: 'gst-reg',
    title: 'GST Registration',
    shortDesc: 'Fast Goods & Services Tax registration for hassle-free interstate trading.',
    longDesc: 'Get legally registered under GST, avoid fines, collect tax from customers, and claim Input Tax Credit (ITC). Includes standard documentation compilation, application submission, and follow-ups with the GST department to ensure error-free ARN generation.',
    category: 'registrations',
    checklist: [
      'PAN card of business entity',
      'Partnership deed or incorporation certificate',
      'Promoter Aadhaar & PAN details',
      'Address proof of place of business',
      'Bank statement containing IFSC & Account details'
    ],
    processingTime: '3 - 5 working days',
    avgFee: '₹1,499 onwards',
    iconName: 'Percent'
  },
  {
    id: 'trademark-reg',
    title: 'Trademark Registration',
    shortDesc: 'Protect your unique brand equity, logo, and slogan legally.',
    longDesc: 'Establish legal ownership of your company names, product labels, and sound/visual marks. We perform extensive trademark public searches to avoid conflicts, classify products as per Nice Classification, and draft the TM-A application for submission.',
    category: 'registrations',
    checklist: [
      'Soft copy of logo or brand slogan',
      'Applicant identity & address proof',
      'User affidavit (if brand is already active in market)',
      'Power of attorney signed by applicant'
    ],
    processingTime: '2 - 3 working days (for TM logo TM allocation)',
    avgFee: '₹4,999 + Govt charges',
    iconName: 'ShieldCheck'
  },
  {
    id: 'llp-reg',
    title: 'LLP Registration',
    shortDesc: 'Form a Limited Liability Partnership with the safety of restricted liability.',
    longDesc: 'LLP combines the flexibility of standard partnership with the asset-protection of limited liability. We help in securing Name Approval, drafting of custom LLP Partnership Agreements, and filing Form 2 (details associated with incorporation) with MCA.',
    category: 'registrations',
    checklist: [
      'PAN & identity proof of all partners',
      'Address proof of registered office (Electricity bill/NOC)',
      'Signed LLP agreement copy'
    ],
    processingTime: '8 - 12 working days',
    avgFee: '₹5,999 onwards',
    iconName: 'Users'
  },
  {
    id: 'startup-india',
    title: 'Startup India Registration',
    shortDesc: 'Avail tax tax exemptions, patent benefits, and funding support.',
    longDesc: 'Achieve recognition from the DPIIT (Department for Promotion of Industry and Internal Trade) to enjoy exclusive benefits including a 3-year income tax holiday, self-certification privileges under labor and environmental laws, and faster patent application pipelines.',
    category: 'registrations',
    checklist: [
      'DPIIT online profile creation',
      'Brief description of innovative nature of business model',
      'Website, pitch-deck, video, or product patents'
    ],
    processingTime: '5 - 7 working days',
    avgFee: '₹2,999 onwards',
    iconName: 'Sparkles'
  },
  {
    id: 'roc-filings',
    title: 'ROC Annual Filings',
    shortDesc: 'Ensure mandatory MCA compliance and avoid high late penalties.',
    longDesc: 'Every company/LLP is legally required to submit its financial records and annual returns to the Registrar of Companies (ROC) yearly. We compile Form AOC-4 (Financial Statements), Form MGT-7 (Annual Return), and maintain clean minutes of boards/shareholder meetings.',
    category: 'registrations',
    checklist: [
      'Audited Balance Sheet & Profit & Loss Statement',
      'Director’s Report & Auditor’s Report',
      'Notice of AGM (Annual General Meeting)',
      'Active legal registration details'
    ],
    processingTime: '5 - 8 working days',
    avgFee: '₹4,500 per annum',
    iconName: 'ClipboardList'
  },
  {
    id: 'bookkeeping',
    title: 'Bookkeeping & Accounting',
    shortDesc: 'Accurate books of accounts curated as per global standards.',
    longDesc: 'Continuous, professional data entry, ledger mapping, and balance reconciliation. We process your receipts, invoices, expenses, and bank transactions using modern digital software tools. Includes daily journal entries, general ledger maintenance, accounts receivable/payable tracking, and secure financial records archiving.',
    category: 'accounting',
    checklist: [
      'Monthly bank statements (PDF or CSV formats)',
      'Sales and purchase invoices / bills',
      'Employee salary rosters & payroll outputs',
      'Prior year Balance Sheet'
    ],
    processingTime: 'Continuous (Monthly reports)',
    avgFee: '₹2,500 / month onwards',
    iconName: 'Receipt'
  },
  {
    id: 'financial-analysis',
    title: 'Financial Analysis & Advisory',
    shortDesc: 'Detailed variance analysis, diagnostic ratios, and MIS dashboards.',
    longDesc: 'Unlock your potential with monthly Management Information System (MIS) reports. We inspect sales margins, detect operational leaks, forecast cash requirements, and construct budgeting sheets to navigate your scaling journey safely with reliable diagnostics.',
    category: 'consultancy',
    checklist: [
      'Active general ledger dump',
      'Capital expenditure outline',
      'Management expectations and sales targets'
    ],
    processingTime: '4 - 7 days per report',
    avgFee: '₹5,000 / month',
    iconName: 'TrendingUp'
  },
  {
    id: 'tax-planning',
    title: 'Tax Planning & Compliance',
    shortDesc: 'Strategic tax mitigation strategies with full legal compliance.',
    longDesc: 'Minimize tax burden legally and safely. We calculate exact advance tax liabilities, file monthly/quarterly GST returns (GSTR-1, GSTR-3B), resolve reconciliation gaps, and file annual Income Tax Returns (ITR-1 to ITR-7) for businesses, firms, and individuals with maximum deductions.',
    category: 'taxation',
    checklist: [
      'Form 26AS & AIS/TIS exports',
      'GST portal credentials (secured)',
      'Previous year ITR filing returns',
      'Investment certificates (80C, 80D, etc.)'
    ],
    processingTime: '1 - 3 working days',
    avgFee: '₹2,500 / return',
    iconName: 'Scale'
  },
  {
    id: 'audit-assurance',
    title: 'Audit & Assurance Support',
    shortDesc: 'Assist during statutory, internal, tax, and process audits.',
    longDesc: 'Robust and trustworthy assurance evaluations. We implement thorough risk assessment framework documentation, verify physical internal balance sheets, conduct transaction sampling, and compile all evidence folders required for standard external statutory audits or commercial tax audit notices.',
    category: 'auditing',
    checklist: [
      'Invoices and physical vouchers',
      'Inventory count sheets',
      'Bank reconciliation proof',
      'Prior compliance filings logs'
    ],
    processingTime: '7 - 14 working days',
    avgFee: 'Variable (On Quotation)',
    iconName: 'FileCheck'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'dilshad',
    name: 'Dilshad',
    role: 'Manager',
    desc: 'Senior financial consultant overseeing overall client engagements, compliance audits, and advanced corporate tax configurations.',
    specialization: 'Corporate Strategy, Taxation & Auditing Support',
    whatsappLink: 'https://wa.me/919562066397?text=Hi%20Dilshad,%20I%20need%20expert%20business%20advisory%20from%20Uptrack'
  },
  {
    id: 'krishna-das',
    name: 'Krishna Das',
    role: 'Marketing Head',
    desc: 'Driving commercial strategies, client relation portals, branding, and strategic startup incubation across Kerala.',
    specialization: 'Startup Growth Consulting & Business Licensing',
    whatsappLink: 'https://wa.me/919562066397?text=Hi%20Krishna%20Das,%20I%20am%20looking%20for%20registration%20services%20for%20my%20business'
  },
  {
    id: 'nidhal',
    name: 'Nidhal',
    role: 'Assistant Manager',
    desc: 'Expert accounting analyst managing day-to-day bookkeeping pipelines, quick-reconciliations, and GST ledger setups.',
    specialization: 'GST Compliance, ROC Filings & Bookkeeping',
    whatsappLink: 'https://wa.me/919562066397?text=Hi%20Nidhal,%20I%20need%20assistance%20on%20my%20bookkeeping%20and%20weekly%20accounting'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Where is Uptrack Business Solutions located?',
    answer: 'Our main advisory office is located in Kozhikode (Calicut), Kerala (near Hilite Mall, Pantheeramkavu). We support clients across Kerala and pan-India digitally with state-of-the-art secure document portals.',
    category: 'general'
  },
  {
    id: 'faq-2',
    question: 'How long does it take to register a Private Limited company?',
    answer: 'Once all KYC documents (PAN, Aadhaar, Rent Agreement) are submitted, it takes approximately 7 to 10 working days for the Ministry of Corporate Affairs (MCA) to issue the Certificate of Incorporation, PAN, and TAN.',
    category: 'registrations'
  },
  {
    id: 'faq-3',
    question: 'Why is professional bookkeeping needed?',
    answer: 'Professional bookkeeping maintains systematic financial records which are vital for securing bank loans, presenting data to investors, paying accurate taxes, defending against audit queries, and measuring true product segment profitability.',
    category: 'accounting'
  },
  {
    id: 'faq-4',
    question: 'Do you help startups with DPIIT registration?',
    answer: 'Yes! We guide your startup through the Startup India portal ecosystem, optimize your pitch narrative to demonstrate innovation, and file the DPIIT application to unlock tax exemptions, intellectual property rebates, and tender priorities.',
    category: 'consultancy'
  },
  {
    id: 'faq-5',
    question: 'How do you structure your consultation fees?',
    answer: 'We provide highly competitive pricing packages for startups and SMEs. We have standard fixed-fee plans for registrations, and monthly recurring plans for ongoing taxation, GST, and bookkeeping.',
    category: 'general'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Muhammed Shafi',
    company: 'Apex Logistics, Calicut',
    text: 'Uptrack completely sorted our pending GST registrations and past year ROC filings. Their approach is direct, straightforward, and highly professional. Communication is super smooth.',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Anjali Menon',
    company: 'Zera Fashion Label',
    text: 'I partnered with Nidhal for our brand bookkeeping and Trademark registration. Best advisory experience in Kozhikode – absolute peace of mind for an early-stage creative company.',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Gautham S.',
    company: 'NextGen IT Labs',
    text: 'Highly recommend Dilshad and team for Startup India Recognition and complex company restructuring advice. Extremely clear insights and no hidden charges.',
    rating: 5
  }
];
