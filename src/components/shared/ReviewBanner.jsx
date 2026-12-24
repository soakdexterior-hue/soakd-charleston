import React from 'react';
import { GOOGLE_BUSINESS } from '@/data/business';

export default function ReviewBanner() {
  return (
    <a
      href={GOOGLE_BUSINESS.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 bg-primary hover:bg-secondary transition-colors duration-200 px-4 py-2 text-white no-underline w-full"
      style={{ minHeight: '36px' }}
    >
      <span className="text-yellow-400 text-base leading-none">★★★★★</span>
      <span className="text-xs font-semibold tracking-wide">
        200+ Five-Star Reviews — Click to Read What Our Customers Say
      </span>
      <span className="text-secondary group-hover:text-white text-xs font-bold">→</span>
    </a>
  );
}