export type ProjectPaletteColor = {
  hex: string;
  text?: 'light' | 'dark';
};

export type ProjectPalette = {
  fontName?: string;
  fontWeights?: string[];
  colors: ProjectPaletteColor[];
};

const palette = (
  primary: string,
  secondary: string,
  accent: string,
  dark: string,
  muted: string,
  soft: string,
  extras: [string, string] = ['#F5F5F5', '#FFFFFF'],
): ProjectPaletteColor[] => [
  { hex: primary },
  { hex: soft, text: 'dark' },
  { hex: dark },
  { hex: accent },
  { hex: '#000000' },
  { hex: muted },
  { hex: extras[0], text: 'dark' },
  { hex: extras[1], text: 'dark' },
];

/** Unique color palettes for each portfolio case study page. */
export const projectPalettes: Record<string, ProjectPalette> = {
  // Core
  veezpay: { colors: palette('#1B6EF3', '#E8F1FF', '#00C2A8', '#0B1E36', '#7A8AA0', '#EAF2FF') },
  'bhagwant-university': { colors: palette('#8B1E3F', '#F7E9EE', '#C9A227', '#1F1320', '#8E7A82', '#F8F1F4') },
  boomflix: { colors: palette('#E50914', '#2A2A2A', '#F5C518', '#0A0A0A', '#9A9A9A', '#EDEDED') },
  caresyspro: { colors: palette('#0F9B8E', '#E6F7F5', '#2F6FED', '#0C2A2A', '#6F8B88', '#F0FAF9') },
  payloop: { colors: palette('#6C2BD9', '#F1E9FF', '#FF7A59', '#1A1030', '#8A7AA8', '#F7F2FF') },
  tovride: { colors: palette('#0B63CE', '#E7F1FF', '#FF8A00', '#0E1B2E', '#7E90A8', '#F2F7FF') },
  supa: { colors: palette('#111827', '#EEF2FF', '#4F46E5', '#0B1220', '#6B7280', '#F8FAFC') },
  jcchaudary: { colors: palette('#B45309', '#FFF7ED', '#0F766E', '#1C1917', '#A8A29E', '#FFFBEB') },
  circo: { colors: palette('#DB2777', '#FDF2F8', '#7C3AED', '#190A14', '#9D7488', '#FFF1F7') },
  'erp-system': { colors: palette('#1D4ED8', '#DBEAFE', '#059669', '#0F172A', '#64748B', '#F1F5F9') },
  loanly: { colors: palette('#0E7490', '#ECFEFF', '#F59E0B', '#083344', '#67808A', '#F0FDFF') },

  // Added
  fitsphere: { colors: palette('#16A34A', '#DCFCE7', '#2563EB', '#052E16', '#6B8F78', '#F0FDF4') },
  flixv: { colors: palette('#7C3AED', '#EDE9FE', '#F43F5E', '#1E1033', '#8B7AA8', '#F5F3FF') },
  'clip-vibe': { colors: palette('#EC4899', '#FCE7F3', '#06B6D4', '#2A0A1A', '#A07890', '#FFF1F7') },
  'edu-vanta': { colors: palette('#2563EB', '#DBEAFE', '#F59E0B', '#0F1C3D', '#7B8BAD', '#EFF6FF') },
  'trip-nexa': { colors: palette('#0284C7', '#E0F2FE', '#EA580C', '#0C2740', '#6F8FA8', '#F0F9FF') },
  stayops: { colors: palette('#0F766E', '#CCFBF1', '#D97706', '#042F2E', '#6F8F8A', '#F0FDFA') },
  'estate-pro': { colors: palette('#1E40AF', '#DBEAFE', '#B45309', '#0B1638', '#7A879F', '#EFF6FF') },
  dineora: { colors: palette('#DC2626', '#FEE2E2', '#F59E0B', '#2A0A0A', '#A07878', '#FEF2F2') },

  // Batch
  'yuva-astro': { colors: palette('#7E22CE', '#F3E8FF', '#F59E0B', '#2E1065', '#8F7AA8', '#FAF5FF') },
  tanaabaana: { colors: palette('#9A3412', '#FFEDD5', '#0EA5E9', '#1C0A05', '#A08070', '#FFF7ED') },
  mediora: { colors: palette('#0891B2', '#CFFAFE', '#22C55E', '#083344', '#6F8F98', '#ECFEFF') },
  zagoduhealth: { colors: palette('#0D9488', '#CCFBF1', '#2563EB', '#042F2E', '#6F8F8A', '#F0FDFA') },
  ebook: { colors: palette('#92400E', '#FEF3C7', '#1D4ED8', '#1C1008', '#8F7A60', '#FFFBEB') },
  weedo: { colors: palette('#65A30D', '#ECFCCB', '#0284C7', '#1A2E05', '#7F8F68', '#F7FEE7') },
  allyhealth: { colors: palette('#0284C7', '#E0F2FE', '#14B8A6', '#0C2740', '#6F8FA8', '#F0F9FF') },
  wakaride: { colors: palette('#1D4ED8', '#DBEAFE', '#F97316', '#0B1638', '#7A879F', '#EFF6FF') },
  biftech: { colors: palette('#4F46E5', '#E0E7FF', '#06B6D4', '#1E1B4B', '#7C7FA8', '#EEF2FF') },
  davypay: { colors: palette('#0369A1', '#E0F2FE', '#10B981', '#0C1E33', '#6F8798', '#F0F9FF') },

  // Continued
  'ebba-tube': { colors: palette('#B91C1C', '#FEE2E2', '#111827', '#2A0A0A', '#A07878', '#FEF2F2') },
  telemedicine: { colors: palette('#0EA5E9', '#E0F2FE', '#22C55E', '#0C2740', '#6F8FA8', '#F0F9FF') },
  'fantasy-hangama': { colors: palette('#7C3AED', '#EDE9FE', '#F59E0B', '#1E1033', '#8B7AA8', '#F5F3FF') },
  '1rfm': { colors: palette('#EA580C', '#FFEDD5', '#0F172A', '#2A1205', '#A08070', '#FFF7ED') },
  mycoach: { colors: palette('#059669', '#D1FAE5', '#2563EB', '#052E1C', '#6B8F80', '#ECFDF5') },

  // More
  fixdost: { colors: palette('#F59E0B', '#FEF3C7', '#0F766E', '#1C1405', '#8F8060', '#FFFBEB') },
  connectly: { colors: palette('#E11D48', '#FFE4E6', '#7C3AED', '#2A0A14', '#A07888', '#FFF1F2') },
  'jyotira-ai': { colors: palette('#6D28D9', '#EDE9FE', '#FBBF24', '#1E1033', '#8B7AA8', '#F5F3FF') },
  tuneora: { colors: palette('#DB2777', '#FCE7F3', '#8B5CF6', '#2A0A1A', '#A07890', '#FDF2F8') },
  'dish-nexa': { colors: palette('#EA580C', '#FFEDD5', '#16A34A', '#2A1205', '#A08070', '#FFF7ED') },
  laundexa: { colors: palette('#06B6D4', '#CFFAFE', '#6366F1', '#083344', '#6F8F98', '#ECFEFF') },
  'ship-nexa': { colors: palette('#1E3A8A', '#DBEAFE', '#F97316', '#0B1638', '#7A879F', '#EFF6FF') },
  'penny-pilot': { colors: palette('#15803D', '#DCFCE7', '#0EA5E9', '#052E16', '#6B8F78', '#F0FDF4') },
  habitora: { colors: palette('#8B5CF6', '#EDE9FE', '#10B981', '#1E1033', '#8B7AA8', '#F5F3FF') },
  aimora: { colors: palette('#2563EB', '#DBEAFE', '#F43F5E', '#0F1C3D', '#7B8BAD', '#EFF6FF') },
  'nipun-path': { colors: palette('#CA8A04', '#FEF9C3', '#1D4ED8', '#1C1405', '#8F8060', '#FEFCE8') },
  'pod-loom': { colors: palette('#7C2D12', '#FFEDD5', '#7C3AED', '#1C0A05', '#A08070', '#FFF7ED') },
  'le-gazin': { colors: palette('#C2410C', '#FFEDD5', '#0F766E', '#2A1205', '#A08070', '#FFF7ED') },
  restrova: { colors: palette('#B91C1C', '#FEE2E2', '#D97706', '#2A0A0A', '#A07878', '#FEF2F2') },
  'parth-remedies': { colors: palette('#047857', '#D1FAE5', '#0284C7', '#052E1C', '#6B8F80', '#ECFDF5') },
  'med-harmony': { colors: palette('#0F766E', '#CCFBF1', '#4F46E5', '#042F2E', '#6F8F8A', '#F0FDFA') },
  'premsetu-dating-app': { colors: palette('#BE185D', '#FCE7F3', '#7C3AED', '#2A0A1A', '#A07890', '#FDF2F8') },
  'dating-cloud': { colors: palette('#DB2777', '#FCE7F3', '#2563EB', '#2A0A1A', '#A07890', '#FFF1F7') },
  'balance-sheet-online': { colors: palette('#1D4ED8', '#DBEAFE', '#059669', '#0F172A', '#64748B', '#F1F5F9') },
  mediconnect: { colors: palette('#0891B2', '#CFFAFE', '#22C55E', '#083344', '#6F8F98', '#ECFEFF') },
  porter: { colors: palette('#1E40AF', '#DBEAFE', '#EA580C', '#0B1638', '#7A879F', '#EFF6FF') },
  astrobles: { colors: palette('#6B21A8', '#F3E8FF', '#F59E0B', '#2E1065', '#8F7AA8', '#FAF5FF') },
  'betiyan-by-cs': { colors: palette('#9D174D', '#FCE7F3', '#0F766E', '#2A0A1A', '#A07890', '#FDF2F8') },
  'ume-holidays': { colors: palette('#B45309', '#FFEDD5', '#0E7490', '#1C1008', '#A08070', '#FFF7ED') },
};

export function getProjectPalette(slug?: string): ProjectPalette | undefined {
  if (!slug) return undefined;
  return projectPalettes[slug];
}
