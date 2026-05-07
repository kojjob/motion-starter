import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StatRevealData } from "../schemas";
import { theme } from "../theme";
import { AnimatedNumber } from "../shared/AnimatedNumber";
import { CtaCard } from "../shared/CtaCard";

export const StatReveal: React.FC<StatRevealData> = ({
  hook,
  stat,
  context,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const hookEnter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const contextEnter = spring({
    frame: frame - fps * 1.8,
    fps,
    config: { damping: 14, stiffness: 90 },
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
          opacity: hookEnter,
          transform: `translateY(${interpolate(hookEnter, [0, 1], [20, 0])}px)`,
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
          opacity: contextEnter,
          transform: `translateY(${interpolate(contextEnter, [0, 1], [20, 0])}px)`,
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
