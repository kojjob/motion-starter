import React from "react";
import { Composition } from "remotion";

import {
  Recap,
  RECAP_TITLE_SEC,
  RECAP_ITEM_SEC,
  RECAP_CTA_SEC,
} from "./Recap/Composition";
import { StatReveal } from "./StatReveal/Composition";
import { Comparison } from "./Comparison/Composition";
import { TitleCard } from "./TitleCard/Composition";

import recapSample from "../data/recap.sample.json";
import statSample from "../data/stat.sample.json";
import comparisonSample from "../data/comparison.sample.json";
import titleSample from "../data/title.sample.json";

import {
  ComparisonData,
  RecapData,
  StatRevealData,
  TitleCardData,
} from "./types";

const FPS = 30;

const aspects = [
  { suffix: "horizontal", width: 1920, height: 1080 },
  { suffix: "vertical", width: 1080, height: 1920 },
] as const;

const recapDuration = (data: RecapData): number => {
  const seconds =
    RECAP_TITLE_SEC + data.items.length * RECAP_ITEM_SEC + RECAP_CTA_SEC;
  return Math.round(seconds * FPS);
};

export const Root: React.FC = () => {
  return (
    <>
      {aspects.map((a) => (
        <Composition
          key={`Recap-${a.suffix}`}
          id={`Recap-${a.suffix}`}
          component={Recap}
          fps={FPS}
          width={a.width}
          height={a.height}
          defaultProps={recapSample as RecapData}
          durationInFrames={recapDuration(recapSample as RecapData)}
          calculateMetadata={async ({ props }) => ({
            durationInFrames: recapDuration(props as RecapData),
          })}
        />
      ))}

      {aspects.map((a) => (
        <Composition
          key={`StatReveal-${a.suffix}`}
          id={`StatReveal-${a.suffix}`}
          component={StatReveal}
          fps={FPS}
          width={a.width}
          height={a.height}
          durationInFrames={FPS * 12}
          defaultProps={statSample as StatRevealData}
        />
      ))}

      {aspects.map((a) => (
        <Composition
          key={`Comparison-${a.suffix}`}
          id={`Comparison-${a.suffix}`}
          component={Comparison}
          fps={FPS}
          width={a.width}
          height={a.height}
          durationInFrames={FPS * 15}
          defaultProps={comparisonSample as ComparisonData}
        />
      ))}

      {aspects.map((a) => (
        <Composition
          key={`TitleCard-${a.suffix}`}
          id={`TitleCard-${a.suffix}`}
          component={TitleCard}
          fps={FPS}
          width={a.width}
          height={a.height}
          durationInFrames={FPS * 8}
          defaultProps={titleSample as TitleCardData}
        />
      ))}
    </>
  );
};
