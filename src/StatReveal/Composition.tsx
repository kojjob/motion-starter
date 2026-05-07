import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { StatRevealData } from "../schemas";
import { theme } from "../theme";
import { AnimatedNumber } from "../shared/AnimatedNumber";
import { CtaCard } from "../shared/CtaCard";
import { useEnter } from "../shared/motion";

export const StatReveal: React.FC<StatRevealData> = ({
  hook,
  stat,
  context,
}) => {
  const { fps, durationInFrames } = useVideoConfig();

  const hookEnter = useEnter({ preset: "fadeUp", distance: 20 });
  const contextEnter = useEnter({
    preset: "fadeUp",
    delaySeconds: 1.8,
    distance: 20,
  });

  // CTA enters in the last ~3s.
  const ctaDelay = (durationInFrames - fps * 3) / fps;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.bg,
        justifyContent: "center",
        alignItems: "center",
        gap: 32,
        flexDirection: "column",
        padding: 80,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: theme.fonts.body,
          fontSize: 48,
          color: theme.colors.muted,
          ...hookEnter,
        }}
      >
        {hook}
      </div>

      <AnimatedNumber
        to={stat.value ?? stat.after ?? 0}
        from={0}
        prefix={stat.prefix}
        suffix={stat.suffix}
        decimals={stat.decimals ?? 0}
        fontSize={280}
        color={theme.colors.brand}
        delaySeconds={0.6}
        durationSeconds={1.2}
      />

      <div
        style={{
          fontFamily: theme.fonts.heading,
          fontSize: 56,
          fontWeight: 600,
          color: theme.colors.light,
          maxWidth: 1400,
          ...contextEnter,
        }}
      >
        {context}
      </div>

      <div style={{ marginTop: 32 }}>
        <CtaCard delaySeconds={ctaDelay} />
      </div>
    </AbsoluteFill>
  );
};
