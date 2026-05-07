import React from "react";
import { AbsoluteFill } from "remotion";
import { TitleCardData } from "../schemas";
import { theme } from "../theme";
import { useEnter } from "../shared/motion";

export const TitleCard: React.FC<TitleCardData> = ({
  eyebrow,
  title,
  attribution,
}) => {
  const eyebrowEnter = useEnter({ preset: "fadeUp", distance: 20 });
  const titleEnter = useEnter({
    preset: "fadeUp",
    delaySeconds: 0.4,
    distance: 40,
  });
  const attributionEnter = useEnter({
    preset: "fadeUp",
    delaySeconds: 1.4,
    distance: 20,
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
            ...eyebrowEnter,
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
          ...titleEnter,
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
            ...attributionEnter,
          }}
        >
          {attribution}
        </div>
      )}
    </AbsoluteFill>
  );
};
