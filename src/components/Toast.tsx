import React from 'react';
import { Check, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[90] flex max-w-sm items-center gap-3 rounded-xl border border-[#D8C092]/50 bg-[#3F101D]/95 px-4 py-3 text-sm text-[#FAF7F2] shadow-xl backdrop-blur-md animate-modal-in"
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#B89352]/25 text-[#D8C092]">
        <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
      </span>
      <span className="leading-snug">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 shrink-0 text-[#FAF7F2]/70 transition-colors hover:text-[#FAF7F2] cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};
