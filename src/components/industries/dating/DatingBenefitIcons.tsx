import type { ReactElement, SVGProps } from 'react';

type BenefitIconProps = SVGProps<SVGSVGElement>;
type IconComponent = (props: BenefitIconProps) => ReactElement;

const iconProps: BenefitIconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function RevenueStreamsIcon(props: BenefitIconProps) {
  return (
    <svg {...iconProps} {...props}>
      <rect x="3.5" y="6" width="17" height="13" rx="2.5" />
      <path d="M3.5 10h17M8 15h3M17 3v5m-2.5-2.5h5" />
    </svg>
  );
}

export function MarketDemandIcon(props: BenefitIconProps) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M4 19.5h16M6 16l4-4 3 2 5-6M14.5 8H18v3.5" />
      <circle cx="7" cy="7" r="2.5" />
    </svg>
  );
}

export function EngagementIcon(props: BenefitIconProps) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M4 5.5h12a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-5l-4.5 3v-3H7a3 3 0 0 1-3-3v-8Z" />
      <path d="M10 10.2c0-1.5 2-2.1 3-.7 1-1.4 3-.8 3 .7 0 1.4-3 3.2-3 3.2s-3-1.8-3-3.2Z" />
    </svg>
  );
}

export function BrandRecognitionIcon(props: BenefitIconProps) {
  return (
    <svg {...iconProps} {...props}>
      <path d="m12 3 2.6 5.3 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.9L12 3Z" />
      <path d="M8 21h8" />
    </svg>
  );
}

export function ScalabilityIcon(props: BenefitIconProps) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M4 20v-5h4v5m3 0V10h4v10m3 0V5h4v15M4 8l5-4 4 2 6-4m-3 0h3v3" />
    </svg>
  );
}

export function UserInsightsIcon(props: BenefitIconProps) {
  return (
    <svg {...iconProps} {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5M7.5 12l2-2 1.5 1.5 2.5-3" />
    </svg>
  );
}

export const datingBenefitIcons: Record<string, IconComponent> = {
  'Multiple Revenue Streams': RevenueStreamsIcon,
  'Growing Market Demand': MarketDemandIcon,
  'Higher User Engagement': EngagementIcon,
  'Strong Brand Recognition': BrandRecognitionIcon,
  'Better Business Scalability': ScalabilityIcon,
  'Valuable User Insights': UserInsightsIcon,
};
