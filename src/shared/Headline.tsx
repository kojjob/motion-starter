import React, { CSSProperties, ReactNode } from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";

interface Props {
  children: ReactNode;
  size?: number;
  delaySeconds?: number;
  color?: string;
  style?: CSSProperties;
}

export const Headline: React.FC<Props> = ({
  children,
  size = 110,
  delaySeconds = 0,
  color = theme.colors.light,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - delaySeconds * fps,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  return (
    <div
      style={{
        fontFamily: theme.fonts.heading,
        fontSize: size,
        fontWeight: 700,
        color,
        letterSpacing: -3,
        textAlign: "center",
        lineHeight: 1.05,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
