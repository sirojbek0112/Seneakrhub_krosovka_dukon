import { useState } from 'react';
import { Footprints } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EAEAE4] dark:bg-[#191919] text-[#858585] select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <Footprints className="w-8 h-8 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="text-xs tracking-wide px-4 text-center line-clamp-1">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={{ objectPosition }}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
