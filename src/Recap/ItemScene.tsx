import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { RecapItem } from "../schemas";
import { badgeColor, theme } from "../theme";
import { AnimatedNumber } from "../shared/AnimatedNumber";

interface Props {
  item: RecapItem;
  index: number;
  total: number;
}

export const ItemScene: React.FC<Props> = ({ item, index, total }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  const accent = badgeColor(item.badgeColor);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 60,
          right: 80,
          fontFamily: theme.fonts.mono,
          fontSize: 24,
          color: theme.colors.muted,
          letterSpacing: 2,
        }}
      >
        {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          maxWidth: 1400,
          textAlign: "center",
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
        }}
      >
        {item.label && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 24px",
              backgroundColor: `${accent}26`,
              border: `2px solid ${accent}`,
              borderRadius: theme.radius.pill,
              fontFamily: theme.fonts.body,
              fontSize: 28,
              fontWeight: 600,
              color: accent,
              textTransform: "uppercase",
              letterSpacing: 2,
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: accent,
              }}
            />
            {item.label}
          </div>
        )}

        <div
          style={{
            fontFamily: theme.fonts.heading,
            fontSize: 88,
            fontWeight: 700,
            color: theme.colors.light,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          {item.headline}
        </div>

        {item.stat && item.stat.before !== undefined && item.stat.after !== undefined && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
              fontFamily: theme.fonts.mono,
            }}
          >
            <div
              style={{
                fontSize: 56,
                color: theme.colors.muted,
                textDecoration: "line-through",
                textDecorationColor: theme.colors.danger,
              }}
            >
              {item.stat.prefix ?? ""}
              {item.stat.before.toFixed(item.stat.decimals ?? 0)}
              {item.stat.suffix ?? ""}
            </div>
            <div style={{ fontSize: 28, color: theme.colors.muted }}>→</div>
            <AnimatedNumber
              from={item.stat.before}
              to={item.stat.after}
              prefix={item.stat.prefix}
              suffix={item.stat.suffix}
              decimals={item.stat.decimals ?? 0}
              fontSize={96}
              color={accent}
            />
          </div>
        )}

        {item.stat && item.stat.value !== undefined && (
          <AnimatedNumber
            to={item.stat.value}
            prefix={item.stat.prefix}
            suffix={item.stat.suffix}
            decimals={item.stat.decimals ?? 0}
            color={accent}
          />
        )}

        {item.detail && (
          <div
            style={{
              fontFamily: theme.fonts.body,
              fontSize: 32,
              color: theme.colors.muted,
              maxWidth: 1100,
            }}
          >
            {item.detail}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
