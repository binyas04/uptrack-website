/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SERVICES_DATA } from '../data';
import { Calculator, FileSpreadsheet, ShieldAlert, CheckCircle2, ChevronRight, MessageSquareCode } from 'lucide-react';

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

export default function CostEstimator() {
  const [turnover, setTurnover] = useState<number>(1500000); // 15L default
  const [selectedRegistrations, setSelectedRegistrations] = useState<string[]>(['company-reg', 'gst-reg']);
  const [needMonthlyBookkeeping, setNeedMonthlyBookkeeping] = useState<boolean>(true);
  const [transactionVolume, setTransactionVolume] = useState<number>(100); // monthly bank entries
  
  // Custom calculator values
  const getTurnoverTierText = (val: number) => {
    if (val < 2000000) return 'Micro Business (Under ₹20 Lakhs)';
    if (val < 5000000) return 'Small Business (₹20 Lakhs - ₹50 Lakhs)';
    if (val < 15000000) return 'Medium Enterprise (₹50 Lakhs - ₹1.5 Crores)';
    return 'Large Scaled Enterprise (Above ₹1.5 Crores)';
  };

  const getBaseBookkeepingFee = (volume: number, turnoverAmt: number) => {
    let fee = 2000;
    if (volume > 200) fee += 2000;
    else if (volume > 100) fee += 1000;
    
    if (turnoverAmt > 10000000) fee += 2500;
    else if (turnoverAmt > 5000000) fee += 1200;
    return fee;
  };

  const getEstTotals = () => {
    // Registrations
    let regTotal = 0;
    selectedRegistrations.forEach(id => {
      const match = SERVICES_DATA.find(s => s.id === id);
      if (match) {
        const num = parseInt(match.avgFee.replace(/[^0-9]/g, ''), 10) || 0;
        regTotal += num;
      }
    });

    // Bookkeeping
    const bFee = needMonthlyBookkeeping ? getBaseBookkeepingFee(transactionVolume, turnover) : 0;
    
    // Total upfront registration (one-time)
    const upfront = regTotal;
    // Monthly support (recurring)
    const recurring = bFee;
    
    return { upfront, recurring };
  };

  const { upfront, recurring } = getEstTotals();

  const handleToggleReg = (id: string) => {
    if (selectedRegistrations.includes(id)) {
      setSelectedRegistrations(selectedRegistrations.filter(item => item !== id));
    } else {
      setSelectedRegistrations([...selectedRegistrations, id]);
    }
  };

  // Pre-configured packages
  const applyPresetPackage = (type: 'new-pvt' | 'freelancer' | 'full-compliance') => {
    if (type === 'new-pvt') {
      setSelectedRegistrations(['company-reg', 'gst-reg', 'trademark-reg']);
      setNeedMonthlyBookkeeping(true);
      setTransactionVolume(80);
      setTurnover(2500000);
    } else if (type === 'freelancer') {
      setSelectedRegistrations(['gst-reg', 'startup-india']);
      setNeedMonthlyBookkeeping(false);
      setTurnover(1200000);
    } else if (type === 'full-compliance') {
      setSelectedRegistrations(['company-reg', 'gst-reg', 'trademark-reg', 'roc-filings', 'startup-india']);
      setNeedMonthlyBookkeeping(true);
      setTransactionVolume(250);
      setTurnover(12000000);
    }
  };

  const generateWhatsAppMessage = () => {
    const regNames = selectedRegistrations
      .map(id => SERVICES_DATA.find(s => s.id === id)?.title)
      .filter(Boolean)
      .join(', ');
    
    const text = `Hi Uptrack, I used your web interactive estimator and configured a custom package:\n\n*Package Details:*\n- Selected Registrations: ${regNames || 'None'}\n- Monthly Bookkeeping: ${needMonthlyBookkeeping ? `Yes (${transactionVolume} transactions/month)` : 'No'}\n- Projected Turnover: ₹${(turnover / 100000).toFixed(1)} Lakhs\n- Est. Upfront Setup Fee: ₹${upfront.toLocaleString('en-IN')}\n- Est. Monthly Fee: ₹${recurring.toLocaleString('en-IN')}/month\n\nI would like to schedule a quick call to proceed!`;
    
    return `https://wa.me/919562066397?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-white border border-neutral-100 rounded-3xl shadow-sm overflow-hidden" id="cost-estimator-container">
      {/* Container Header */}
      <div className="bg-neutral-900 text-white p-6 md:p-8 flex items-center justify-between">
        <div>
          <span className="text-emerald-400 font-mono text-xs uppercase tracking-widest font-semibold px-2.5 py-1 bg-white/10 rounded-full">
            Interactive Cost Planner
          </span>
          <h3 className="text-2xl font-bold mt-2.5 tracking-tight font-sans">
            Build Your Compliance Package
          </h3>
          <p className="text-neutral-400 text-xs md:text-sm mt-1">
            Configure registrations & regular advisory with real-time transparent estimates.
          </p>
        </div>
        <div className="hidden sm:flex bg-emerald-500/10 p-3.5 rounded-2xl border border-emerald-500/20 text-emerald-400">
          <Calculator className="h-6 w-6" id="calc-hdr-icon" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-neutral-100">
        
        {/* Left Side: Parameters Form */}
        <div className="col-span-1 lg:col-span-7 p-6 md:p-8 space-y-6">
          
          {/* Quick presets */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400 block mb-2.5">
              Select Quick Business Template
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => applyPresetPackage('new-pvt')}
                className="text-center py-2 px-1 text-[11px] sm:text-xs font-semibold rounded-xl border border-neutral-200 hover:border-neutral-900 hover:bg-neutral-50 transition cursor-pointer"
                id="preset-pvt"
              >
                Pvt Ltd Launch
              </button>
              <button
                type="button"
                onClick={() => applyPresetPackage('freelancer')}
                className="text-center py-2 px-1 text-[11px] sm:text-xs font-semibold rounded-xl border border-neutral-200 hover:border-neutral-900 hover:bg-neutral-50 transition cursor-pointer"
                id="preset-free"
              >
                Sole Proprietor
              </button>
              <button
                type="button"
                onClick={() => applyPresetPackage('full-compliance')}
                className="text-center py-2 px-1 text-[11px] sm:text-xs font-semibold rounded-xl border border-neutral-200 hover:border-neutral-900 hover:bg-neutral-50 transition cursor-pointer"
                id="preset-full"
              >
                Full Scale Audit
              </button>
            </div>
          </div>

          <hr className="border-neutral-100" />

          {/* Registrations List */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 block mb-3">
              1. Choose One-time Registrations
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SERVICES_DATA.filter(s => s.category === 'registrations').map(service => {
                const isActive = selectedRegistrations.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleToggleReg(service.id)}
                    className={`flex items-start text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-neutral-900 border-neutral-900 text-white shadow-sm' 
                        : 'bg-neutral-50/50 border-neutral-200 hover:bg-white hover:border-neutral-400 text-neutral-800'
                    }`}
                    id={`calc-reg-btn-${service.id}`}
                  >
                    <div className="flex-1">
                      <div className="font-bold text-sm tracking-tight">{service.title}</div>
                      <div className={`text-[11px] mt-0.5 ${isActive ? 'text-neutral-400' : 'text-neutral-500'}`}>
                        {service.avgFee}
                      </div>
                    </div>
                    <div className={`mt-0.5 h-4.5 w-4.5 rounded-full flex items-center justify-center border ${
                      isActive ? 'bg-emerald-500 border-emerald-500 text-neutral-900' : 'border-neutral-300'
                    }`}>
                      {isActive && <CheckCircle2 className="h-3.5 w-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-neutral-100" />

          {/* Bookkeeping Options */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 block">
                  2. Monthly Accounting & Bookkeeping Support
                </span>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Do you require active monthly invoice sorting, payroll, tax fillings and MIS reports?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNeedMonthlyBookkeeping(!needMonthlyBookkeeping)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  needMonthlyBookkeeping ? 'bg-emerald-500' : 'bg-neutral-200'
                }`}
                id="toggle-bookkeeping"
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    needMonthlyBookkeeping ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {needMonthlyBookkeeping && (
              <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-100 space-y-4">
                {/* Inputs */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-neutral-700 mb-1">
                    <span>Est. Monthly Bank Transactions:</span>
                    <span className="text-emerald-600 font-mono text-sm">{transactionVolume} entries</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="10"
                    value={transactionVolume}
                    onChange={(e) => setTransactionVolume(Number(e.target.value))}
                    className="w-full h-1.5 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    id="slider-transactions"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-400 font-mono mt-1">
                    <span>10 (Startup level)</span>
                    <span>500 (High Volume)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-neutral-700 mb-1">
                    <span>Projected Annual Turnover:</span>
                    <span className="text-emerald-600 font-mono text-sm">₹{(turnover / 100000).toFixed(0)} Lakhs</span>
                  </div>
                  <input
                    type="range"
                    min="500000"
                    max="50000000"
                    step="500000"
                    value={turnover}
                    onChange={(e) => setTurnover(Number(e.target.value))}
                    className="w-full h-1.5 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    id="slider-turnover"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-400 font-mono mt-1">
                    <span>₹5L</span>
                    <span>₹5Cr</span>
                  </div>
                </div>

                <div className="text-[11px] text-neutral-500 flex items-start gap-1 pb-1">
                  <ShieldAlert className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                  <span>
                    Classification tier computed: <strong className="text-neutral-800">{getTurnoverTierText(turnover)}</strong>. Actual pricing might fluctuate during complex ROC reporting.
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Estimates Summary Panel */}
        <div className="col-span-1 lg:col-span-5 p-6 md:p-8 bg-neutral-50 flex flex-col justify-between">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 block">
              3. Summary Estimates
            </span>

            <div className="space-y-4">
              <div className="bg-white p-4.5 rounded-2xl border border-neutral-150 shadow-xs flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                    One-Time Upfront Support
                  </div>
                  <div className="text-xs text-neutral-500 mt-0.5">
                    For selected registrations
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-extrabold text-neutral-900 font-mono">
                    ₹{upfront.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">
                    Includes MCA filings file prep
                  </div>
                </div>
              </div>

              <div className="bg-white p-4.5 rounded-2xl border border-neutral-150 shadow-xs flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                    Monthly Recurring Bookkeeping
                  </div>
                  <div className="text-xs text-neutral-500 mt-0.5">
                    Continuous ledger management
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-extrabold text-neutral-900 font-mono">
                    ₹{recurring.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-neutral-500 mt-0.5 font-semibold">
                    per month
                  </div>
                </div>
              </div>
            </div>

            {/* Checklist of what to prepare based on selections */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold text-neutral-700 tracking-tight flex items-center gap-1">
                <FileSpreadsheet className="h-4 w-4 text-emerald-500" />
                <span>Immediate Documents to Prepare:</span>
              </div>
              <ul className="text-xs text-neutral-600 space-y-1.5 pl-5 list-disc min-h-[90px]">
                {selectedRegistrations.length === 0 ? (
                  <span className="italic text-neutral-400 block mt-1">
                    Select a registration above to see list of required business documents.
                  </span>
                ) : (
                  // Get aggregated unique checklist items
                  Array.from(new Set(
                    selectedRegistrations.flatMap(id => SERVICES_DATA.find(s => s.id === id)?.checklist || [])
                  )).slice(0, 4).map((doc, idx) => (
                    <li key={idx} className="leading-relaxed">{doc}</li>
                  ))
                )}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-neutral-200">
            <a
              href={generateWhatsAppMessage()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              id="whatsapp-estimate-dispatch"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              <span>Confirm & Request via WhatsApp</span>
              <ChevronRight className="h-4 w-4" />
            </a>
            <p className="text-center text-[10px] text-neutral-400 mt-3 font-mono">
              Prices estimated as of June 2026. Official government registrar fees are subject to direct state tariffs.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
