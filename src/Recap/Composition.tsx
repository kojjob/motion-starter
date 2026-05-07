import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { RecapData } from "../schemas";
import { theme } from "../theme";
import { TitleScene } from "./TitleScene";
import { ItemScene } from "./ItemScene";
import { CtaScene } from "./CtaScene";

const FPS = 30;
const sec = (s: number) => Math.round(s * FPS);

// Per-section durations (seconds) — Root.tsx uses these to compute
// the composition's total durationInFrames via calculateMetadata.
export const RECAP_TITLE_SEC = 3;
export const RECAP_ITEM_SEC = 5;
export const RECAP_CTA_SEC = 5;
// Cross-fade between consecutive sequences. Total composition length is
// shortened by (numSequences - 1) * this. ~0.4s at 30fps.
export const RECAP_TRANSITION_FRAMES = 12;

const transitionTiming = () =>
  springTiming({
    durationInFrames: RECAP_TRANSITION_FRAMES,
    config: { damping: 200 },
  });

export const Recap: React.FC<RecapData> = ({ subtitle, title, items }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={sec(RECAP_TITLE_SEC)}>
          <TitleScene title={title} subtitle={subtitle} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming()}
        />

        {items.flatMap((item, i) => {
          const seq = (
            <TransitionSeries.Sequence
              key={`item-${i}`}
              durationInFrames={sec(RECAP_ITEM_SEC)}
            >
              <ItemScene item={item} index={i + 1} total={items.length} />
            </TransitionSeries.Sequence>
          );
          if (i === items.length - 1) return [seq];
          return [
            seq,
            <TransitionSeries.Transition
              key={`trans-${i}`}
              presentation={fade()}
              timing={transitionTiming()}
            />,
          ];
        })}

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming()}
        />

        <TransitionSeries.Sequence durationInFrames={sec(RECAP_CTA_SEC)}>
          <CtaScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
