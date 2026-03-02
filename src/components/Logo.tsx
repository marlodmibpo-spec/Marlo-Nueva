import React from 'react';
import { LogoIcon } from './LogoIcon';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <LogoIcon className="w-8 h-8" />
      <div className="flex flex-col leading-none">
        <span className="text-xl font-bold text-brand-navy tracking-tight">Digital<span className="text-brand-navy/80">Minds</span></span>
        <span className="text-[8px] font-semibold text-brand-navy/60 uppercase tracking-widest">BPO Services Incorporated</span>
      </div>
    </div>
  );
};
