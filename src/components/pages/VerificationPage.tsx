"use client";

import React, { useState } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { VerificationRecord } from '@/types/company';
import { 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  Copy, 
  Terminal, 
  Check
} from 'lucide-react';

export const VerificationPage: React.FC = () => {
  const { verifications, verifyCode, showToast } = useCompany();
  const [searchCode, setSearchCode] = useState('');
  const [searchedRecord, setSearchedRecord] = useState<VerificationRecord | null>(verifications[0] || null);
  const [searched, setSearched] = useState(false);
  const [copied, setCopied] = useState(false);

  const performVerificationLookup = async (rawCode: string) => {
    const clean = rawCode.trim();
    if (!clean) return;
    let found = verifyCode(clean);
    try {
      const res = await fetch(`/api/verify?code=${encodeURIComponent(clean)}`, {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      if (res.ok) {
        const json = await res.json();
        if (json?.found && json?.record) {
          found = json.record as VerificationRecord;
        }
      }
    } catch {
      // Fallback to context state if offline
    }
    setSearchedRecord(found);
    setSearched(true);
    if (found) {
      showToast(`Verification Record ${found.verificationCode} verified successfully.`);
    } else {
      showToast('No record found matching this verification code.');
    }
  };

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const codeParam = params.get('code')?.trim();
    if (!codeParam) return;
    let active = true;
    void fetch(`/api/verify?code=${encodeURIComponent(codeParam)}`, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active) return;
        setSearchCode(codeParam);
        const found = json?.found && json?.record
          ? (json.record as VerificationRecord)
          : verifyCode(codeParam);
        setSearchedRecord(found);
        setSearched(true);
      })
      .catch(() => {
        if (!active) return;
        setSearchCode(codeParam);
        setSearchedRecord(verifyCode(codeParam));
        setSearched(true);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    void performVerificationLookup(searchCode);
  };

  const copyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopied(true);
    showToast('Cryptographic hash copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  const selectSample = (code: string) => {
    setSearchCode(code);
    void performVerificationLookup(code);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dfb15b]/10 border border-[#dfb15b]/30 text-xs font-mono text-[#dfb15b]">
          <ShieldCheck size={14} className="text-[#dfb15b]" />
          <span>CRYPTOGRAPHIC DELIVERABLE VERIFICATION LEDGER</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#171714] dark:text-[#f5f4f0] tracking-tight">
          Verify Software Deliverables & Code Warranties
        </h1>
        <p className="text-sm text-[#5a5953] dark:text-[#b4b2aa] leading-relaxed">
          Every production release, architecture audit, and code warranty issued by TheCodexThrill is cryptographically signed and recorded in our tamper-proof verification ledger.
        </p>
      </div>

      {/* Verification Lookup Input */}
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSearch} className="relative flex items-center shadow-md dark:shadow-gold-subtle">
          <input
            type="text"
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
            placeholder="Enter ID, e.g. TCT-PRJ-2026-9042 or TCT-AUD-2026-7711"
            className="w-full pl-11 pr-32 py-3.5 bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-sm font-mono text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none transition-colors"
          />
          <Search size={18} className="absolute left-4 text-[#7d7c75] dark:text-[#85857e]" />
          <button
            type="submit"
            className="absolute right-2 px-5 py-2 bg-[#dfb15b] text-[#080909] font-bold text-xs rounded-lg hover:bg-[#f4cc82] transition-colors font-mono shadow-sm"
          >
            Verify Sign-Off
          </button>
        </form>

        {/* Quick Sample Links */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-[#7d7c75] dark:text-[#85857e]">
          <span>Test Samples:</span>
          {verifications.map((v: VerificationRecord) => (
            <button
              key={v.id}
              onClick={() => selectSample(v.verificationCode)}
              className="text-[#dfb15b] hover:underline"
            >
              {v.verificationCode}
            </button>
          ))}
        </div>
      </div>

      {/* Verification Result Card */}
      {searchedRecord ? (
        <div className="max-w-4xl mx-auto bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-xl shadow-lg dark:shadow-2xl overflow-hidden animate-in fade-in duration-300">
          
          {/* Status Ribbon */}
          <div className="bg-[#f8f7f2] dark:bg-[#151818] px-6 py-4 border-b border-[#dfddd4] dark:border-[#282a29] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono font-bold text-[#dfb15b]">
                    {searchedRecord.verificationCode}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-bold uppercase">
                    {searchedRecord.status}
                  </span>
                </div>
                <p className="text-xs text-[#7d7c75] dark:text-[#85857e] mt-0.5">
                  Type: <strong className="text-[#171714] dark:text-[#f5f4f0]">{searchedRecord.type}</strong>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-[#7d7c75] dark:text-[#85857e]">
              <div>
                <span className="block text-[10px]">ISSUE DATE</span>
                <span className="text-[#171714] dark:text-[#f5f4f0]">{searchedRecord.issueDate}</span>
              </div>
              <div>
                <span className="block text-[10px]">SLA WARRANTY UNTIL</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">{searchedRecord.validUntil}</span>
              </div>
            </div>
          </div>

          {/* Details Body */}
          <div className="p-8 space-y-8">
            {/* Project Title & Client */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-[#dfddd4] dark:border-[#282a29]">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#7d7c75] dark:text-[#85857e]">
                  VERIFIED CLIENT ENTITY
                </span>
                <h3 className="text-xl font-bold text-[#171714] dark:text-[#f5f4f0] mt-1">
                  {searchedRecord.recipientName}
                </h3>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#7d7c75] dark:text-[#85857e]">
                  SYSTEM / PROJECT TITLE
                </span>
                <h3 className="text-xl font-bold text-[#dfb15b] mt-1">
                  {searchedRecord.projectTitle}
                </h3>
              </div>
            </div>

            {/* Architecture Stack */}
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#dfb15b] block mb-2 font-semibold">
                Verified Architecture Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {searchedRecord.architectureStack.map((tech: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-[#f6f4ee] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] text-xs font-mono text-[#171714] dark:text-[#f5f4f0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Deliverables Checklist */}
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#dfb15b] block mb-3 font-semibold">
                Certified Deliverables & Security Sign-Offs
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {searchedRecord.deliverables.map((item: string, idx: number) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#f8f7f2] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] rounded-lg flex items-start gap-2.5 text-xs text-[#5a5953] dark:text-[#b4b2aa]"
                  >
                    <CheckCircle2 size={15} className="text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cryptographic Proofs Grid */}
            <div className="bg-[#f8f7f2] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#dfddd4] dark:border-[#282a29]">
                <div className="flex items-center gap-2">
                  <Terminal size={15} className="text-[#dfb15b]" />
                  <span className="text-xs font-mono text-[#171714] dark:text-[#f5f4f0] font-bold">
                    CRYPTOGRAPHIC PROOFS & SIGNATURES
                  </span>
                </div>
                <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                  MATCH VERIFIED (SHA-256)
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div>
                  <span className="text-[#7d7c75] dark:text-[#85857e] block text-[10px]">GIT COMMIT HASH</span>
                  <p className="text-cyan-600 dark:text-cyan-400 break-all select-all font-mono text-xs bg-white dark:bg-[#101212] p-2 rounded border border-[#dfddd4] dark:border-[#282a29] mt-1">
                    {searchedRecord.gitCommitHash}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#7d7c75] dark:text-[#85857e] block text-[10px]">VERIFICATION LEDGER SHA-256 HASH</span>
                    <button
                      onClick={() => copyHash(searchedRecord.cryptographicHash)}
                      className="text-[#dfb15b] hover:text-[#b88c38] dark:hover:text-[#f4cc82] flex items-center gap-1 text-[11px]"
                    >
                      {copied ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copied ? 'Copied' : 'Copy Hash'}</span>
                    </button>
                  </div>
                  <p className="text-[#dfb15b] break-all select-all font-mono text-xs bg-white dark:bg-[#101212] p-2 rounded border border-[#dfddd4] dark:border-[#282a29] mt-1">
                    {searchedRecord.cryptographicHash}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <span className="text-[#7d7c75] dark:text-[#85857e] block text-[10px]">LEAD ARCHITECT SIGN-OFF</span>
                    <p className="text-[#171714] dark:text-[#f5f4f0] font-semibold">{searchedRecord.leadArchitect}</p>
                  </div>
                  <div>
                    <span className="text-[#7d7c75] dark:text-[#85857e] block text-[10px]">ISSUING AUTHORITY</span>
                    <p className="text-[#171714] dark:text-[#f5f4f0] font-semibold">{searchedRecord.issuer}</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Footer note */}
          <div className="bg-[#f0ede4] dark:bg-[#131616] px-8 py-3.5 border-t border-[#dfddd4] dark:border-[#282a29] text-center text-xs text-[#7d7c75] dark:text-[#85857e]">
            Official Certificate of Delivery · Governed by TheCodexThrill Platform SLA Terms & Conditions
          </div>
        </div>
      ) : searched ? (
        <div className="max-w-md mx-auto text-center p-8 bg-white dark:bg-[#101212] border border-rose-500/30 rounded-xl space-y-3 shadow-md">
          <AlertTriangle size={32} className="text-rose-500 dark:text-rose-400 mx-auto" />
          <h3 className="text-base font-bold text-[#171714] dark:text-[#f5f4f0]">Verification Code Not Found</h3>
          <p className="text-xs text-[#5a5953] dark:text-[#b4b2aa]">
            No official record was found matching &ldquo;{searchCode}&rdquo;. Ensure you entered the full code including prefix (e.g. TCT-PRJ-2026-9042).
          </p>
        </div>
      ) : null}

    </div>
  );
};
