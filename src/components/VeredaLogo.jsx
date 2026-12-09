import React from 'react';

export default function VeredaLogo({ showWordmark = true, size = 'md' }) {
  const iconSizes = { sm: 'h-5 w-5', md: 'h-6 w-6', lg: 'h-8 w-8' };
  const textSizes = { sm: 'text-lg', md: 'text-xl', lg: 'text-3xl' };

  return (
    <span className="inline-flex items-center gap-2 select-none">
      <img src="/logo.svg" alt="" className={`${iconSizes[size]} block object-contain shrink-0`} />
      {showWordmark && (
        <span className={`font-brand font-bold tracking-tight text-white leading-none translate-y-[1px] ${textSizes[size]}`}>
          Vereda
        </span>
      )}
    </span>
  );
}
