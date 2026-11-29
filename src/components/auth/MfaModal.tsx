"use client";

import React, { useState } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { ShieldCheck, Lock, AlertCircle, X, KeyRound, QrCode } from 'lucide-react';

export const MfaModal: React.FC = () => {
  const { mfaModalOpen, setMfaModalOpen, verifyMfa, currentUser } = useCompany();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  if (!mfaModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = verifyMfa(code);
    if (!success) {
      setError('Invalid 6-digit TOTP code. For demo simulation, enter any 6 digits (e.g. 123456).');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#101212] border border-[#282a29] rounded-xl shadow-2xl p-6">
        <button
          onClick={() => setMfaModalOpen(false)}
          className="absolute top-4 right-4 text-[#85857e] hover:text-[#f5f4f0]"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b]">
            <Lock size={20} />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#f5f4f0]">MFA Challenge Required</h3>
            <p className="text-xs text-[#b4b2aa]">Two-Factor Authentication (AAL2 Elevation)</p>
          </div>
        </div>

        <div className="bg-[#151818] border border-[#282a29] rounded-lg p-3.5 mb-5 text-xs text-[#b4b2aa] space-y-1.5">
          <div className="flex items-center gap-1.5 text-[#dfb15b] font-medium font-mono text-[11px]">
            <ShieldCheck size={14} />
            <span>MANDATORY PRIVILEGED ROLE POLICY</span>
          </div>
          <p>
            The role <strong className="text-[#f5f4f0]">{currentUser?.role}</strong> requires active Multi-Factor Authentication. Please enter the 6-digit code from your authenticator app.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase text-[#85857e] mb-1.5">
              6-Digit Authenticator Code
            </label>
            <div className="relative">
              <input
                type="text"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                autoFocus
                className="w-full tracking-widest text-center text-2xl font-mono py-2.5 bg-[#080909] border border-[#282a29] rounded-lg text-[#dfb15b] focus:border-[#dfb15b] focus:outline-none"
              />
              <KeyRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#85857e]" />
            </div>
            {error && (
              <div className="flex items-center gap-1 text-xs text-rose-400 mt-2">
                <AlertCircle size={13} />
                <span>{error}</span>
              </div>
            )}
          </div>

          <div className="pt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMfaModalOpen(false)}
              className="flex-1 py-2.5 rounded-lg border border-[#282a29] text-xs font-medium text-[#b4b2aa] hover:bg-[#151818]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={code.length < 6}
              className="flex-1 py-2.5 rounded-lg bg-[#dfb15b] text-[#080909] text-xs font-bold hover:bg-[#f4cc82] disabled:opacity-50 transition-all font-mono"
            >
              Verify & Elevate
            </button>
          </div>
        </form>

        <p className="mt-4 text-[11px] text-center text-[#85857e]">
          Demo tip: Enter <code className="text-[#dfb15b]">123456</code> to verify MFA.
        </p>
      </div>
    </div>
  );
};
