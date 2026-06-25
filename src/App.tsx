/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Building, 
  Percent, 
  ShieldCheck, 
  Users, 
  Sparkles, 
  ClipboardList, 
  Receipt, 
  TrendingUp, 
  Scale, 
  FileCheck, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  ExternalLink, 
  MessageSquare, 
  Plus, 
  Menu, 
  X, 
  Briefcase, 
  Award, 
  Smile, 
  Clock, 
  CheckCircle,
  Lock,
  Compass,
  Facebook,
  Instagram
} from 'lucide-react';
import { SERVICES_DATA, TEAM_MEMBERS, FAQ_DATA, TESTIMONIALS_DATA } from './data';
import CostEstimator from './components/CostEstimator';
import ClientWorkspace from './components/ClientWorkspace';
import UptrackLogo from './components/UptrackLogo';
import { ClientInquiry, ServiceDetail } from './types';

const WhatsAppIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.031 2C6.49 2 2 6.48 2 12.01c0 1.77.46 3.48 1.33 5l-1.33 4.88 5-1.31c1.47.8 3.12 1.23 4.81 1.23l.01-.01c5.54 0 10.03-4.5 10.03-10.03C21.85 6.48 17.56 2 12.031 2zm6.07 14c-.27.76-1.35 1.39-1.87 1.45-.48.05-.98.24-3-.62-2.58-1.1-4.22-3.8-4.35-3.98-.12-.17-1.03-1.4-1.03-2.67s.65-1.89.88-2.14c.23-.25.5-.31.67-.31h.48c.15 0 .36-.06.56.43.2.5.69 1.73.75 1.86.06.13.1.28.01.45-.09.17-.13.28-.26.43-.12.15-.26.34-.37.45-.12.15-.26.34-.37.45-.12.13-.25.27-.11.51.14.24.64 1.07 1.38 1.74.95.86 1.74 1.12 1.99 1.25.25.13.39.11.53-.06.14-.17.62-.73.79-.98.17-.25.34-.2.57-.12.23.09 1.46.7 1.72.83.26.13.43.19.49.3s.06.63-.21 1.39z" />
  </svg>
);

