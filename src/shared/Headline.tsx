import React, { CSSProperties, ReactNode } from "react";
import { theme } from "../theme";
import { useEnter } from "./motion";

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
  const enter = useEnter({ preset: "fadeUp", delaySeconds, distance: 40 });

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
        ...enter,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
