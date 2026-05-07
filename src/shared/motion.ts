import { CSSProperties } from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

// ============================================================================
// Spring presets — pre-tuned damping/stiffness combinations.
// Pick one by name instead of fiddling with numbers per scene.
// ============================================================================

export const SPRINGS = {
  /** Slow, restful arrival. Good for big reveals where motion should feel calm. */
  gentle: { damping: 20, stiffness: 80 },
  /** Visible overshoot, energetic. Use sparingly for emphasis. */
  bouncy: { damping: 8, stiffness: 110 },
  /** Snappy, no overshoot. Good for UI-like elements (CTAs, badges). */
  firm: { damping: 18, stiffness: 140 },
  /** Default — natural ease, light overshoot. The "right answer" 80% of the time. */
  soft: { damping: 14, stiffness: 90 },
} as const;

export type SpringPreset = keyof typeof SPRINGS;

// ============================================================================
// Entrance presets — opacity + transform combinations expressed as a function
// of a 0-to-1 progress value. The progress is typically driven by a spring,
// but is decoupled so these are pure and unit-testable.
// ============================================================================

export type EnterPreset =
  | "fadeUp"
  | "fadeDown"
  | "fadeIn"
  | "scaleIn"
  | "slideRight"
  | "slideLeft"
  | "bounce";

const lerp = (t: number, from: number, to: number): number =>
  from + (to - from) * t;

/**
 * Given a 0-1 progress value and a named preset, return the CSS to apply.
 * Pure function — no React, no Remotion. Easy to unit-test.
 */
export const enterStyle = (
  progress: number,
  preset: EnterPreset,
  distance = 40,
): CSSProperties => {
  switch (preset) {
    case "fadeUp":
      return {
        opacity: progress,
        transform: `translateY(${lerp(progress, distance, 0)}px)`,
      };
    case "fadeDown":
      return {
        opacity: progress,
        transform: `translateY(${lerp(progress, -distance, 0)}px)`,
      };
    case "fadeIn":
      return { opacity: progress };
    case "scaleIn":
      return {
        opacity: progress,
        transform: `scale(${lerp(progress, 0.85, 1)})`,
      };
    case "slideRight":
      return {
        opacity: progress,
        transform: `translateX(${lerp(progress, -distance, 0)}px)`,
      };
    case "slideLeft":
      return {
        opacity: progress,
        transform: `translateX(${lerp(progress, distance, 0)}px)`,
      };
    case "bounce":
      return {
        opacity: progress,
        transform: `scale(${lerp(progress, 0.5, 1)})`,
      };
  }
};

// ============================================================================
// React hook — composes Remotion's spring with a named preset to produce
// the animated CSSProperties for a given frame.
// ============================================================================

interface UseEnterOptions {
  preset?: EnterPreset;
  delaySeconds?: number;
  springPreset?: SpringPreset;
  /** Translate distance for fadeUp/fadeDown/slideLeft/slideRight, in px. */
  distance?: number;
}

/**
 * `useEnter` — returns CSSProperties for an animated entrance, driven by
 * a spring keyed to the current frame.
 *
 *     const enter = useEnter({ preset: "fadeUp", delaySeconds: 0.4 });
 *     return <div style={enter}>Hello</div>;
 */
export const useEnter = (options: UseEnterOptions = {}): CSSProperties => {
  const {
    preset = "fadeUp",
    delaySeconds = 0,
    springPreset = "soft",
    distance = 40,
  } = options;

  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delaySeconds * fps,
    fps,
    config: SPRINGS[springPreset],
  });

  return enterStyle(progress, preset, distance);
};
