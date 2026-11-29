import fs from 'fs';

let content = fs.readFileSync('C:\\Users\\kapil\\New folder\\src\\context\\CompanyContext.tsx', 'utf8');

// Ensure "use client"; at the beginning
if (!content.trim().startsWith('"use client";')) {
  content = '"use client";\n\n' + content;
}

// Convert relative imports to @/
content = content.replaceAll("from '../types/company'", "from '@/types/company'");
content = content.replaceAll("from '../services/companyStorageService'", "from '@/services/companyStorageService'");
content = content.replaceAll("from '../data/companyInitialData'", "from '@/data/companyInitialData'");
content = content.replaceAll("from '../services/leadEmailService'", "from '@/services/leadEmailService'");
content = content.replaceAll("from '../services/supabaseStorageService'", "from '@/services/supabaseStorageService'");

// Enhance loginWithPassword to call Supabase auth
const oldLoginWithPassword = `  const loginWithPassword = (email: string, password: string): { success: boolean; error?: string; redirectTo?: NavigationTab } => {`;
if (content.includes(oldLoginWithPassword)) {
  const enhancedLoginWithPassword = `  const loginWithPassword = (email: string, password: string): { success: boolean; error?: string; redirectTo?: NavigationTab } => {
    // Also trigger Supabase auth signInWithPassword in background for session cookie & real tokens
    supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password }).then(({ data, error }) => {
      if (!error && data?.user) {
        console.info('[Supabase Auth Live Session Established]', data.user.email);
      }
    }).catch(e => console.warn('[Supabase Auth Sync]', e));`;
  content = content.replace(oldLoginWithPassword, enhancedLoginWithPassword);
}

// Add requestPasswordReset if not present
if (!content.includes('requestPasswordReset:')) {
  content = content.replace(
    'verifyMfa: (code: string) => boolean;',
    'verifyMfa: (code: string) => boolean;\n  requestPasswordReset?: (email: string) => Promise<{ success: boolean; message?: string; error?: string }>;'
  );
}

if (!content.includes('const requestPasswordReset =')) {
  content = content.replace(
    '  const switchRole = (role: UserRole) => {',
    `  const requestPasswordReset = async (email: string): Promise<{ success: boolean; message?: string; error?: string }> => {
    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : 'https://thecodexthrill.com';
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: origin + '/reset-password',
      });
      if (error) {
        return { success: false, error: error.message };
      }
      addAuditLog('PASSWORD_RESET_REQUESTED', 'Password reset dispatched to ' + email);
      return {
        success: true,
        message: 'Password recovery request accepted. Check your email inbox for the reset link.',
      };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to send recovery email.' };
    }
  };

  const switchRole = (role: UserRole) => {`
  );
}

content = content.replace(
  'verifyMfa,',
  'verifyMfa,\n    requestPasswordReset,'
);

fs.writeFileSync('src/context/CompanyContext.tsx', content, 'utf8');
console.log('src/context/CompanyContext.tsx synced successfully! Lines:', content.split('\n').length);
