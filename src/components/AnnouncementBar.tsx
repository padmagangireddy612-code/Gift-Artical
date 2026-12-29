import React from 'react';
import { X } from 'lucide-react';

interface AnnouncementBarProps {
  onDismiss: () => void;
  onCopyCode: (code: string) => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({
  onDismiss,
  onCopyCode,
}) => {
  return (
    <div className="relative z-50 flex h-9 items-center justify-center bg-[#481220] px-10 text-center text-[12px] tracking-[0.02em] text-[#FAF7F2]">
      <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
        <span className="truncate">
          Complimentary silk gift wrapping &amp; express shipping over $120
        </span>
        <span aria-hidden="true" className="hidden text-[#D8C092] sm:inline">
          ·
        </span>
        <button
          type="button"
          onClick={() => onCopyCode('VELAIRE15')}
          className="hidden shrink-0 whitespace-nowrap font-medium text-[#E6CE9E] underline decoration-[#D8C092]/60 underline-offset-4 transition-colors hover:text-white sm:inline cursor-pointer"
        >
          15% off with VELAIRE15
        </button>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss announcement"
        className="absolute right-3 flex h-7 w-7 items-center justify-center text-[#FAF7F2]/70 transition-colors hover:text-[#FAF7F2] cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
