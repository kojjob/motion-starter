import branding from "../branding.json";
import { BadgeColor, BrandingSchema } from "./schemas";

// Validate branding.json against BrandingSchema at module load.
// A malformed branding.json fails LOUDLY here instead of silently
// breaking a render with a missing-color reference deep in a component.
export const theme = BrandingSchema.parse(branding);

export const badgeColor = (key: BadgeColor | undefined): string => {
  switch (key) {
    case "success":
      return theme.colors.success;
    case "danger":
      return theme.colors.danger;
    case "warning":
      return theme.colors.warning;
    case "muted":
      return theme.colors.muted;
    case "brand":
    default:
      return theme.colors.brand;
  }
};

export const ctaText = (): string => theme.ctaLabel ?? theme.ctaUrl;
