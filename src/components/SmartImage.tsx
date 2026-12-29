import React, { useState } from 'react';
import { Gift } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  cropScale?: number;
  hoverZoom?: boolean;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'w-full h-full',
  objectPosition = '50% 50%',
  cropScale = 1,
  hoverZoom = true,
  loading = 'lazy',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className} flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F5E6E5] via-[#FAF7F2] to-[#EEEBF5] p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <Gift className="h-8 w-8 text-[#B89352]" strokeWidth={1.3} />
        {fallbackTitle && (
          <span className="font-editorial text-lg text-[#5B1829]">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <div className={`${className} relative overflow-hidden`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{
          objectPosition,
          transform: cropScale > 1 ? `scale(${cropScale})` : undefined,
        }}
        className={`h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform ${
          hoverZoom
            ? cropScale > 1
              ? 'group-hover:brightness-[1.03]'
              : 'group-hover:scale-[1.05]'
            : ''
        }`}
      />
      {cropScale > 1 && hoverZoom && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#5B1829]/0 transition-colors duration-500 group-hover:bg-[#5B1829]/[0.04]"
        />
      )}
    </div>
  );
};
