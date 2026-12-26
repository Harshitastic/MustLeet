import React, { useState } from 'react';

const COMPANY_DOMAINS: Record<string, { domain: string; color: string }> = {
  Adobe: { domain: 'adobe.com', color: '#FF0000' },
  Airbnb: { domain: 'airbnb.com', color: '#FF5A5F' },
  Amazon: { domain: 'amazon.com', color: '#FF9900' },
  Apple: { domain: 'apple.com', color: '#E4E4E7' },
  Atlassian: { domain: 'atlassian.com', color: '#0052CC' },
  Bloomberg: { domain: 'bloomberg.com', color: '#472A91' },
  ByteDance: { domain: 'bytedance.com', color: '#3C8CFF' },
  Citadel: { domain: 'citadel.com', color: '#003A70' },
  Databricks: { domain: 'databricks.com', color: '#FF3621' },
  DoorDash: { domain: 'doordash.com', color: '#FF3008' },
  'Goldman Sachs': { domain: 'goldmansachs.com', color: '#7399C6' },
  Google: { domain: 'google.com', color: '#4285F4' },
  'Jane Street': { domain: 'janestreet.com', color: '#1E88E5' },
  LinkedIn: { domain: 'linkedin.com', color: '#0A66C2' },
  Meta: { domain: 'meta.com', color: '#0668E1' },
  Microsoft: { domain: 'microsoft.com', color: '#00A4EF' },
  Nvidia: { domain: 'nvidia.com', color: '#76B900' },
  Oracle: { domain: 'oracle.com', color: '#F80000' },
  Palantir: { domain: 'palantir.com', color: '#E4E4E7' },
  Salesforce: { domain: 'salesforce.com', color: '#00A1E0' },
  Snowflake: { domain: 'snowflake.com', color: '#29B5E8' },
  Stripe: { domain: 'stripe.com', color: '#635BFF' },
  Uber: { domain: 'uber.com', color: '#E4E4E7' },
};

interface CompanyLogoProps {
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  name,
  size = 'md',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);
  const meta = COMPANY_DOMAINS[name];

  const boxClass: Record<typeof size, string> = {
    xs: 'h-4 w-4 rounded-[4px] p-[2px]',
    sm: 'h-5 w-5 rounded-[5px] p-[2px]',
    md: 'h-10 w-10 rounded-xl p-1.5',
    lg: 'h-12 w-12 rounded-xl p-2',
  };

  const textClass: Record<typeof size, string> = {
    xs: 'text-[8px]',
    sm: 'text-[9px]',
    md: 'text-xs',
    lg: 'text-sm',
  };

  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (!meta || failed) {
    const bg = meta?.color || '#F97316';
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center font-semibold tracking-tight ${boxClass[size]} ${textClass[size]} ${className}`}
        style={{
          backgroundColor: `${bg}24`,
          color: bg === '#003A70' ? '#93C5FD' : bg,
          border: `1px solid ${bg}40`,
        }}
        aria-hidden="true"
      >
        {initials}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-white/[0.94] ring-1 ring-white/10 ${boxClass[size]} ${className}`}
      aria-hidden="true"
    >
      <img
        src={`https://www.google.com/s2/favicons?domain=${meta.domain}&sz=128`}
        alt={`${name} logo`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </span>
  );
};
