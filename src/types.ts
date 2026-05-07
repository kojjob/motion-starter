export type BadgeColor = "brand" | "success" | "danger" | "warning" | "muted";

export interface Stat {
  value?: number;
  before?: number;
  after?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export interface RecapItem {
  label?: string;
  badgeColor?: BadgeColor;
  headline: string;
  detail?: string;
  stat?: Stat;
}

// Top-level composition prop types are intersected with `Record<string, unknown>`
// so Remotion's <Composition> accepts them. Components retain strict typing
// on the named fields.
export type RecapData = {
  subtitle?: string;
  title: string;
  items: RecapItem[];
} & Record<string, unknown>;

export type StatRevealData = {
  hook: string;
  stat: Stat;
  context: string;
} & Record<string, unknown>;

export interface ComparisonSide {
  label: string;
  description: string;
}

export type ComparisonData = {
  title: string;
  before: ComparisonSide;
  after: ComparisonSide;
  conclusion?: string;
} & Record<string, unknown>;

export type TitleCardData = {
  eyebrow?: string;
  title: string;
  attribution?: string;
} & Record<string, unknown>;

export interface Branding {
  name: string;
  tagline: string;
  ctaUrl: string;
  ctaLabel: string | null;
  colors: {
    bg: string;
    surface: string;
    brand: string;
    brandDark: string;
    light: string;
    muted: string;
    success: string;
    danger: string;
    warning: string;
  };
  fonts: {
    heading: string;
    body: string;
    mono: string;
  };
  radius: {
    box: number;
    pill: number;
  };
}
