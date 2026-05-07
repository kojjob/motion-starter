import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";

interface Props {
  title: string;
  subtitle?: string;
}

export const TitleScene: React.FC<Props> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
        flexDirection: "column",
        padding: 80,
        textAlign: "center",
      }}
    >
      {subtitle && (
        <div
          style={{
            fontFamily: theme.fonts.body,
            fontSize: 28,
            color: theme.colors.muted,
            textTransform: "uppercase",
            letterSpacing: 4,
            opacity: enter,
            transform: `translateY(${interpolate(enter, [0, 1], [20, 0])}px)`,
          }}
        >
          {subtitle}
        </div>
      )}
      <div
        style={{
          fontFamily: theme.fonts.heading,
          fontSize: 110,
          fontWeight: 700,
          color: theme.colors.light,
          letterSpacing: -3,
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`,
        }}
      >
        {title}
      </div>
    </AbsoluteFill>
  );
};
