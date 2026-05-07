import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";
import { Headline } from "../shared/Headline";
import { CtaCard } from "../shared/CtaCard";

export const CtaScene: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        gap: 48,
        flexDirection: "column",
        padding: 80,
      }}
    >
      <Headline>{theme.tagline}</Headline>
      <CtaCard delaySeconds={0.6} />
    </AbsoluteFill>
  );
};
