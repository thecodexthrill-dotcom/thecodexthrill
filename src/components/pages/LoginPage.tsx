 "use client";

import React, { useState, useEffect } from 'react';
import { useCompany } from '@/context/CompanyContext';
import { 
  ShieldCheck, 
  ArrowRight, 
  Lock, 
  KeyRound, 
  Mail, 
  Eye, 
  EyeOff, 
  Building2, 
  User, 
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { 
    loginWithPassword, 
    loginWithOAuth, 
    registerClientAccount, 
    acceptInvitation,
    requestPasswordReset,
    setCurrentTab,
    showToast 
  } = useCompany();

  const [mounted, setMounted] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'register' | 'invite' | 'forgot'>('signin');
  
  // Sign in form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  // Invitation token state
  const [inviteToken, setInviteToken] = useState('');
  const [invitePassword, setInvitePassword] = useState('');

  // Forgot password
  const [forgotSent, setForgotSent] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const authError = params.get('auth');
      if (authError === 'link-invalid') {
        setErrorMsg('Authentication link was invalid or already used. If signing in with Google, please try again or ensure your session is active.');
      } else if (authError === 'expired') {
        setErrorMsg('The session or recovery link has expired. Please request a fresh recovery link.');
      } else if (authError === 'session-unavailable') {
        setErrorMsg('Session could not be established. Please try signing in again.');
      }
    }
  }, []);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await loginWithPassword(email, password);
      if (!res.success) {
        setErrorMsg(res.error || 'Authentication failed. Please verify your credentials.');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Authentication failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (regPassword.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await registerClientAccount(regName, regEmail, regPassword, regCompany);
      if (!res.success) {
        setErrorMsg(res.error || 'Registration failed.');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleInviteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!inviteToken) {
      setErrorMsg('Please enter your invitation token.');
      return;
    }
    if (!invitePassword || invitePassword.length < 8) {
      setErrorMsg('Please enter a secure password (at least 8 characters) for your new account.');
      return;
    }
    setLoading(true);
    try {
      const ok = await acceptInvitation(inviteToken, invitePassword);
      if (!ok) {
        setErrorMsg('Invalid, expired, or already used invitation token.');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to accept invitation.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please enter your account email.');
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      if (requestPasswordReset) {
        const res = await requestPasswordReset(email);
        if (res.success) {
          setForgotSent(true);
          showToast(res.message || `Password recovery link dispatched to ${email}`);
        } else {
          setErrorMsg(res.error || 'Could not send recovery link. Please verify the email.');
        }
      } else {
        setForgotSent(true);
        showToast(`Password recovery link dispatched to ${email}`);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Error requesting password reset.');
    } finally {
      setLoading(false);
    }
  };

  const triggerGoogleLogin = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await loginWithOAuth('google');
      if (!res.success && res.error) {
        setErrorMsg(res.error);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Google OAuth failed.');
    } finally {
      setLoading(false);
    }
  };

  const triggerGithubLogin = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await loginWithOAuth('github');
      if (!res.success && res.error) {
        setErrorMsg(res.error);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'GitHub OAuth failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-16 px-4 bg-[#f6f4ee] dark:bg-[#080909]">
      <div className="w-full max-w-md bg-white dark:bg-[#101212] border border-[#dfddd4] dark:border-[#282a29] rounded-2xl shadow-xl p-8 relative">
        
        {/* Brand Header */}
        <div className="flex items-center justify-between pb-6 border-b border-[#dfddd4] dark:border-[#282a29]">
          <div 
            onClick={() => setCurrentTab('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="relative w-8 h-8">
              <svg width="32" height="32" viewBox="0 0 96 96" fill="none">
                <defs>
                  <linearGradient id="auth-gold" x1="19" y1="18" x2="76" y2="80" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#F2C777" />
                    <stop offset="1" stopColor="#A96E24" />
                  </linearGradient>
                </defs>
                <path d="M12 21h47L46 35H25v40H12V21Z" fill="currentColor" className="text-[#171714] dark:text-[#f5f4f0]" />
                <path d="M53 15h27L58 37v37L44 87V39l9-9V15Z" fill="url(#auth-gold)" />
                <path d="M62 20h22L67 37l18 20H63L49 42l13-13V20Z" fill="currentColor" className="text-[#171714] dark:text-[#f5f4f0]" />
              </svg>
            </div>
            <span className="text-base font-bold tracking-tight text-[#171714] dark:text-[#f5f4f0]">
              The<span className="text-[#dfb15b]">Codex</span>Thrill<sup>™</sup>
            </span>
          </div>

          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#f0ede6] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] text-[#68675f] dark:text-[#85857e]">
            SSL TLS 1.3
          </span>
        </div>

        {/* Tab Switcher */}
        <div suppressHydrationWarning className="flex border-b border-[#dfddd4] dark:border-[#282a29] mt-6 mb-6">
          <button
            suppressHydrationWarning
            type="button"
            onClick={() => { setAuthMode('signin'); setErrorMsg(''); }}
            className={`flex-1 pb-3 text-xs font-mono text-center transition-all ${
              authMode === 'signin'
                ? 'border-b-2 border-[#dfb15b] text-[#dfb15b] font-bold'
                : 'text-[#68675f] dark:text-[#85857e] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
            }`}
          >
            Sign In
          </button>
          <button
            suppressHydrationWarning
            type="button"
            onClick={() => { setAuthMode('register'); setErrorMsg(''); }}
            className={`flex-1 pb-3 text-xs font-mono text-center transition-all ${
              authMode === 'register'
                ? 'border-b-2 border-[#dfb15b] text-[#dfb15b] font-bold'
                : 'text-[#68675f] dark:text-[#85857e] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
            }`}
          >
            Register Client
          </button>
          <button
            suppressHydrationWarning
            type="button"
            onClick={() => { setAuthMode('invite'); setErrorMsg(''); }}
            className={`flex-1 pb-3 text-xs font-mono text-center transition-all ${
              authMode === 'invite'
                ? 'border-b-2 border-[#dfb15b] text-[#dfb15b] font-bold'
                : 'text-[#68675f] dark:text-[#85857e] hover:text-[#171714] dark:hover:text-[#f5f4f0]'
            }`}
          >
            Accept Invite
          </button>
        </div>

        {/* Error message banner */}
        {errorMsg && (
          <div className="mb-5 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center gap-2 text-xs text-rose-500">
            <AlertCircle size={15} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* MODE 1: SIGN IN */}
        {authMode === 'signin' && (
          <div className="space-y-5">
            {/* Social Logins: Google & GitHub */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={triggerGoogleLogin}
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-[#f8f7f4] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] hover:border-[#dfb15b]/50 text-xs font-medium text-[#171714] dark:text-[#f5f4f0] flex items-center justify-center gap-3 transition-all hover:bg-[#edebe4] dark:hover:bg-[#1b1e1e]"
              >
                {/* Official Google Color SVG */}
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Continue with Google</span>
              </button>

              <button
                type="button"
                onClick={triggerGithubLogin}
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-[#f8f7f4] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] hover:border-[#dfb15b]/50 text-xs font-medium text-[#171714] dark:text-[#f5f4f0] flex items-center justify-center gap-3 transition-all hover:bg-[#edebe4] dark:hover:bg-[#1b1e1e]"
              >
                {/* Official GitHub SVG */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>Continue with GitHub</span>
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-[#dfddd4] dark:border-[#282a29] w-full" />
              <span className="bg-white dark:bg-[#101212] px-3 text-[10px] font-mono text-[#68675f] dark:text-[#85857e] uppercase shrink-0">
                Or with registered email
              </span>
              <div className="border-t border-[#dfddd4] dark:border-[#282a29] w-full" />
            </div>

            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-[#68675f] dark:text-[#85857e] mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-9 pr-3.5 py-2.5 bg-[#f8f7f4] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none transition-colors"
                  />
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#85857e]" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-mono uppercase text-[#68675f] dark:text-[#85857e]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setAuthMode('forgot')}
                    className="text-[11px] font-mono text-[#dfb15b] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-9 pr-10 py-2.5 bg-[#f8f7f4] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none transition-colors"
                  />
                  <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#85857e]" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#85857e] hover:text-[#171714] dark:hover:text-[#f5f4f0]"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-[#68675f] dark:text-[#b4b2aa]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded bg-[#f8f7f4] dark:bg-[#080909] border-[#dfddd4] dark:border-[#282a29] text-[#dfb15b]"
                  />
                  <span>Remember this browser</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#dfb15b] hover:bg-[#f4cc82] text-[#080909] font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 font-mono uppercase tracking-wider shadow-gold-subtle"
              >
                <span>{loading ? 'Authenticating...' : 'Sign In to Workspace'}</span>
                <ArrowRight size={14} />
              </button>
            </form>
          </div>
        )}

        {/* MODE 2: REGISTER CLIENT ACCOUNT */}
        {authMode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-[#68675f] dark:text-[#85857e] mb-1">
                Full Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Marcus Sterling"
                  className="w-full pl-9 pr-3.5 py-2.5 bg-[#f8f7f4] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                />
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#85857e]" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#68675f] dark:text-[#85857e] mb-1">
                Company / Organization *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={regCompany}
                  onChange={(e) => setRegCompany(e.target.value)}
                  placeholder="e.g. Apex Maritime Corp"
                  className="w-full pl-9 pr-3.5 py-2.5 bg-[#f8f7f4] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                />
                <Building2 size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#85857e]" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#68675f] dark:text-[#85857e] mb-1">
                Work Email Address *
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="marcus@apexmaritime.com"
                  className="w-full pl-9 pr-3.5 py-2.5 bg-[#f8f7f4] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                />
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#85857e]" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono uppercase text-[#68675f] dark:text-[#85857e] mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Min 8 chars"
                  className="w-full px-3 py-2.5 bg-[#f8f7f4] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-[#68675f] dark:text-[#85857e] mb-1">
                  Confirm *
                </label>
                <input
                  type="password"
                  required
                  value={regConfirmPassword}
                  onChange={(e) => setRegConfirmPassword(e.target.value)}
                  placeholder="Repeat password"
                  className="w-full px-3 py-2.5 bg-[#f8f7f4] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#dfb15b] hover:bg-[#f4cc82] text-[#080909] font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 font-mono uppercase tracking-wider shadow-gold-subtle mt-2"
            >
              <span>{loading ? 'Registering Account...' : 'Provision Client Portal Account'}</span>
              <ArrowRight size={14} />
            </button>
          </form>
        )}

        {/* MODE 3: ACCEPT INVITATION */}
        {authMode === 'invite' && (
          <form onSubmit={handleInviteSubmit} className="space-y-4">
            <div className="p-3 bg-[#f8f7f4] dark:bg-[#151818] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#68675f] dark:text-[#b4b2aa] flex items-start gap-2.5">
              <ShieldCheck size={16} className="text-[#dfb15b] shrink-0 mt-0.5" />
              <p>
                Platform administrative roles are invitation-only. Enter the single-use token sent to your email by Super Admin.
              </p>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#68675f] dark:text-[#85857e] mb-1">
                Single-Use Invitation Token *
              </label>
              <input
                type="text"
                required
                value={inviteToken}
                onChange={(e) => setInviteToken(e.target.value)}
                placeholder="e.g. tct-inv-a89e1b4c"
                className="w-full px-3.5 py-2.5 bg-[#f8f7f4] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs font-mono text-[#dfb15b] focus:border-[#dfb15b] focus:outline-none"
              />
              <p className="text-[10px] text-[#68675f] dark:text-[#85857e] mt-1 font-mono">
                Tokens expire 1 hour after issuance.
              </p>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#68675f] dark:text-[#85857e] mb-1">
                Set Account Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={invitePassword}
                onChange={(e) => setInvitePassword(e.target.value)}
                placeholder="Choose a strong password"
                className="w-full px-3.5 py-2.5 bg-[#f8f7f4] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#dfb15b] hover:bg-[#f4cc82] text-[#080909] font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 font-mono uppercase tracking-wider shadow-gold-subtle mt-2"
            >
              <span>Verify Token & Activate Account</span>
              <ArrowRight size={14} />
            </button>
          </form>
        )}

        {/* MODE 4: FORGOT PASSWORD */}
        {authMode === 'forgot' && (
          <div className="space-y-4">
            {!forgotSent ? (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <p className="text-xs text-[#68675f] dark:text-[#b4b2aa] leading-relaxed">
                  Enter your registered email address. We will transmit a cryptographically signed recovery token to reset your password.
                </p>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#68675f] dark:text-[#85857e] mb-1">
                    Registered Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 bg-[#f8f7f4] dark:bg-[#080909] border border-[#dfddd4] dark:border-[#282a29] rounded-xl text-xs text-[#171714] dark:text-[#f5f4f0] focus:border-[#dfb15b] focus:outline-none"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setAuthMode('signin')}
                    className="flex-1 py-2.5 rounded-xl border border-[#dfddd4] dark:border-[#282a29] text-xs font-mono text-[#68675f] dark:text-[#b4b2aa]"
                  >
                    Back to Sign In
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-[#dfb15b] text-[#080909] font-bold text-xs font-mono"
                  >
                    Send Recovery Token
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl space-y-2">
                <CheckCircle2 size={28} className="text-emerald-500 mx-auto" />
                <h4 className="text-xs font-bold text-[#171714] dark:text-[#f5f4f0]">Recovery Token Dispatched</h4>
                <p className="text-[11px] text-[#68675f] dark:text-[#b4b2aa]">
                  Check your inbox at <strong className="text-[#dfb15b]">{email}</strong> to reset your password.
                </p>
                <button
                  type="button"
                  onClick={() => { setForgotSent(false); setAuthMode('signin'); }}
                  className="text-xs font-mono text-[#dfb15b] underline pt-2 block"
                >
                  Return to Sign In
                </button>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