export default function App() {
  // Navigation & UI States
  const [activeCategory, setActiveCategory] = useState<'all' | 'registrations' | 'accounting' | 'taxation' | 'auditing' | 'consultancy'>('all');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>('company-reg');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [visibleFaqId, setVisibleFaqId] = useState<string | null>('faq-1');
  const [activeTab, setActiveTab] = useState<'estimator' | 'workspace'>('estimator');

  // Contact Form Inputs
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('New Consultation Request');
  const [message, setMessage] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(['company-reg']);
  const [validationError, setValidationError] = useState<string | null>(null);
  
  // Storage Inquiries State (Shared with children for hot-reloading)
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter Services
  const filteredServices = activeCategory === 'all' 
    ? SERVICES_DATA 
    : SERVICES_DATA.filter(s => s.category === activeCategory);

  const handleServiceSelectToggle = (id: string) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter(s => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !phone) {
      setValidationError('Please fill out your Name and Phone number.');
      return;
    }
    setValidationError(null);

    setIsSubmitting(true);

    setTimeout(() => {
      // Calculate estimated values based on selected services
      let totalFee = 0;
      selectedServices.forEach(sid => {
        const item = SERVICES_DATA.find(s => s.id === sid);
        if (item) {
          const val = parseInt(item.avgFee.replace(/[^0-9]/g, ''), 10) || 0;
          totalFee += val;
        }
      });

      const uniqueId = `inq-${Math.floor(1000 + Math.random() * 9000)}`;
      const newInquiry: ClientInquiry = {
        id: uniqueId,
        clientName,
        email: email || 'contact@client.com',
        phone,
        servicesSelected: selectedServices,
        subject: subject || 'Corporate Advisory Consultation',
        message: message,
        status: 'Received',
        createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        estimatedFee: totalFee > 0 ? `₹${totalFee.toLocaleString('en-IN')}` : 'To Be Estimated',
        estimatedTimeline: '3 - 7 working days'
      };

      // Push to localStorage safely
      let existing: string | null = null;
      try {
        existing = localStorage.getItem('uptrack_saved_inquiries');
      } catch (e) {
        console.warn('localStorage read access is restricted or denied', e);
      }
      
      let currentInquiries = [];
      if (existing) {
        try {
          currentInquiries = JSON.parse(existing);
        } catch (err) {
          console.error(err);
        }
      }
      const updatedList = [newInquiry, ...currentInquiries];
      try {
        localStorage.setItem('uptrack_saved_inquiries', JSON.stringify(updatedList));
      } catch (e) {
        console.warn('localStorage write access is restricted or denied', e);
      }

      setIsSubmitting(false);
      setFormSubmitted(true);
      
      // Auto switch view tab to workspace so clients can instantly see their submission
      setActiveTab('workspace');

      // Clear form inputs
      setClientName('');
      setEmail('');
      setPhone('');
      setMessage('');
      
      // Toast transition reset
      setTimeout(() => {
        setFormSubmitted(false);
      }, 6000);

      // Scroll smoothly to interactive workspace
      const targetElement = document.getElementById('interactive-workspace-hub');
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1200);
  };

  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'Building': return <Building className="h-5 w-5" />;
      case 'Percent': return <Percent className="h-5 w-5" />;
      case 'ShieldCheck': return <ShieldCheck className="h-5 w-5" />;
      case 'Users': return <Users className="h-5 w-5" />;
      case 'Sparkles': return <Sparkles className="h-5 w-5" />;
      case 'ClipboardList': return <ClipboardList className="h-5 w-5" />;
      case 'Receipt': return <Receipt className="h-5 w-5" />;
      case 'TrendingUp': return <TrendingUp className="h-5 w-5" />;
      case 'Scale': return <Scale className="h-5 w-5" />;
      case 'FileCheck': return <FileCheck className="h-5 w-5" />;
      default: return <Briefcase className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-emerald-500 selection:text-neutral-900 leading-normal" id="applet-viewport">
      
      {/* Styled Navbar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <a href="#applet-viewport" className="flex items-center hover:opacity-90 transition" id="brand-logo-link">
            <UptrackLogo className="h-8 md:h-9 w-auto" />
          </a>

          {/* Desktop Navigation Link Hierarchy */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-neutral-600">
            <a href="#about-us-section" className="hover:text-neutral-900 transition-colors">About Us</a>
            <a href="#services-catalog" className="hover:text-neutral-900 transition-colors">Services</a>
            <a href="#interactive-workspace-hub" className="hover:text-neutral-900 transition-colors">Tax Estimator & Cabinet</a>
            <a href="#meet-advisors" className="hover:text-neutral-900 transition-colors">Our Team</a>
            <a href="#faq-section" className="hover:text-neutral-900 transition-colors">Advisory FAQ</a>
          </nav>

          {/* Right actions */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href="tel:+919562066397"
              className="text-xs font-semibold text-neutral-700 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded-xl px-4 py-2.5 flex items-center gap-1.5 transition"
            >
              <Phone className="h-3.5 w-3.5 text-neutral-500" />
              <span>+91 9562066397</span>
            </a>
            
            <a
              href="#contact-quote-form"
              className="text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl px-5 py-2.5 flex items-center gap-1.5 shadow-sm hover:shadow transition"
              id="get-started-nav"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Get Free Quote</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="lg:hidden p-2 text-neutral-600 hover:text-neutral-900 rounded-xl hover:bg-neutral-50 transition cursor-pointer"
            id="mobile-menu-trigger"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-100 bg-white/95 px-4 py-6 space-y-4 shadow-xl" id="mobile-dropdown-nav">
            <div className="flex flex-col gap-3.5 text-sm font-semibold text-neutral-700">
              <a 
                href="#about-us-section" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-emerald-600 py-1 transition-colors"
              >
                About Us
              </a>
              <a 
                href="#services-catalog" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-emerald-600 py-1 transition-colors"
              >
                Services Catalog
              </a>
              <a 
                href="#interactive-workspace-hub" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-emerald-600 py-1 transition-colors"
              >
                Interactive Tool & Locker
              </a>
              <a 
                href="#meet-advisors" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-emerald-600 py-1 transition-colors"
              >
                Meet Partners
              </a>
              <a 
                href="#faq-section" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-emerald-600 py-1 transition-colors"
              >
                Auditing FAQ
              </a>
            </div>

            <div className="pt-4 border-t border-neutral-100 flex flex-col gap-2.5">
              <a 
                href="tel:+919562066397"
                className="text-center text-xs font-semibold text-neutral-700 bg-neutral-100 py-3 rounded-xl block border border-neutral-200"
              >
                Call Support: (+91) 9562066397
              </a>
              <a 
                href="#contact-quote-form"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center text-xs font-bold text-white bg-emerald-600 py-3 rounded-xl block shadow-sm"
              >
                Inquire & Get Consultation
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-white" id="hero-section">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text */}
            <div className="col-span-1 lg:col-span-7 space-y-6">
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-neutral-900 tracking-tight font-sans leading-[1.08]">
                Forecasting Your Future Through <span className="text-emerald-600 relative inline-block">Finance</span>
              </h1>
              
              <p className="text-neutral-600 text-base md:text-lg leading-relaxed max-w-2xl">
                Uptrack Business Solutions is a professional services advisory firm based in Kozhikode, Kerala. We empower ambitious enterprises with seamless digital company incorporation, proactive GST tax planning, meticulous bookkeeping, and authoritative statutory auditing support.
              </p>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a 
                  href="#interactive-workspace-hub"
                  className="px-7 py-4 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-sm tracking-tight rounded-2xl flex items-center justify-center gap-2 shadow-lg transition"
                >
                  <span>Launch Cost Estimator</span>
                  <ArrowRight className="h-4.5 w-4.5 text-emerald-400" />
                </a>

                <a 
                  href="#services-catalog"
                  className="px-7 py-4 bg-neutral-50 hover:bg-neutral-100 text-neutral-800 font-bold text-sm border border-neutral-250 rounded-2xl flex items-center justify-center gap-2 transition"
                >
                  <span>Explore Services</span>
                </a>
              </div>

              {/* Dynamic stats banner */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 xl:gap-6 pt-8 border-t border-neutral-100 text-right leading-[25px] pb-[10px]">
                <div>
                  <div className="text-3xl font-extrabold text-neutral-900 font-mono tracking-tight leading-[44px] text-center">50+</div>
                  <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mt-1 text-center">SMEs Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-extrabold text-neutral-900 font-mono tracking-tight text-center">4+</div>
                  <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mt-1">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-extrabold text-neutral-900 font-mono tracking-tight">98%</div>
                  <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mt-1">Client Retention</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-extrabold text-[#111111] font-mono tracking-tight">24/7</div>
                  <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mt-1">Active Advisors</div>
                </div>
              </div>

            </div>

            {/* Premium Aesthetic Interactive Side Preview Card */}
            <div className="col-span-1 lg:col-span-5 relative">
              <div className="absolute -inset-2 rounded-3xl bg-emerald-500/10 blur-xl opacity-30" />
              
              {/* Outer glass panel */}
              <div className="relative bg-neutral-900 text-white p-6 md:p-8 rounded-3xl shadow-2xl border border-neutral-800 space-y-6">
                
                {/* Visual header */}
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 font-mono">
                      Real-time Analytics Sandbox
                    </span>
                  </div>
                  <Compass className="h-5 w-5 text-neutral-500" />
                </div>

                <div className="space-y-4">
                  <div className="text-xs text-neutral-400 leading-relaxed">
                    "We do not just organize ledgers; we engineer long-term cash flow predictability and legal structural integrity."
                  </div>

                  {/* Aesthetic visual metrics */}
                  <div className="space-y-3 pt-2">
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-neutral-300 font-sans mb-1.5">
                        <span>Corporate Tax Mitigation Shield</span>
                        <span className="text-emerald-400 font-mono">92%</span>
                      </div>
                      <div className="w-full bg-neutral-800 rounded-full h-1">
                        <div className="bg-emerald-400 h-1 rounded-full w-[92%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold text-neutral-300 font-sans mb-1.5">
                        <span>GST Filing Accuracy Score</span>
                        <span className="text-emerald-400 font-mono">100%</span>
                      </div>
                      <div className="w-full bg-neutral-800 rounded-full h-1">
                        <div className="bg-emerald-400 h-1 rounded-full w-full" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated consultation prompt */}
                <div className="bg-white/5 border border-white/10 p-3.5 rounded-2xl flex items-center gap-3">
                  <div className="bg-emerald-500/10 p-2.5 rounded-xl text-emerald-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-150">Fast-Track Compliance Guarantee</h4>
                    <p className="text-[10px] text-neutral-400 mt-0.5">Approved under DPIIT & Ministry of Corporate Affairs norms.</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-center">
                  <a 
                    href="https://wa.me/919562066397?text=Hi%20Uptrack,%20I%20am%20interested%20in%20setting%20up%20a%20private%20limited%20company"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-1 text-[11px] font-bold tracking-tight rounded-xl bg-white text-neutral-900 hover:bg-neutral-100 transition cursor-pointer"
                  >
                    Quick Chat
                  </a>
                  <a 
                    href="#interactive-workspace-hub"
                    className="py-3 px-1 text-[11px] font-bold tracking-tight rounded-xl border border-white/25 hover:border-white text-white transition cursor-pointer"
                  >
                    Open Estimator →
                  </a>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Our Story / About Us Section */}
      <section className="pt-[60px] pb-20 md:pb-24 bg-[#fbfbfb]" id="about-us-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-5">
            <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-extrabold">
              Trusted Corporate Ally
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight font-sans">
              About Uptrack Business Solutions
            </h2>
            <p className="text-neutral-500 text-sm md:text-base leading-loose max-w-2xl mx-auto">
              We leverage meticulous accounting standards and comprehensive legal compliance databases to provide seamless organizational advisory under one roof. Our goal is to lift the operational burden so entrepreneurs focus on pure market disruption.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Stat Card 1 */}
            <div className="p-8 bg-white border border-neutral-100 rounded-3xl shadow-xs space-y-4">
              <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                <Building className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 tracking-tight">Structured Compliance</h3>
              <p className="text-neutral-500 text-xs md:text-sm leading-loose">
                We handle the end-to-end legal formalities required by MCA, GST Department, Income Tax, and ROC so you remain fully protected from statutory penalties.
              </p>
            </div>

            {/* Stat Card 2 */}
            <div className="p-8 bg-white border border-neutral-100 rounded-3xl shadow-xs space-y-4">
              <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                <Receipt className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 tracking-tight">Financial Precision</h3>
              <p className="text-neutral-500 text-xs md:text-sm leading-loose">
                Our accountants categorize every invoice and reconcile balance books to construct high-credibility MIS reports that simplify securing institutional debt or venture capital.
              </p>
            </div>

            {/* Stat Card 3 */}
            <div className="p-8 bg-white border border-neutral-100 rounded-3xl shadow-xs space-y-4">
              <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 tracking-tight">Incubating Ambition</h3>
              <p className="text-neutral-500 text-xs md:text-sm leading-loose">
                From simple Sole Proprietor registries into multinational Private Limited holdings, our team provides custom, scale-adapted solutions for Kozhikode's startup wave.
              </p>
            </div>

          </div>

          {/* Special highlights section near Hilite Mall */}
          <div className="mt-12 bg-neutral-900 rounded-3xl p-6 md:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <h4 className="text-lg font-bold tracking-tight">Located Directly opposite Hilite Mall area, Kozhikode</h4>
              <p className="text-neutral-400 text-xs md:text-sm leading-loose">
                Drop in for a face-to-face strategizing session with Dilshad or Krishna Das. Get premium advisor support across Pantheeramkavu, Kozhikode, and all surrounding enterprise hubs.
              </p>
            </div>
            <a 
              href="https://wa.me/919562066397?text=Hi%20Uptrack,%20I%2520want%252520to%25252520arrange%2525252520a%252525252520face%25252525252520to%25252525252520face%25252525252520tax%25252525252520consultation%25252525252520at%25252525252520your%25252525252520Kozhikode%25252525252520offset" 
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-6 bg-white text-neutral-900 rounded-2xl font-bold text-xs tracking-tight shadow-md hover:bg-neutral-100 transition whitespace-nowrap self-start md:self-center cursor-pointer"
            >
              Get Location & Directions
            </a>
          </div>

        </div>
      </section>

      {/* Services Section with Interactive Detail Expansion */}
      <section className="pb-20 md:pb-24 scroll-mt-20 bg-white" id="services-catalog" style={{ paddingTop: '60px' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-5" style={{ marginBottom: '75px' }}>
            <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-extrabold">
              Our Capabilities Catalog
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight font-sans">
              Dynamic Accounting & Legal Services
            </h2>
            <p className="text-neutral-500 text-xs md:text-sm leading-loose max-w-2xl mx-auto">
              Browse our services, inspect mandatory lists of digital attachments you must organize, review realistic completion durations, and flag desired tasks to auto-populate the Cost Estimator.
            </p>
          </div>

          {/* Interactive Category Selector Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-4xl mx-auto">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'registrations', label: 'Registrations & Licensing' },
              { id: 'accounting', label: 'Bookkeeping' },
              { id: 'taxation', label: 'Tax Planning' },
              { id: 'auditing', label: 'Audits & Assurance' },
              { id: 'consultancy', label: 'Financial Advisory' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveCategory(tab.id as any);
                  // Auto expand first service in category
                  const match = SERVICES_DATA.find(s => tab.id === 'all' ? true : s.category === tab.id);
                  if (match) setExpandedServiceId(match.id);
                }}
                className={`px-4 py-2 text-xs font-bold rounded-full border transition-all cursor-pointer ${
                  activeCategory === tab.id 
                    ? 'bg-neutral-900 border-neutral-900 text-white font-semibold' 
                    : 'bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Services Visual Grid & Expansion Board */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* List column */}
            <div className="col-span-1 lg:col-span-5 space-y-3 max-h-[550px] overflow-y-auto pr-2">
              {filteredServices.map(service => {
                const isActive = expandedServiceId === service.id;
                return (
                  <div
                    key={service.id}
                    onClick={() => setExpandedServiceId(service.id)}
                    className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                      isActive 
                        ? 'bg-emerald-50/20 border-emerald-500 shadow-xs' 
                        : 'bg-neutral-50/50 border-neutral-200 hover:bg-neutral-50'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className={`p-2.5 rounded-xl ${isActive ? 'bg-emerald-600 text-white' : 'bg-neutral-150 text-neutral-600'}`}>
                        {getServiceIcon(service.iconName)}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-sm text-neutral-900 tracking-tight">{service.title}</div>
                        <p className="text-neutral-500 text-[11px] leading-loose mt-0.5 line-clamp-1">{service.shortDesc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Expansion panel for selected service */}
            <div className="col-span-1 lg:col-span-7 bg-neutral-50 border border-neutral-200 p-6 md:p-8 rounded-3xl space-y-6">
              {(() => {
                const sObj = SERVICES_DATA.find(s => s.id === expandedServiceId);
                if (!sObj) return (
                  <div className="text-center py-12 text-neutral-400 text-xs">
                    Select a service on the left to see full details, checklists, and fee estimators.
                  </div>
                );

                return (
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-neutral-200 pb-5">
                      <div>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 rounded px-2 py-0.5 uppercase tracking-wider font-mono">
                          {sObj.category.toUpperCase()}
                        </span>
                        <h3 className="text-xl md:text-2xl font-bold text-neutral-900 mt-2 font-sans tracking-tight">
                          {sObj.title}
                        </h3>
                        <p className="text-xs text-neutral-500 mt-1 font-mono">
                          Standard Processing Window: <span className="text-neutral-800 font-semibold">{sObj.processingTime}</span>
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <div className="text-xs text-neutral-400 uppercase tracking-widest font-semibold">Starting Price</div>
                        <div className="text-2xl font-extrabold text-neutral-950 font-mono mt-0.5">
                          {sObj.avgFee}
                        </div>
                      </div>
                    </div>

                    {/* Detailed description */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider">Service Scope Overview</h4>
                      <p className="text-neutral-600 text-xs md:text-sm leading-loose">
                        {sObj.longDesc}
                      </p>
                    </div>

                    {/* Document checklist */}
                    <div className="bg-white p-5 rounded-2xl border border-neutral-200 space-y-3.5 shadow-xs">
                      <div className="text-xs font-bold text-neutral-700 uppercase tracking-wider flex items-center gap-1.5">
                        <ClipboardList className="h-4.5 w-4.5 text-emerald-500" />
                        <span>Required Attachments & Documents Checklist</span>
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-600">
                        {sObj.checklist.map((item, idx) => (
                           <li key={idx} className="flex items-start gap-2 leading-loose">
                            <span className="text-emerald-500 mt-0.5">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Fast Track Consultation CTA */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-neutral-200">
                      <div className="text-xs text-neutral-500 flex items-center gap-1">
                        <Lock className="h-3.5 w-3.5 text-neutral-400" />
                        <span>All digital uploads are encrypted with AES-256 protocols</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                        <button
                          type="button"
                          onClick={() => {
                            handleServiceSelectToggle(sObj.id);
                            // Highlight or alert
                          }}
                          className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                            selectedServices.includes(sObj.id)
                              ? 'bg-neutral-200 text-neutral-800'
                              : 'bg-neutral-900 hover:bg-neutral-800 text-white shadow-xs'
                          }`}
                        >
                          {selectedServices.includes(sObj.id) ? '✓ Added to Inquiry' : 'Add to Consultation'}
                        </button>
                        
                        <a
                          href={`https://wa.me/919562066397?text=Hi%20Uptrack,%20I%20need%20expert%20assistance%20on%20${encodeURIComponent(sObj.title)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-800 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          <span>Direct Chat</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

          </div>

        </div>
      </section>

      {/* Interactive Hub Column */}
      <section className="py-16 bg-[#fafafa] scroll-mt-20 border-t border-neutral-100" id="interactive-workspace-hub">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-extrabold">
              Interactive Digital Sandbox
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight font-sans">
              Cost Estimator & Specialist Cabinet
            </h2>
            <p className="text-neutral-500 text-xs md:text-sm leading-relaxed">
              Switch tabs below to calculate custom corporate registration packages or simulate document submission workflows and secure receipts archiving.
            </p>
          </div>

          {/* Hub Tab Switcher */}
          <div className="flex border-b border-neutral-200 max-w-md mx-auto p-1 bg-neutral-100 rounded-2xl">
            <button
              onClick={() => setActiveTab('estimator')}
              className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeTab === 'estimator' 
                  ? 'bg-white text-neutral-900 shadow-sm' 
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              1. Fee Estimator & Planner
            </button>
            <button
              onClick={() => setActiveTab('workspace')}
              className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeTab === 'workspace' 
                  ? 'bg-white text-neutral-900 shadow-sm' 
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              2. Specialist Document Locker
            </button>
          </div>

          <div>
            {activeTab === 'estimator' ? (
              <CostEstimator />
            ) : (
              <ClientWorkspace />
            )}
          </div>

        </div>
      </section>

      {/* Strategic Team Profile Grid */}
      <section className="py-16 bg-[#fbfbfb] scroll-mt-20 border-t border-neutral-100" id="meet-advisors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 font-sans">
            <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-extrabold">
              Executive Directory
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
              Advisory Partners & Directors
            </h2>
            <p className="text-neutral-500 text-xs md:text-sm leading-relaxed">
              Connect directly with Uptrack’s certified business heads to answer your specific, sector-specific tax optimization questions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map(member => (
              <div 
                key={member.id}
                className="bg-white border border-neutral-200 rounded-3xl p-6.5 relative hover:shadow-md transition-shadow flex flex-col justify-between"
                id={`team-card-${member.id}`}
              >
                <div>
                  <span className="text-[10px] font-bold text-emerald-750 bg-emerald-50/70 px-2.5 py-1 rounded-full font-mono uppercase tracking-wider inline-block">
                    {member.role}
                  </span>
                  
                  <h3 className="text-lg font-bold text-neutral-900 mt-3 font-sans">
                    {member.name}
                  </h3>
                  
                  <p className="text-[11px] text-neutral-400 font-mono mt-0.5">
                    Spec: <strong className="text-neutral-700">{member.specialization}</strong>
                  </p>

                  <p className="text-neutral-500 text-xs md:text-sm leading-relaxed mt-4">
                    {member.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100">
                  <a
                    href={member.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-1 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs shadow-xs hover:-translate-y-0.5 transition cursor-pointer"
                  >
                    <span>Connect with {member.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Structured Customer Reviews */}
      <section className="py-16 bg-white border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4" style={{ marginTop: '0px', paddingTop: '10px' }}>
            <span className="text-emerald-300 font-mono text-xs uppercase tracking-widest font-extrabold px-3 py-1 bg-neutral-950 rounded-full" style={{ paddingTop: '5px', paddingBottom: '5px' }}>
              Real Client Success
            </span>
            <h2 className="text-3xl font-extrabold text-neutral-900 tracking-tight font-sans" style={{ marginBottom: '5px', marginTop: '5px', paddingTop: '4px', paddingBottom: '2px' }}>
              Feedback from Kozhikode Enterprises
            </h2>
            <p className="text-neutral-500 text-xs md:text-sm" style={{ paddingBottom: '4px', paddingTop: '3px' }}>
              Read how local business founders trust our team to sort out bookkeeping, registers and audits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.map((t, i) => (
              <div key={t.id} className="p-6 bg-neutral-50 border border-neutral-150 rounded-2xl flex flex-col justify-between">
                <div>
                  {/* Rating stars */}
                  <div className="flex text-amber-400 gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <span key={idx} className="text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-neutral-700 text-xs md:text-sm leading-relaxed italic">
                    "{t.text}"
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-neutral-200">
                  <div className="font-bold text-sm text-neutral-900">{t.name}</div>
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-neutral-400 mt-0.5">{t.company}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center bg-emerald-50 border border-emerald-100 rounded-2xl py-5 max-w-2xl mx-auto text-xs px-6 font-semibold text-emerald-900">
            "98% customer client retention rate verified for the 2025 financial annual reporting wave."
          </div>

        </div>
      </section>

      {/* Interactive Consultation Form Section */}
      <section className="py-16 bg-neutral-50 scroll-mt-20 border-t border-b border-neutral-150" id="contact-quote-form">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-extrabold">
              Get Started In 1-Minute
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 font-sans">
              Request Your Free Advisory Callback
            </h2>
            <p className="text-neutral-500 text-xs md:text-sm leading-relaxed">
              Fill out your details and tag the required registers. This callback ticket instantly builds a safe tracking workspace inside the <strong>Specialist Document Locker</strong> panel.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-neutral-150 shadow-xs p-6 md:p-8">
            <form onSubmit={handleFormSubmit} className="space-y-6">
              
              {formSubmitted && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 animate-fade-in">
                  <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-emerald-900">Proposal Ticket Saved in Workspace!</h4>
                    <p className="text-[11px] text-emerald-700 mt-0.5">
                      Your proposal has been loaded into your local Specialist Locker below. You can now simulate digital doc uploads!
                    </p>
                  </div>
                </div>
              )}

              {validationError && (
                <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-3 animate-fade-in text-rose-900">
                  <span className="text-xs font-bold font-sans">
                    {validationError}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="text-xs font-bold text-neutral-700 block mb-1.5">What is your Name? *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-neutral-50 border border-neutral-250 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
                    id="quote-sender-name"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-neutral-700 block mb-1.5">Email Address</label>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-neutral-50 border border-neutral-250 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-neutral-700 block mb-1.5">Mobile Phone (WhatsApp) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 95620 66397"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-neutral-50 border border-neutral-250 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
                    id="quote-sender-phone"
                  />
                </div>
              </div>

              {/* Service tags multi-select */}
              <div>
                <span className="text-xs font-bold text-neutral-700 block mb-2.5">
                  Select Required Advisory Areas:
                </span>
                <div className="flex flex-wrap gap-2">
                  {SERVICES_DATA.map(s => {
                    const isSelected = selectedServices.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleServiceSelectToggle(s.id)}
                        className={`px-3 py-2 text-xs rounded-xl border transition cursor-pointer ${
                          isSelected 
                            ? 'bg-neutral-900 border-neutral-900 text-white font-semibold' 
                            : 'bg-neutral-50 border-neutral-200 text-neutral-600 hover:bg-neutral-100'
                        }`}
                      >
                        {isSelected ? '✓' : '+'} {s.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-700 block mb-1.5">Consultation Subject</label>
                <input
                  type="text"
                  placeholder="e.g. Setting up dynamic Private Limited model"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-neutral-50 border border-neutral-250 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-700 block mb-1.5">Additional message / specific challenges</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your startup or company context, location, and existing GST challenges..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-neutral-50 border border-neutral-250 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3.5 border-t border-neutral-100">
                <p className="text-[11px] text-neutral-400">
                  By clicking submit, you initialize a tracking token inside this browser’s client storage engine.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-7 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                  id="submit-consultation-btn"
                >
                  {isSubmitting ? (
                    <span>Registering Ticket...</span>
                  ) : (
                    <>
                      <span>Submit Workspace Ticket</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>

        </div>
      </section>

      {/* Advisory FAQ Section */}
      <section className="py-16 bg-white scroll-mt-20" id="faq-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-emerald-600 font-mono text-xs uppercase tracking-widest font-extrabold">
              Knowledge Base
            </span>
            <h2 className="text-3xl font-extrabold text-neutral-900 tracking-tight font-sans">
              Frequently Asked Questions
            </h2>
            <p className="text-neutral-500 text-xs md:text-sm">
              Clear standard answers to general company registration, taxes, bookkeeping, and audit support rules in Calicut.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map(faq => {
              const isVisible = visibleFaqId === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="border border-neutral-200 rounded-2xl bg-[#fafafa] overflow-hidden transition"
                  id={`faq-panel-${faq.id}`}
                >
                  <button
                    type="button"
                    onClick={() => setVisibleFaqId(isVisible ? null : faq.id)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-neutral-50 font-sans cursor-pointer"
                  >
                    <span className="font-bold text-sm md:text-base text-neutral-900 tracking-tight">
                      {faq.question}
                    </span>
                    <span className="text-neutral-500 bg-white border border-neutral-200 rounded-lg p-1.5 shrink-0">
                      {isVisible ? <ChevronUpInline className="h-4 w-4" /> : <ChevronDownInline className="h-4 w-4" />}
                    </span>
                  </button>

                  {isVisible && (
                    <div className="p-5 border-t border-neutral-200 bg-white text-xs md:text-sm text-neutral-600 leading-relaxed animate-accordion-down">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Unified Styled Footer */}
      <footer className="bg-neutral-950 text-white pt-16 pb-6 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Column 1: Info */}
          <div className="col-span-1 md:col-span-5 space-y-4">
            <div className="flex items-center select-none">
              <UptrackLogo className="h-9 w-auto" dark={true} />
            </div>
            
            <p className="text-neutral-400 text-xs md:text-sm leading-relaxed max-w-sm">
              We deliver reliable, efficient, and results-driven financial and business management support. Your continuous compliance is our core service standard.
            </p>

            {/* Quick social channels */}
            <div className="flex gap-2 pt-2">
              <a 
                href="https://www.facebook.com/share/1AGb7L11U3/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 md:p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition inline-flex items-center justify-center"
                aria-label="Facebook"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a 
                href="https://www.instagram.com/uptrack._?igsh=a3dhb2JjN3VxZXdo" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 md:p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition inline-flex items-center justify-center"
                aria-label="Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a 
                href="https://wa.me/919562066397" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 md:p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition inline-flex items-center justify-center"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Legal Services */}
          <div className="col-span-1 md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider font-mono">Core Solutions</h4>
            <ul className="text-xs text-neutral-500 space-y-2">
              <li>Company Incorporation</li>
              <li>Limited Liability Partnerships (LLP)</li>
              <li>Goods & Services Tax (GST)</li>
              <li>Bookkeeping & Corporate Ledgering</li>
              <li>ROC Statutory Filings & Records</li>
              <li>Audit support & Risk Assurance</li>
            </ul>
          </div>

          {/* Column 3: Location context */}
          <div className="col-span-1 md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider font-mono">Our Advisory Location</h4>
            <div className="text-xs text-neutral-400 space-y-3">
              <div className="flex gap-2 items-start">
                <MapPin className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>near Hilite Mall, Pantheeramkavu, Kozhikode, Kerala 673019</span>
              </div>
              <div className="flex gap-2 items-center">
                <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                <a href="mailto:uptrack10@gmail.com" className="hover:underline">uptrack10@gmail.com</a>
              </div>
              <div className="flex gap-2 items-center">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <a href="tel:+919562066397" className="hover:underline">(+91) 9562066397</a>
              </div>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-neutral-900 text-center text-[11px] text-neutral-500 font-mono">
          <p>© {new Date().getFullYear()} Uptrack Business Solutions. Handcrafted with pixel-aligned modern minimalism. Approved for standard legal, regulatory and advisory mandates.</p>
        </div>
      </footer>

    </div>
  );
}

// Low level fail-safe micro inline icons to avoid extra dependencies or TS type errors
function ChevronUpInline(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
    </svg>
  );
}

function ChevronDownInline(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  );
}

function ChevronRightInline(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );
}
