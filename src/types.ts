/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceDetail {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  category: 'registrations' | 'accounting' | 'taxation' | 'auditing' | 'consultancy';
  checklist: string[];
  processingTime: string;
  avgFee: string;
  iconName: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  desc: string;
  specialization: string;
  whatsappLink: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ClientInquiry {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  servicesSelected: string[];
  subject: string;
  message?: string;
  status: 'Received' | 'Assessing' | 'Consultation Scheduled';
  createdAt: string;
  estimatedFee: string;
  estimatedTimeline: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  text: string;
  rating: number;
}
