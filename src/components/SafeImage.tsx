import {useState} from 'react';
import {Stethoscope} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF3FA] via-[#E3ECF7] to-[#D6E3F4] text-[#0E1525] p-6 text-center ${className}`}
      >
        <Stethoscope className="w-8 h-8 text-[#0067F4] mb-3" strokeWidth={1.5} />
        {fallbackLabel && (
          <span className="font-display text-sm font-semibold tracking-tight text-[#161C29]">
            {fallbackLabel}
          </span>
        )}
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
