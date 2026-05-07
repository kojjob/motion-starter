import React from "react";
import { Composition } from "remotion";

import {
  Recap,
  RECAP_TITLE_SEC,
  RECAP_ITEM_SEC,
  RECAP_CTA_SEC,
  RECAP_TRANSITION_FRAMES,
} from "./Recap/Composition";
import { StatReveal } from "./StatReveal/Composition";
import { Comparison } from "./Comparison/Composition";
import { TitleCard } from "./TitleCard/Composition";

import recapSample from "../data/recap.sample.json";
import statSample from "../data/stat.sample.json";
import comparisonSample from "../data/comparison.sample.json";
import titleSample from "../data/title.sample.json";

import {
  ComparisonDataSchema,
  RecapData,
  RecapDataSchema,
  StatRevealDataSchema,
  TitleCardDataSchema,
} from "./schemas";

// Each sample JSON is parsed through its schema at module load. A malformed
// sample fails the build/test/render LOUDLY here instead of producing a
// blank frame at render time. This is the runtime safety promise of moving
// to Zod.
const recapDefaults = RecapDataSchema.parse(recapSample);
const statDefaults = StatRevealDataSchema.parse(statSample);
const comparisonDefaults = ComparisonDataSchema.parse(comparisonSample);
const titleDefaults = TitleCardDataSchema.parse(titleSample);

const FPS = 30;

const aspects = [
  { suffix: "horizontal", width: 1920, height: 1080 },
  { suffix: "vertical", width: 1080, height: 1920 },
] as const;

const recapDuration = (data: RecapData): number => {
  const sequenceFrames =
    (RECAP_TITLE_SEC + data.items.length * RECAP_ITEM_SEC + RECAP_CTA_SEC) *
    FPS;
  // Cross-fades overlap the boundary between consecutive sequences,
  // so total visible duration is shorter by (numTransitions) frames.
  // numTransitions = title→item1 + item↔item × (items-1) + lastItem→cta
  //                 = items.length + 1
  const transitionFrames = (data.items.length + 1) * RECAP_TRANSITION_FRAMES;
  return Math.round(sequenceFrames - transitionFrames);
};

export const Root: React.FC = () => {
  return (
    <>
      {aspects.map((a) => (
        <Composition
          key={`Recap-${a.suffix}`}
          id={`Recap-${a.suffix}`}
          component={Recap}
          schema={RecapDataSchema}
          fps={FPS}
          width={a.width}
          height={a.height}
          defaultProps={recapDefaults}
          durationInFrames={recapDuration(recapDefaults)}
          calculateMetadata={async ({ props }) => ({
            durationInFrames: recapDuration(props),
          })}
        />
      ))}

      {aspects.map((a) => (
        <Composition
          key={`StatReveal-${a.suffix}`}
          id={`StatReveal-${a.suffix}`}
          component={StatReveal}
          schema={StatRevealDataSchema}
          fps={FPS}
          width={a.width}
          height={a.height}
          durationInFrames={FPS * 12}
          defaultProps={statDefaults}
        />
      ))}

      {aspects.map((a) => (
        <Composition
          key={`Comparison-${a.suffix}`}
          id={`Comparison-${a.suffix}`}
          component={Comparison}
          schema={ComparisonDataSchema}
          fps={FPS}
          width={a.width}
          height={a.height}
          durationInFrames={FPS * 15}
          defaultProps={comparisonDefaults}
        />
      ))}

      {aspects.map((a) => (
        <Composition
          key={`TitleCard-${a.suffix}`}
          id={`TitleCard-${a.suffix}`}
          component={TitleCard}
          schema={TitleCardDataSchema}
          fps={FPS}
          width={a.width}
          height={a.height}
          durationInFrames={FPS * 8}
          defaultProps={titleDefaults}
        />
      ))}
    </>
  );
};
