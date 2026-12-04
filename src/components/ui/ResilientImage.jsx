import React, { useEffect, useState } from 'react';
import { Sprout } from 'lucide-react';

/** Uses the same dimensions as the image element and never retries a failed source. */
export default function ResilientImage({
  src,
  alt = '',
  className = '',
  loading = 'lazy',
  ...imageProps
}) {
  const [status, setStatus] = useState(src ? 'loading' : 'error');

  useEffect(() => {
    setStatus(src ? 'loading' : 'error');
  }, [src]);

  if (status === 'error' || !src) {
    return (
      <div
        role="img"
        aria-label={alt || 'Verdant image unavailable'}
        className={`grid place-items-center overflow-hidden text-[#2C6E49] ${className}`}
        style={{ background: 'linear-gradient(135deg, #F3F8F3, #EAF5EC 55%, #DDEBDD)' }}
      >
        <Sprout size={22} strokeWidth={1.7} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      {...imageProps}
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      style={{ backgroundColor: status === 'loading' ? '#EAF5EC' : 'transparent', ...imageProps.style }}
      onLoad={(event) => {
        setStatus('loaded');
        imageProps.onLoad?.(event);
      }}
      onError={(event) => {
        setStatus('error');
        imageProps.onError?.(event);
      }}
    />
  );
}
