import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { RecapData } from "../schemas";
import { theme } from "../theme";
import { TitleScene } from "./TitleScene";
import { ItemScene } from "./ItemScene";
import { CtaScene } from "./CtaScene";

const FPS = 30;
const sec = (s: number) => Math.round(s * FPS);

// Per-section durations (seconds) — see calculateRecapDuration in Root.tsx.
export const RECAP_TITLE_SEC = 3;
export const RECAP_ITEM_SEC = 5;
export const RECAP_CTA_SEC = 5;

export const Recap: React.FC<RecapData> = ({ subtitle, title, items }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <Series>
        <Series.Sequence durationInFrames={sec(RECAP_TITLE_SEC)}>
          <TitleScene title={title} subtitle={subtitle} />
        </Series.Sequence>

        {items.map((item, i) => (
          <Series.Sequence
            key={`${item.headline}-${i}`}
            durationInFrames={sec(RECAP_ITEM_SEC)}
          >
            <ItemScene item={item} index={i + 1} total={items.length} />
          </Series.Sequence>
        ))}

        <Series.Sequence durationInFrames={sec(RECAP_CTA_SEC)}>
          <CtaScene />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
