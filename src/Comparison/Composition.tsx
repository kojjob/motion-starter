import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ComparisonData } from "../schemas";
import { theme } from "../theme";
import { Headline } from "../shared/Headline";
import { CtaCard } from "../shared/CtaCard";

interface SideProps {
  label: string;
  description: string;
  accent: string;
  delaySeconds: number;
}

const Side: React.FC<SideProps> = ({
  label,
  description,
  accent,
  delaySeconds,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - delaySeconds * fps,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: theme.colors.surface,
        border: `2px solid ${accent}`,
        borderRadius: theme.radius.box,
        padding: 48,
        display: "flex",
        flexDirection: "column",
        gap: 24,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`,
      }}
    >
      <div
        style={{
          fontFamily: theme.fonts.body,
          fontSize: 28,
          fontWeight: 600,
          color: accent,
          textTransform: "uppercase",
          letterSpacing: 3,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: theme.fonts.heading,
          fontSize: 44,
          fontWeight: 600,
          color: theme.colors.light,
          lineHeight: 1.2,
        }}
      >
        {description}
      </div>
    </div>
  );
};

export const Comparison: React.FC<ComparisonData> = ({
  title,
  before,
  after,
  conclusion,
}) => {
  const { durationInFrames, fps } = useVideoConfig();
  const ctaDelay = conclusion ? (durationInFrames - fps * 2.5) / fps : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.bg,
        padding: 80,
        flexDirection: "column",
        gap: 48,
      }}
    >
      <Headline size={80}>{title}</Headline>

      <div
        style={{
          flex: 1,
          display: "flex",
          gap: 32,
          alignItems: "stretch",
        }}
      >
        <Side
          label={before.label}
          description={before.description}
          accent={theme.colors.danger}
          delaySeconds={0.4}
        />
        <Side
          label={after.label}
          description={after.description}
          accent={theme.colors.success}
          delaySeconds={1.2}
        />
      </div>

      {conclusion && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 32,
          }}
        >
          <Headline size={48} delaySeconds={2.4}>
            {conclusion}
          </Headline>
          <CtaCard delaySeconds={ctaDelay} />
        </div>
      )}
    </AbsoluteFill>
  );
};
