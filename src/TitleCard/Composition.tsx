import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TitleCardData } from "../schemas";
import { theme } from "../theme";

export const TitleCard: React.FC<TitleCardData> = ({
  eyebrow,
  title,
  attribution,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eyebrowEnter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });
  const titleEnter = spring({
    frame: frame - fps * 0.4,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const attributionEnter = spring({
    frame: frame - fps * 1.4,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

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
      {eyebrow && (
        <div
          style={{
            fontFamily: theme.fonts.body,
            fontSize: 28,
            color: theme.colors.brand,
            textTransform: "uppercase",
            letterSpacing: 6,
            opacity: eyebrowEnter,
            transform: `translateY(${interpolate(eyebrowEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          {eyebrow}
        </div>
      )}

      <div
        style={{
          fontFamily: theme.fonts.heading,
          fontSize: 120,
          fontWeight: 700,
          color: theme.colors.light,
          letterSpacing: -3,
          lineHeight: 1.05,
          maxWidth: 1500,
          opacity: titleEnter,
          transform: `translateY(${interpolate(titleEnter, [0, 1], [40, 0])}px)`,
        }}
      >
        {title}
      </div>

      {attribution && (
        <div
          style={{
            fontFamily: theme.fonts.body,
            fontSize: 36,
            color: theme.colors.muted,
            opacity: attributionEnter,
            transform: `translateY(${interpolate(attributionEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          {attribution}
        </div>
      )}
    </AbsoluteFill>
  );
};
