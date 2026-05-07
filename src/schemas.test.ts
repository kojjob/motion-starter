import { describe, it, expect } from "vitest";

import {
  BadgeColorSchema,
  BrandingSchema,
  ComparisonDataSchema,
  RecapDataSchema,
  StatRevealDataSchema,
  StatSchema,
  TitleCardDataSchema,
} from "./schemas";

import branding from "../branding.json";
import comparisonSample from "../data/comparison.sample.json";
import recapSample from "../data/recap.sample.json";
import statSample from "../data/stat.sample.json";
import titleSample from "../data/title.sample.json";

describe("RecapDataSchema", () => {
  it("accepts the sample data", () => {
    expect(() => RecapDataSchema.parse(recapSample)).not.toThrow();
  });

  it("rejects missing title", () => {
    const result = RecapDataSchema.safeParse({
      items: [{ headline: "x" }],
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((i) => i.path.includes("title"))).toBe(
        true,
      );
    }
  });

  it("rejects empty items array", () => {
    const result = RecapDataSchema.safeParse({ title: "x", items: [] });
    expect(result.success).toBe(false);
  });

  it("rejects more than 10 items", () => {
    const items = Array(11).fill({ headline: "x" });
    const result = RecapDataSchema.safeParse({ title: "x", items });
    expect(result.success).toBe(false);
  });

  it("rejects empty headline within an item", () => {
    const result = RecapDataSchema.safeParse({
      title: "x",
      items: [{ headline: "" }],
    });
    expect(result.success).toBe(false);
  });

  it("rejects unknown badgeColor", () => {
    const result = RecapDataSchema.safeParse({
      title: "x",
      items: [{ headline: "ok", badgeColor: "rainbow" }],
    });
    expect(result.success).toBe(false);
  });
});

describe("StatRevealDataSchema", () => {
  it("accepts the sample data", () => {
    expect(() => StatRevealDataSchema.parse(statSample)).not.toThrow();
  });

  it("rejects missing hook", () => {
    const result = StatRevealDataSchema.safeParse({
      stat: { value: 1 },
      context: "ctx",
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty context", () => {
    const result = StatRevealDataSchema.safeParse({
      hook: "h",
      stat: { value: 1 },
      context: "",
    });
    expect(result.success).toBe(false);
  });
});

describe("ComparisonDataSchema", () => {
  it("accepts the sample data", () => {
    expect(() => ComparisonDataSchema.parse(comparisonSample)).not.toThrow();
  });

  it("rejects missing 'after' side", () => {
    const result = ComparisonDataSchema.safeParse({
      title: "x",
      before: { label: "B", description: "d" },
    });
    expect(result.success).toBe(false);
  });

  it("rejects empty side description", () => {
    const result = ComparisonDataSchema.safeParse({
      title: "x",
      before: { label: "B", description: "" },
      after: { label: "A", description: "ok" },
    });
    expect(result.success).toBe(false);
  });
});

describe("TitleCardDataSchema", () => {
  it("accepts the sample data", () => {
    expect(() => TitleCardDataSchema.parse(titleSample)).not.toThrow();
  });

  it("accepts minimal valid data (title only)", () => {
    expect(() => TitleCardDataSchema.parse({ title: "Hello" })).not.toThrow();
  });

  it("rejects missing title", () => {
    const result = TitleCardDataSchema.safeParse({ eyebrow: "x" });
    expect(result.success).toBe(false);
  });
});

describe("BadgeColorSchema", () => {
  it.each(["brand", "success", "danger", "warning", "muted"])(
    "accepts %s",
    (color) => {
      expect(() => BadgeColorSchema.parse(color)).not.toThrow();
    },
  );

  it("rejects an unknown color", () => {
    expect(() => BadgeColorSchema.parse("rainbow")).toThrow();
  });
});

describe("StatSchema", () => {
  it("accepts a value-only stat", () => {
    expect(() => StatSchema.parse({ value: 100 })).not.toThrow();
  });

  it("accepts a before/after stat with formatting", () => {
    expect(() =>
      StatSchema.parse({
        before: 39.99,
        after: 29.99,
        prefix: "£",
        decimals: 2,
      }),
    ).not.toThrow();
  });

  it("rejects negative decimals", () => {
    expect(StatSchema.safeParse({ value: 1, decimals: -1 }).success).toBe(
      false,
    );
  });

  it("rejects decimals > 6", () => {
    expect(StatSchema.safeParse({ value: 1, decimals: 7 }).success).toBe(false);
  });

  it("accepts decimals in 0-6 range", () => {
    for (const d of [0, 1, 2, 3, 4, 5, 6]) {
      expect(StatSchema.safeParse({ value: 1, decimals: d }).success).toBe(
        true,
      );
    }
  });
});

describe("BrandingSchema", () => {
  it("accepts the actual branding.json", () => {
    expect(() => BrandingSchema.parse(branding)).not.toThrow();
  });

  it("rejects missing required color (e.g. 'brand')", () => {
    const broken = JSON.parse(JSON.stringify(branding));
    delete broken.colors.brand;
    const result = BrandingSchema.safeParse(broken);
    expect(result.success).toBe(false);
  });

  it("rejects missing 'name'", () => {
    const broken = JSON.parse(JSON.stringify(branding));
    delete broken.name;
    expect(BrandingSchema.safeParse(broken).success).toBe(false);
  });

  it("accepts ctaLabel as null (the documented default)", () => {
    const valid = { ...branding, ctaLabel: null };
    expect(BrandingSchema.safeParse(valid).success).toBe(true);
  });

  it("accepts ctaLabel as a string", () => {
    const valid = { ...branding, ctaLabel: "Try free" };
    expect(BrandingSchema.safeParse(valid).success).toBe(true);
  });
});
