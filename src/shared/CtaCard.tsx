import React from "react";
import { ctaText, theme } from "../theme";
import { useEnter } from "./motion";

interface Props {
  delaySeconds?: number;
  label?: string;
}

export const CtaCard: React.FC<Props> = ({ delaySeconds = 0, label }) => {
  const enter = useEnter({
    preset: "scaleIn",
    delaySeconds,
    springPreset: "firm",
  });

  return (
    <div
      style={{
        fontFamily: theme.fonts.mono,
        fontSize: 48,
        fontWeight: 600,
        color: theme.colors.bg,
        backgroundColor: theme.colors.brand,
        padding: "20px 48px",
        borderRadius: theme.radius.box,
        ...enter,
      }}
    >
      {label ?? ctaText()}
    </div>
  );
};
