import branding from "../branding.json";
import { BadgeColor, Branding } from "./types";

export const theme = branding as Branding;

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
