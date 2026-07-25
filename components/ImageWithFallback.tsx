import React, { useState } from 'react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  category?: string;
  brand?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  category = '',
  brand = ''
}) => {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className={`w-full h-full min-h-[120px] bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-200 rounded-xl flex flex-col items-center justify-center p-4 text-center select-none ${className}`}>
        <div className="size-12 rounded-full bg-blue-50 text-primary flex items-center justify-center mb-2 shadow-xs border border-blue-100">
          <span className="material-symbols-outlined text-2xl">
            {category?.includes('Elétrico') ? 'electric_bolt' :
             category?.includes('Hidráulica') ? 'plumbing' :
             category?.includes('Automotivas') ? 'directions_car' :
             category?.includes('Parafusaria') ? 'hardware' :
             'build'}
          </span>
        </div>
        {brand && <span className="text-[10px] font-bold uppercase tracking-wider text-primary">{brand}</span>}
        <span className="text-xs font-bold text-slate-800 line-clamp-2 mt-0.5">{alt}</span>
        <span className="text-[9px] text-slate-400 mt-1 uppercase font-semibold">FixPro Componentes</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      loading="lazy"
    />
  );
};

export default ImageWithFallback;
