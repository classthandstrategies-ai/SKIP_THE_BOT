import { useState, useEffect } from 'react';

const LOGO_API_URL = 'https://logo.clearbit.com';
const LOGO_LOAD_TIMEOUT_MS = 5000;

export default function LogoBadge({ companyName, domain }) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const initials = companyName
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasError) {
        console.warn(`Logo load timeout for ${domain}, using fallback`);
        setHasError(true);
      }
    }, LOGO_LOAD_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [domain, hasError]);

  if (hasError) {
    return (
      <div
        className="w-8 h-8 flex items-center justify-center bg-transparent border border-[--color-carbon-ink] text-[--text-caption]"
        style={{
          fontFamily: 'var(--font-helvetica)',
          borderRadius: '0px',
        }}
      >
        <span className="text-[--color-carbon-ink] font-bold text-xs">{initials}</span>
      </div>
    );
  }

  return (
    <>
      {isLoading && (
        <div
          className="w-8 h-8 flex items-center justify-center bg-[--color-fossil-gray] animate-pulse"
          style={{ borderRadius: '0px' }}
        />
      )}
      <img
        src={`${LOGO_API_URL}/${domain}`}
        alt={companyName}
        onError={(e) => {
          console.error(`Logo fetch failed for domain: ${domain}`, e);
          setHasError(true);
        }}
        onLoad={() => setIsLoading(false)}
        className={`w-8 h-8 object-contain ${isLoading ? 'hidden' : 'block'}`}
        style={{ borderRadius: '0px' }}
      />
    </>
  );
}
