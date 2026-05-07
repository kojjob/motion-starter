import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

interface Props {
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delaySeconds?: number;
  durationSeconds?: number;
  fontSize?: number;
  color?: string;
}

export const AnimatedNumber: React.FC<Props> = ({
  from = 0,
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
  delaySeconds = 0.4,
  durationSeconds = 1.0,
  fontSize = 120,
  color = theme.colors.light,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const start = fps * delaySeconds;
  const end = start + fps * durationSeconds;

  const current = interpolate(frame, [start, end], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <span
      style={{
        fontFamily: theme.fonts.mono,
        fontSize,
        fontWeight: 700,
        color,
        letterSpacing: -2,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {prefix}
      {current.toFixed(decimals)}
      {suffix}
    </span>
  );
};
