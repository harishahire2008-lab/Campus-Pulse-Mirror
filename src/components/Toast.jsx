import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm animate-fade-in print:hidden">
      <div className="bg-[#1A1A1B] text-white rounded-xl px-4 py-3 shadow-xl border border-white/10 flex items-center gap-2.5 text-xs sm:text-sm font-medium">
        {toast.type === 'info' ? (
          <Info className="w-4 h-4 text-[#38BDF8] shrink-0" />
        ) : (
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
        )}
        <span className="flex-1">{toast.message}</span>
        <button
          type="button"
          onClick={onDismiss}
          className="text-gray-400 hover:text-white p-0.5 cursor-pointer"
          aria-label="Dismiss notification"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
