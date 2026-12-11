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

export function DirectClientContactIcon(props: BenefitIconProps) {
  return <svg {...iconProps} {...props}><circle cx="9" cy="8" r="3" /><path d="M3.5 19c.5-3 2.3-4.5 5.5-4.5 2 0 3.5.7 4.4 2" /><path d="M16 8h5m-2.5-2.5v5" /></svg>;
}

export function ReducedCommissionIcon(props: BenefitIconProps) {
  return <svg {...iconProps} {...props}><circle cx="12" cy="12" r="8.5" /><path d="M15.5 8.5c-.7-.8-1.7-1.2-3.1-1.2-1.5 0-2.6.8-2.6 1.9 0 3 5.2 1.3 5.2 4.3 0 1.2-1.2 2.1-2.9 2.1-1.4 0-2.6-.5-3.4-1.4M12 5.5v13" /></svg>;
}

export function HigherOrderValueIcon(props: BenefitIconProps) {
  return <svg {...iconProps} {...props}><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2m-3 4v5m-2.5-2.5h5" /></svg>;
}

export function FasterOperationsIcon(props: BenefitIconProps) {
  return <svg {...iconProps} {...props}><path d="M3 14h12V7H7l-4 4v3Zm12 0h3l3-3v-2h-6" /><circle cx="7" cy="16.5" r="2" /><circle cx="18" cy="16.5" r="2" /><path d="M5 5H2m4-2H3" /></svg>;
}

export function RepeatOrdersIcon(props: BenefitIconProps) {
  return <svg {...iconProps} {...props}><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.5 9a7 7 0 0 1 11.8-2L20 9M4 15l2.7 2a7 7 0 0 0 11.8-2" /></svg>;
}

export function ScaleSpaceIcon(props: BenefitIconProps) {
  return <svg {...iconProps} {...props}><path d="M4 20v-5h4v5m4 0V10h4v10m4 0V5h4v15" /><path d="m4 8 5-4 4 2 6-4m-3 0h3v3" /></svg>;
}

export const foodBenefitIcons: Record<string, string | IconComponent> = {
  'Direct Client Contact': '/images/industries/food-delivery/benefits/direct-client-contact.svg',
  'Reduced Commission Expenses': '/images/industries/food-delivery/benefits/reduced-commission-expenses.svg',
  'Higher Order Value': '/images/industries/food-delivery/benefits/higher-order-value.svg',
  'Smoother, Faster Operations': '/images/industries/food-delivery/benefits/smoother-faster-operations.svg',
  'Repeated Orders': '/images/industries/food-delivery/benefits/repeated-orders.svg',
  'Scale Space': '/images/industries/food-delivery/benefits/scale-space.svg',
};
