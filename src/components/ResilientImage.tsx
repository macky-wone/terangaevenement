import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle = 'Teranga Events',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] via-[#E6E1D7] to-[#DDD6C8] text-[#141618] p-6 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#0F5132]"
        >
          <path
            d="M18 4C11.5 10 8 16.5 8 23.5C8 27.642 12.477 31 18 31C23.523 31 28 27.642 28 23.5C28 16.5 24.5 10 18 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M18 11V31M13 21.5L18 17L23 21.5"
            stroke="#9A7127"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-serif text-lg font-semibold tracking-tight text-[#141618]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
