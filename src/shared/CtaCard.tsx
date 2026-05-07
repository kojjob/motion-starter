import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ctaText, theme } from "../theme";

interface Props {
  delaySeconds?: number;
  label?: string;
}

export const CtaCard: React.FC<Props> = ({ delaySeconds = 0, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - delaySeconds * fps,
    fps,
    config: { damping: 14, stiffness: 100 },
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
        opacity: enter,
        transform: `scale(${interpolate(enter, [0, 1], [0.8, 1])})`,
      }}
    >
      {label ?? ctaText()}
    </div>
  );
};
