"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { supabase } from '@/services/supabaseStorageService';
import { 
  ShieldCheck, 
  Lock, 
  AlertCircle, 
  X, 
  KeyRound, 
  QrCode, 
  Copy, 
  Check, 
  RefreshCw, 
  Loader2,
  ExternalLink
} from 'lucide-react';

type MfaStage = 'loading' | 'no-session' | 'enroll' | 'challenge' | 'success';

export const MfaModal: React.FC = () => {
  const { 
    mfaModalOpen, 
    setMfaModalOpen, 
    currentUser, 
    elevateCurrentUserMfa, 
    setCurrentTab,
    showToast 
  } = useCompany();

  const [stage, setStage] = useState<MfaStage>('loading');
  const [factorId, setFactorId] = useState<string>('');
  const [qrCode, setQrCode] = useState<string>('');
  const [secret, setSecret] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [showManualKey, setShowManualKey] = useState<boolean>(false);

  // Initialize MFA state whenever the modal opens
  const initializeMfa = useCallback(async () => {
    setStage('loading');
    setError('');
    setCode('');
    setFactorId('');
    setQrCode('');
    setSecret('');

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        setStage('no-session');
        return;
      }

      // Check existing TOTP factors on this Supabase account
      const { data: factors, error: listError } = await supabase.auth.mfa.listFactors();
      if (listError) throw listError;

      const verified = (factors?.totp || []).filter(f => f.status === 'verified');
      if (verified.length > 0) {
        // Factor already enrolled! Issue a challenge
        setFactorId(verified[0].id);
        setStage('challenge');
      } else {
        // No verified factor yet -> Clean up unverified attempts & enroll a new TOTP factor
        const unverified = (factors?.all || []).filter(
          f => f.factor_type === 'totp' && f.status === 'unverified'
        );
        for (const unv of unverified) {
          await supabase.auth.mfa.unenroll({ factorId: unv.id }).catch(() => {});
        }

        const { data: enrollData, error: enrollError } = await supabase.auth.mfa.enroll({
          factorType: 'totp',
          friendlyName: 'TheCodexThrill Authenticator',
          issuer: 'TheCodexThrill'
        });

        if (enrollError) throw enrollError;

        setFactorId(enrollData.id);
        setQrCode(enrollData.totp.qr_code);
        setSecret(enrollData.totp.secret);
        setStage('enroll');
      }
    } catch (err: any) {
      console.error('[MFA] Initialization failed:', err);
      setError(err?.message || 'Failed to initialize authenticator challenge.');
      setStage('challenge');
    }
  }, []);

  useEffect(() => {
    if (mfaModalOpen) {
      initializeMfa();
    }
  }, [mfaModalOpen, initializeMfa]);

  if (!mfaModalOpen) return null;

  // Handle re-enrollment request (if user lost phone or deleted authenticator entry)
  const handleResetFactor = async () => {
    if (!confirm('This will unlink your previous authenticator and generate a new QR code to scan. Continue?')) {
      return;
    }
    setStage('loading');
    setError('');
    try {
      if (factorId) {
        await supabase.auth.mfa.unenroll({ factorId }).catch(() => {});
      }
      const { data: enrollData, error: enrollError } = await supabase.auth.mfa.enroll({
        factorType: 'totp',
        friendlyName: 'TheCodexThrill Authenticator',
        issuer: 'TheCodexThrill'
      });
      if (enrollError) throw enrollError;

      setFactorId(enrollData.id);
      setQrCode(enrollData.totp.qr_code);
      setSecret(enrollData.totp.secret);
      setCode('');
      setStage('enroll');
    } catch (err: any) {
      setError(err?.message || 'Failed to generate new enrollment key.');
      setStage('challenge');
    }
  };

  const handleCopySecret = async () => {
    if (!secret) return;
    try {
      await navigator.clipboard.writeText(secret);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  // Submit code for verification
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = code.trim();
    if (cleanCode.length !== 6 || !/^\d{6}$/.test(cleanCode)) {
      setError('Please enter a complete 6-digit numeric verification code.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      if (!factorId) {
        throw new Error('No authenticator factor identifier located. Please restart enrollment.');
      }

      // Step 1: Issue challenge
      const { data: challengeData, error: challengeError } = await supabase.auth.mfa.challenge({ factorId });
      if (challengeError) throw challengeError;

      // Step 2: Verify code cryptographically against Supabase TOTP
      const { error: verifyError } = await supabase.auth.mfa.verify({
        factorId,
        challengeId: challengeData.id,
        code: cleanCode
      });

      if (verifyError) {
        throw verifyError;
      }

      // Confirm Supabase session reached AAL2 before elevating client state
      const { data: assurance, error: assuranceError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (assuranceError || assurance?.currentLevel !== 'aal2') {
        throw new Error('Two-factor assurance level (AAL2) could not be confirmed.');
      }

      // Success! Session is now elevated to AAL2
      setStage('success');
      showToast('Google Authenticator verified! Privileged AAL2 session active.');
      await elevateCurrentUserMfa?.();

      setTimeout(() => {
        setMfaModalOpen(false);
      }, 500);
    } catch (err: any) {
      console.error('[MFA] Verification error:', err);
      const msg = err?.message?.toLowerCase() || '';
      if (msg.includes('invalid') || msg.includes('code') || msg.includes('mismatch')) {
        setError('Invalid Google Authenticator code. Please check that your device clock is set to Automatic and enter the current 6 digits.');
      } else {
        setError(err?.message || 'Verification failed. Please ensure the code matches your authenticator app.');
      }
      setCode('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#101212] border border-[#282a29] rounded-2xl shadow-2xl p-6 text-[#f5f4f0]">
        {/* Close Button */}
        <button
          onClick={() => setMfaModalOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-[#85857e] hover:text-[#f5f4f0] hover:bg-[#1a1c1b] transition-colors"
          title="Close dialog"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b]">
            <Lock size={22} />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#f5f4f0]">
              {stage === 'enroll' ? 'Enroll Google Authenticator' : 'Authenticator MFA Challenge'}
            </h3>
            <p className="text-xs text-[#b4b2aa]">
              Two-Factor Authentication (AAL2 Privilege Elevation)
            </p>
          </div>
        </div>

        {/* Policy notice banner */}
        <div className="bg-[#151818] border border-[#282a29] rounded-xl p-3 mb-5 text-xs text-[#b4b2aa] space-y-1">
          <div className="flex items-center gap-1.5 text-[#dfb15b] font-medium font-mono text-[11px]">
            <ShieldCheck size={14} />
            <span>MANDATORY PRIVILEGED ROLE POLICY</span>
          </div>
          <p>
            Role <strong className="text-[#f5f4f0]">{currentUser?.role || 'Super Admin'}</strong> requires active TOTP MFA verification. Codes must be generated by Google Authenticator, 1Password, or Microsoft Authenticator.
          </p>
        </div>

        {/* LOADING STAGE */}
        {stage === 'loading' && (
          <div className="py-12 flex flex-col items-center justify-center space-y-3 text-[#b4b2aa]">
            <Loader2 size={32} className="animate-spin text-[#dfb15b]" />
            <p className="text-xs font-mono">Synchronizing Authenticator factor with Supabase Cloud...</p>
          </div>
        )}

        {/* NO SESSION STAGE */}
        {stage === 'no-session' && (
          <div className="py-6 space-y-4 text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <AlertCircle size={24} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#f5f4f0]">Authentication Session Missing</h4>
              <p className="text-xs text-[#b4b2aa] mt-1 max-w-xs mx-auto">
                Please sign in to your Super Admin account first before confirming Two-Factor Authentication.
              </p>
            </div>
            <div className="pt-2 flex gap-2">
              <button
                type="button"
                onClick={() => setMfaModalOpen(false)}
                className="flex-1 py-2.5 rounded-lg border border-[#282a29] text-xs font-medium text-[#b4b2aa] hover:bg-[#151818]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setMfaModalOpen(false);
                  setCurrentTab('login');
                }}
                className="flex-1 py-2.5 rounded-lg bg-[#dfb15b] text-[#080909] text-xs font-bold hover:bg-[#f4cc82] transition-all font-mono"
              >
                Sign In Now
              </button>
            </div>
          </div>
        )}

        {/* SUCCESS STAGE */}
        {stage === 'success' && (
          <div className="py-10 text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 animate-in zoom-in-75 duration-300">
              <Check size={30} className="stroke-[3]" />
            </div>
            <h4 className="text-base font-bold text-[#f5f4f0]">Authenticator Verified!</h4>
            <p className="text-xs text-[#b4b2aa] font-mono">AAL2 Elevating Super Admin Session...</p>
          </div>
        )}

        {/* ENROLLMENT STAGE (QR Code + Setup Key) */}
        {stage === 'enroll' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-xs text-[#b4b2aa] space-y-2">
              <p className="font-medium text-[#f5f4f0]">
                1. Open <strong className="text-[#dfb15b]">Google Authenticator</strong> (or 1Password / Microsoft Authenticator) and scan this QR code:
              </p>

              {/* QR Code container */}
              {qrCode ? (
                <div className="flex flex-col items-center justify-center p-3.5 bg-white rounded-xl shadow-inner border border-[#282a29] my-2">
                  <img 
                    src={qrCode} 
                    alt="TheCodexThrill Authenticator QR Code" 
                    className="w-44 h-44 block object-contain"
                  />
                  <span className="text-[10px] text-gray-500 font-mono mt-1">TheCodexThrill Security Service</span>
                </div>
              ) : (
                <div className="w-44 h-44 mx-auto bg-[#151818] border border-[#282a29] rounded-xl flex items-center justify-center text-[#85857e]">
                  <Loader2 size={24} className="animate-spin text-[#dfb15b]" />
                </div>
              )}

              {/* Manual Entry Collapsible */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowManualKey(prev => !prev)}
                  className="text-[11px] text-[#dfb15b] hover:underline flex items-center gap-1 font-mono"
                >
                  <KeyRound size={12} />
                  <span>{showManualKey ? 'Hide manual secret key' : 'Cannot scan QR? Enter setup key manually'}</span>
                </button>

                {showManualKey && secret && (
                  <div className="mt-2 p-2.5 rounded-lg bg-[#080909] border border-[#282a29] flex items-center justify-between gap-2">
                    <code className="text-xs font-mono text-[#dfb15b] tracking-wider select-all break-all">
                      {secret}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopySecret}
                      className="px-2 py-1 rounded bg-[#1a1c1b] border border-[#303434] text-[10px] font-mono text-[#b4b2aa] hover:text-[#f5f4f0] flex items-center gap-1 shrink-0"
                    >
                      {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                )}
              </div>

              <p className="font-medium text-[#f5f4f0] pt-2">
                2. Enter the 6-digit verification code from Google Authenticator:
              </p>
            </div>

            <div>
              <div className="relative">
                <input
                  type="text"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  autoFocus
                  autoComplete="one-time-code"
                  inputMode="numeric"
                  className="w-full tracking-widest text-center text-2xl font-mono py-2.5 bg-[#080909] border border-[#282a29] rounded-xl text-[#dfb15b] focus:border-[#dfb15b] focus:outline-none focus:ring-1 focus:ring-[#dfb15b]/30 placeholder-[#3a3d3c]"
                />
                <KeyRound size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#85857e]" />
              </div>

              {error && (
                <div className="flex items-start gap-1.5 text-xs text-rose-400 mt-2 bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-lg">
                  <AlertCircle size={14} className="shrink-0 mt-0.5 text-rose-400" />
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
                disabled={code.length < 6 || submitting}
                className="flex-1 py-2.5 rounded-lg bg-[#dfb15b] text-[#080909] text-xs font-bold hover:bg-[#f4cc82] disabled:opacity-40 transition-all font-mono flex items-center justify-center gap-1.5"
              >
                {submitting ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>Enrolling...</span>
                  </>
                ) : (
                  <span>Verify & Enroll</span>
                )}
              </button>
            </div>
          </form>
        )}

        {/* CHALLENGE STAGE (When Factor is already enrolled) */}
        {stage === 'challenge' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-[#85857e] mb-1.5">
                Google Authenticator 6-Digit Code
              </label>
              <div className="relative">
                <input
                  type="text"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  autoFocus
                  autoComplete="one-time-code"
                  inputMode="numeric"
                  className="w-full tracking-widest text-center text-2xl font-mono py-2.5 bg-[#080909] border border-[#282a29] rounded-xl text-[#dfb15b] focus:border-[#dfb15b] focus:outline-none focus:ring-1 focus:ring-[#dfb15b]/30 placeholder-[#3a3d3c]"
                />
                <KeyRound size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#85857e]" />
              </div>

              {error && (
                <div className="flex items-start gap-1.5 text-xs text-rose-400 mt-2 bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-lg">
                  <AlertCircle size={14} className="shrink-0 mt-0.5 text-rose-400" />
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
                disabled={code.length < 6 || submitting}
                className="flex-1 py-2.5 rounded-lg bg-[#dfb15b] text-[#080909] text-xs font-bold hover:bg-[#f4cc82] disabled:opacity-40 transition-all font-mono flex items-center justify-center gap-1.5"
              >
                {submitting ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <span>Verify Code</span>
                )}
              </button>
            </div>

            {/* Re-enrollment link if user switched phone or deleted app factor */}
            <div className="pt-3 border-t border-[#282a29] text-center">
              <button
                type="button"
                onClick={handleResetFactor}
                className="text-[11px] text-[#85857e] hover:text-[#dfb15b] transition-colors flex items-center justify-center gap-1 mx-auto font-mono"
              >
                <RefreshCw size={11} />
                <span>Need to re-enroll or scan a new QR code? Click here</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
