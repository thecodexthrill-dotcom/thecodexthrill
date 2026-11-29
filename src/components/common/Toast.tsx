"use client";

import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-[#151B2E] border border-[#6C63FF]/30 dark:border-[#8B80FF]/30 shadow-xl text-[#172033] dark:text-[#F3F5FF] text-sm animate-bounce-in">
      <CheckCircle2 className="w-5 h-5 text-[#27B99A] dark:text-[#35C9AD] flex-shrink-0" />
      <span className="font-medium">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 text-[#788198] hover:text-[#172033] dark:hover:text-[#F3F5FF] transition-colors"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

