import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";
import { useEnter } from "../shared/motion";

interface Props {
  title: string;
  subtitle?: string;
}

export const TitleScene: React.FC<Props> = ({ title, subtitle }) => {
  const subtitleEnter = useEnter({ preset: "fadeUp", distance: 20 });
  const titleEnter = useEnter({ preset: "fadeUp", distance: 40 });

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
            ...subtitleEnter,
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
          ...titleEnter,
        }}
      >
        {title}
      </div>
    </AbsoluteFill>
  );
};
