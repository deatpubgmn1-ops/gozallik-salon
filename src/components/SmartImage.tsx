import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  objectPosition = 'object-center',
  fallbackTitle,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3ECE6] via-[#FBF0F1] to-[#E8DDD4] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-full border border-[#B77D72]/40 flex items-center justify-center mb-3">
          <span className="font-display text-lg text-[#9B6156]">B</span>
        </div>
        <p className="font-display text-base text-[#261E1B] leading-snug">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${className} ${objectPosition}`}
      loading="lazy"
    />
  );
}
