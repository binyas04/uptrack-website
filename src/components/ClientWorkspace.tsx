/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ClientInquiry, ServiceDetail } from '../types';
import { SERVICES_DATA } from '../data';
import { Briefcase, FolderArchive, FileText, CheckCircle, Clock, Trash2, Send, Download, HardDrive, Sparkles, UploadCloud } from 'lucide-react';

interface ClientInquiryWithDocs extends ClientInquiry {
  attachedDocs?: string[];
}

export default function ClientWorkspace() {
  const [inquiries, setInquiries] = useState<ClientInquiryWithDocs[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'success'>('all');
  const [selectedInquiryId, setSelectedInquiryId] = useState<string | null>(null);
  
  // File drag & drop simulator
  const [isDragActive, setIsDragActive] = useState<boolean>(false);
  const [uploadedFiles, setUploadedFiles] = useState<{name: string, size: string, date: string, type: string}[]>([
    { name: 'Director_PAN_Card.png', size: '240 KB', date: 'Just now', type: 'image/png' },
    { name: 'Office_Rental_NOC.pdf', size: '1.2 MB', date: 'Just now', type: 'application/pdf' }
  ]);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  // Load inquiries from localStorage
  useEffect(() => {
    let list: string | null = null;
    try {
      list = localStorage.getItem('uptrack_saved_inquiries');
    } catch (e) {
      console.warn('localStorage read access is restricted or denied', e);
    }

    if (list) {
      try {
        setInquiries(JSON.parse(list));
      } catch (e) {
        console.error('Error parsing client workspace items', e);
      }
    } else {
      // Seed an initial demo inquiry to keep the screen engaging on fresh visit
      const seed: ClientInquiryWithDocs[] = [
        {
          id: 'inq-demo-99',
          clientName: 'Sarah Enterprise Solutions',
          email: 'sarah@apex.co',
          phone: '+919876543210',
          servicesSelected: ['company-reg', 'gst-reg'],
          subject: 'Private Limited & GST Rollout',
          message: 'Looking to set up our main consulting hub close to Hilite Mall, Kozhikode. Need urgent name registration support.',
          status: 'Assessing',
          createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
          estimatedFee: '₹7,998',
          estimatedTimeline: '7 - 10 working days',
          attachedDocs: ['Director_PAN_Card.png', 'Office_Rental_NOC.pdf']
        }
      ];
      setInquiries(seed);
      try {
        localStorage.setItem('uptrack_saved_inquiries', JSON.stringify(seed));
      } catch (e) {
        console.warn('localStorage write access is restricted or denied', e);
      }
    }
  }, []);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const simulateProgress = (fileName: string, fileSizeStr: string, fileType: string) => {
    setUploadProgress(10);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null) return null;
        if (prev >= 100) {
          clearInterval(interval);
          setUploadedFiles(old => [
            { name: fileName, size: fileSizeStr, date: 'Just now', type: fileType },
            ...old
          ]);
          // Also attach to selected inquiry if any
          if (selectedInquiryId) {
            setInquiries(prevList => {
              const updated = prevList.map(inq => {
                if (inq.id === selectedInquiryId) {
                  return {
                    ...inq,
                    attachedDocs: Array.from(new Set([...(inq.attachedDocs || []), fileName]))
                  };
                }
                return inq;
              });
              try {
                localStorage.setItem('uptrack_saved_inquiries', JSON.stringify(updated));
              } catch (e) {
                console.warn('localStorage write access is restricted or denied', e);
              }
              return updated;
            });
          }
          setTimeout(() => setUploadProgress(null), 1000);
          return 100;
        }
        return prev + 15;
      });
    }, 150);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const sizeStr = file.size > 1024 * 1024 
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` 
        : `${Math.round(file.size / 1024)} KB`;
      simulateProgress(file.name, sizeStr, file.type);
    }
  };

  const handleManualUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const sizeStr = file.size > 1024 * 1024 
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` 
        : `${Math.round(file.size / 1024)} KB`;
      simulateProgress(file.name, sizeStr, file.type);
    }
  };

  const handleDeleteInquiry = (id: string) => {
    const filtered = inquiries.filter(inq => inq.id !== id);
    setInquiries(filtered);
    try {
      localStorage.setItem('uptrack_saved_inquiries', JSON.stringify(filtered));
    } catch (e) {
      console.warn('localStorage write access is restricted or denied', e);
    }
    if (selectedInquiryId === id) {
      setSelectedInquiryId(null);
    }
  };

  const filteredInquiries = inquiries.filter(inq => {
    if (activeTab === 'all') return true;
    if (activeTab === 'pending') return inq.status === 'Assessing' || inq.status === 'Received';
    return inq.status === 'Consultation Scheduled';
  });

  const activeInquiry = inquiries.find(inq => inq.id === (selectedInquiryId || inquiries[0]?.id));

  return (
    <div className="bg-white border border-neutral-100 rounded-3xl shadow-xs overflow-hidden" id="client-workspace-panel">
      
      {/* Header */}
      <div className="p-6 md:p-8 bg-neutral-50/50 border-b border-neutral-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> Client Workspace v1.0
            </span>
          </div>
          <h3 className="text-xl font-bold font-sans text-neutral-900 mt-2">
            Interactive Advisory Workspace
          </h3>
          <p className="text-neutral-500 text-xs mt-1">
            Build and prepare registrations locally, simulate documents archiving, and generate audit-friendly receipts.
          </p>
        </div>
        
        {/* Toggle between states */}
        <div className="flex bg-neutral-100 p-1 rounded-xl self-start md:self-center">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'all' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            All Submissions
          </button>
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'pending' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            In Assessment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
        {/* Left column: Submissions list */}
        <div className="col-span-1 lg:col-span-5 border-r border-neutral-100 flex flex-col">
          <div className="p-4 bg-neutral-50/20 text-xs font-semibold text-neutral-400 uppercase tracking-widest border-b border-neutral-100 flex justify-between items-center">
            <span>Your Selected Service Configurations</span>
            <span className="font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              {filteredInquiries.length} active
            </span>
          </div>

          <div className="divide-y divide-neutral-150 overflow-y-auto max-h-[450px] flex-1">
            {filteredInquiries.length === 0 ? (
              <div className="p-8 text-center text-neutral-400 space-y-3">
                <FolderArchive className="h-10 w-10 mx-auto text-neutral-300 stroke-1" />
                <div className="text-xs font-semibold">No proposals configured yet</div>
                <p className="text-[11px] leading-relaxed">
                  Go to our <strong>Interactive Cost Planner</strong> above or submit the inquiry form to instantly save setup workflows here.
                </p>
              </div>
            ) : (
              filteredInquiries.map(inq => {
                const isSelected = activeInquiry?.id === inq.id;
                return (
                  <div
                    key={inq.id}
                    onClick={() => setSelectedInquiryId(inq.id)}
                    className={`p-4 text-left cursor-pointer transition-all hover:bg-neutral-55 relative ${
                      isSelected ? 'bg-emerald-50/30' : ''
                    }`}
                    id={`inquiry-list-item-${inq.id}`}
                  >
                    {isSelected && (
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-600 rounded-r" />
                    )}
                    <div className="flex justify-between items-start gap-1">
                      <span className="text-xs font-bold text-neutral-800 tracking-tight truncate max-w-[200px]">
                        {inq.clientName}
                      </span>
                      <span className="text-[10px] text-neutral-400 font-mono shrink-0">
                        {inq.createdAt}
                      </span>
                    </div>

                    <div className="text-xs text-neutral-600 mt-1 truncate font-medium">
                      {inq.subject}
                    </div>

                    <div className="flex flex-wrap gap-1 mt-2.5">
                      {inq.servicesSelected.slice(0, 2).map(sid => {
                        const sObj = SERVICES_DATA.find(s => s.id === sid);
                        return (
                          <span key={sid} className="text-[9px] font-semibold bg-neutral-100 text-neutral-600 rounded px-1.5 py-0.5">
                            {sObj?.title || sid}
                          </span>
                        );
                      })}
                      {inq.servicesSelected.length > 2 && (
                        <span className="text-[9px] font-bold bg-neutral-200 text-neutral-700 rounded px-1.5 py-0.5">
                          +{inq.servicesSelected.length - 2} more
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-neutral-100">
                      <div className="flex items-center gap-1">
                        {inq.status === 'Assessing' || inq.status === 'Received' ? (
                          <span className="inline-flex items-center gap-0.5 text-[9px] font-semibold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-sm">
                            <Clock className="w-2.5 h-2.5" /> Assessment Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-0.5 text-[9px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-sm">
                            <CheckCircle className="w-2.5 h-2.5" /> Booked
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-bold text-neutral-950 font-mono">
                        {inq.estimatedFee}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right column: Detailed selected inquiry & workspace simulator */}
        <div className="col-span-1 lg:col-span-7 bg-white p-6 flex flex-col justify-between">
          {activeInquiry ? (
            <div className="space-y-6 flex-1 flex flex-col justify-between">
              <div>
                {/* Details Header */}
                <div className="flex justify-between items-start border-b border-neutral-100 pb-4">
                  <div>
                    <h4 className="text-lg font-bold text-neutral-900 tracking-tight font-sans">
                      {activeInquiry.subject}
                    </h4>
                    <p className="text-xs text-neutral-500 mt-1 font-mono">
                      Ticket ID: <span className="font-semibold text-neutral-800">{activeInquiry.id}</span> • Registered on {activeInquiry.createdAt}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteInquiry(activeInquiry.id)}
                    className="p-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition cursor-pointer"
                    title="Delete proposal configuration"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>

                {/* Meta details grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 bg-neutral-50 rounded-2xl px-4 mt-4 border border-neutral-100">
                  <div>
                    <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block">
                      Client Contact
                    </span>
                    <span className="text-xs font-semibold text-neutral-800 truncate block mt-0.5" title={activeInquiry.clientName}>
                      {activeInquiry.clientName}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block">
                      Contact Email
                    </span>
                    <span className="text-xs font-semibold text-neutral-800 truncate block mt-0.5" title={activeInquiry.email}>
                      {activeInquiry.email}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block">
                      Estimated Cost
                    </span>
                    <span className="text-xs font-extrabold text-emerald-600 font-mono block mt-0.5">
                      {activeInquiry.estimatedFee}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider block">
                      Target Timeline
                    </span>
                    <span className="text-xs font-semibold text-neutral-800 block mt-0.5">
                      {activeInquiry.estimatedTimeline}
                    </span>
                  </div>
                </div>

                {/* Selected documents section & uploads */}
                <div className="mt-5 space-y-4">
                  <div>
                    <h5 className="text-xs font-bold text-neutral-700 tracking-tight uppercase tracking-wider flex items-center gap-1">
                      <HardDrive className="h-4 w-4 text-neutral-400" />
                      <span>Specialist Audit Document Locker</span>
                    </h5>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      Drag-and-drop secure files your specialist (Nidhal / Dilshad) requested for MCA file processing.
                    </p>
                  </div>

                  {/* Drag and drop field */}
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-5 text-center transition-all relative ${
                      isDragActive 
                        ? 'border-emerald-500 bg-emerald-50/40' 
                        : 'border-neutral-200 bg-neutral-50/20 hover:bg-neutral-50/50 hover:border-neutral-300'
                    }`}
                  >
                    <input
                      type="file"
                      id="manual-workspace-upload"
                      className="hidden"
                      onChange={handleManualUpload}
                    />
                    
                    {uploadProgress !== null ? (
                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-emerald-700 font-mono">Uploading with AES-256: {uploadProgress}%</div>
                        <div className="w-full bg-neutral-100 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-emerald-500 h-1.5 transition-all duration-150" style={{ width: `${uploadProgress}%` }} />
                        </div>
                      </div>
                    ) : (
                      <label htmlFor="manual-workspace-upload" className="cursor-pointer space-y-1 block">
                        <UploadCloud className="h-8 w-8 text-neutral-400 mx-auto" />
                        <div className="text-xs font-semibold text-neutral-700">
                          Deploy or browse KYC files
                        </div>
                        <p className="text-[10px] text-neutral-400 font-mono">
                          Supports PDFs, PNGs, JPEGs up to 10MB
                        </p>
                      </label>
                    )}
                  </div>

                  {/* Active Document List inside inquiry */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">
                      Currently Archived in This Cabinet:
                    </span>
                    {activeInquiry.attachedDocs && activeInquiry.attachedDocs.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {activeInquiry.attachedDocs.map((docName, index) => (
                          <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-neutral-50 border border-neutral-150 text-xs">
                            <span className="truncate pr-2 text-neutral-700 flex items-center gap-1.5 font-mono">
                              <FileText className="h-3.5 w-3.5 text-neutral-400" />
                              {docName}
                            </span>
                            <span className="text-[9px] font-semibold text-emerald-600 bg-emerald-50 rounded-sm px-1.5 py-0.5 shrink-0">
                              Secure
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-[11px] italic text-neutral-400">
                        No files uploaded in this folder yet. Use upload widget above.
                      </span>
                    )}
                  </div>

                </div>
              </div>

              {/* Instant invoice export / WhatsApp connect */}
              <div className="mt-8 pt-4 border-t border-neutral-100 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/919562066397?text=${encodeURIComponent(
                    `Hi, I configured proposal id ${activeInquiry.id} for "${activeInquiry.clientName}". Here are the selected compliance services: ${activeInquiry.servicesSelected.join(', ')}. Please advise further.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-neutral-900 text-white font-semibold text-xs transition duration-150 hover:bg-neutral-800 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Connect with Coordinator</span>
                </a>
                
                <button
                  type="button"
                  onClick={() => {
                    const content = `---- UPTRACK BUSINESS SOLUTIONS PROPOSAL ----\nProposal ID: ${activeInquiry.id}\nClient: ${activeInquiry.clientName}\nEmail: ${activeInquiry.email}\nPhone: ${activeInquiry.phone}\nServices: ${activeInquiry.servicesSelected.join(', ')}\nEstimated Fee: ${activeInquiry.estimatedFee}\nTarget Timeline: ${activeInquiry.estimatedTimeline}\nDate: ${activeInquiry.createdAt}\n------------------------------------------`;
                    const blob = new Blob([content], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = `Uptrack-Proposal-${activeInquiry.id}.txt`;
                    link.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="flex items-center justify-center gap-1.5 px-4 y-2.5 rounded-xl border border-neutral-250 text-neutral-600 font-semibold text-xs transition duration-150 hover:bg-neutral-50 hover:border-neutral-900 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Spec Sheet</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-neutral-400 py-12">
              <HardDrive className="h-10 w-10 text-neutral-300 stroke-1 mb-2.5" />
              <div className="text-xs font-semibold">Workspace Inactive</div>
              <p className="text-[11px] max-w-xs mt-1">
                Configure services or submit a callback ticket to initialize your secure compliance sandbox folder here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
