import { z } from "zod";

// ============================================================================
// Shared atoms
// ============================================================================

export const BadgeColorSchema = z.enum([
  "brand",
  "success",
  "danger",
  "warning",
  "muted",
]);

export const StatSchema = z.object({
  value: z.number().optional(),
  before: z.number().optional(),
  after: z.number().optional(),
  prefix: z.string().optional(),
  suffix: z.string().optional(),
  decimals: z.number().int().min(0).max(6).optional(),
});

// ============================================================================
// Recap — title + N items + cta
// ============================================================================

export const RecapItemSchema = z.object({
  label: z.string().optional(),
  badgeColor: BadgeColorSchema.optional(),
  headline: z.string().min(1, "headline cannot be empty"),
  detail: z.string().optional(),
  stat: StatSchema.optional(),
});

export const RecapDataSchema = z.object({
  subtitle: z.string().optional(),
  title: z.string().min(1, "title cannot be empty"),
  items: z
    .array(RecapItemSchema)
    .min(1, "Recap must have at least 1 item")
    .max(10, "Recap can have at most 10 items"),
});

// ============================================================================
// StatReveal — hook + big animated number + context
// ============================================================================

export const StatRevealDataSchema = z.object({
  hook: z.string().min(1, "hook cannot be empty"),
  stat: StatSchema,
  context: z.string().min(1, "context cannot be empty"),
});

// ============================================================================
// Comparison — before/after panels with optional conclusion
// ============================================================================

export const ComparisonSideSchema = z.object({
  label: z.string().min(1),
  description: z.string().min(1),
});

export const ComparisonDataSchema = z.object({
  title: z.string().min(1),
  before: ComparisonSideSchema,
  after: ComparisonSideSchema,
  conclusion: z.string().optional(),
});

// ============================================================================
// TitleCard — eyebrow + title + attribution
// ============================================================================

export const TitleCardDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.string().min(1, "title cannot be empty"),
  attribution: z.string().optional(),
});

// ============================================================================
// Branding — colors, fonts, name, CTA. Loaded from branding.json at
// module init time and validated against this schema (see src/theme.ts).
// ============================================================================

export const BrandingSchema = z.object({
  name: z.string().min(1),
  tagline: z.string(),
  ctaUrl: z.string().min(1),
  ctaLabel: z.string().nullable(),
  colors: z.object({
    bg: z.string(),
    surface: z.string(),
    brand: z.string(),
    brandDark: z.string(),
    light: z.string(),
    muted: z.string(),
    success: z.string(),
    danger: z.string(),
    warning: z.string(),
  }),
  fonts: z.object({
    heading: z.string(),
    body: z.string(),
    mono: z.string(),
  }),
  radius: z.object({
    box: z.number(),
    pill: z.number(),
  }),
});

// ============================================================================
// Inferred types — canonical types for component props throughout the app.
// Importing from here means types and runtime validation never drift.
// ============================================================================

export type BadgeColor = z.infer<typeof BadgeColorSchema>;
export type Stat = z.infer<typeof StatSchema>;
export type RecapItem = z.infer<typeof RecapItemSchema>;
export type RecapData = z.infer<typeof RecapDataSchema>;
export type StatRevealData = z.infer<typeof StatRevealDataSchema>;
export type ComparisonSide = z.infer<typeof ComparisonSideSchema>;
export type ComparisonData = z.infer<typeof ComparisonDataSchema>;
export type TitleCardData = z.infer<typeof TitleCardDataSchema>;
export type Branding = z.infer<typeof BrandingSchema>;
