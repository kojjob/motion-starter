import { describe, it, expect } from "vitest";
import { enterStyle, SPRINGS, EnterPreset } from "./motion";

describe("enterStyle", () => {
  describe("fadeUp", () => {
    it("at progress=0 is invisible and offset down by `distance`", () => {
      const style = enterStyle(0, "fadeUp", 40);
      expect(style.opacity).toBe(0);
      expect(style.transform).toBe("translateY(40px)");
    });

    it("at progress=1 is fully visible and at rest", () => {
      const style = enterStyle(1, "fadeUp", 40);
      expect(style.opacity).toBe(1);
      expect(style.transform).toBe("translateY(0px)");
    });

    it("at progress=0.5 is half-visible and half-offset", () => {
      const style = enterStyle(0.5, "fadeUp", 40);
      expect(style.opacity).toBe(0.5);
      expect(style.transform).toBe("translateY(20px)");
    });

    it("respects the supplied distance", () => {
      const style = enterStyle(0, "fadeUp", 80);
      expect(style.transform).toBe("translateY(80px)");
    });

    it("defaults distance to 40 when omitted", () => {
      const style = enterStyle(0, "fadeUp");
      expect(style.transform).toBe("translateY(40px)");
    });
  });

  describe("fadeDown", () => {
    it("at progress=0 is offset upward (negative translateY)", () => {
      expect(enterStyle(0, "fadeDown", 40).transform).toBe("translateY(-40px)");
    });

    it("at progress=1 is at rest", () => {
      expect(enterStyle(1, "fadeDown", 40).transform).toBe("translateY(0px)");
    });
  });

  describe("fadeIn", () => {
    it("only animates opacity, never sets transform", () => {
      const style = enterStyle(0.5, "fadeIn");
      expect(style.opacity).toBe(0.5);
      expect(style.transform).toBeUndefined();
    });
  });

  describe("scaleIn", () => {
    it("at progress=0 scales to 0.85", () => {
      expect(enterStyle(0, "scaleIn").transform).toBe("scale(0.85)");
    });

    it("at progress=1 scales to 1", () => {
      expect(enterStyle(1, "scaleIn").transform).toBe("scale(1)");
    });
  });

  describe("bounce", () => {
    it("at progress=0 scales to 0.5 (more dramatic than scaleIn)", () => {
      expect(enterStyle(0, "bounce").transform).toBe("scale(0.5)");
    });

    it("at progress=1 lands at 1", () => {
      expect(enterStyle(1, "bounce").transform).toBe("scale(1)");
    });
  });

  describe("slideRight", () => {
    it("at progress=0 is offset to the LEFT (entering from left)", () => {
      expect(enterStyle(0, "slideRight", 40).transform).toBe(
        "translateX(-40px)",
      );
    });
  });

  describe("slideLeft", () => {
    it("at progress=0 is offset to the RIGHT (entering from right)", () => {
      expect(enterStyle(0, "slideLeft", 40).transform).toBe(
        "translateX(40px)",
      );
    });
  });

  describe("opacity invariant", () => {
    it.each([
      "fadeUp",
      "fadeDown",
      "fadeIn",
      "scaleIn",
      "slideRight",
      "slideLeft",
      "bounce",
    ] as const satisfies readonly EnterPreset[])(
      "%s opacity tracks progress 1:1",
      (preset) => {
        for (const p of [0, 0.25, 0.5, 0.75, 1]) {
          expect(enterStyle(p, preset).opacity).toBe(p);
        }
      },
    );
  });
});

describe("SPRINGS", () => {
  it("exposes 4 named presets", () => {
    expect(Object.keys(SPRINGS)).toEqual([
      "gentle",
      "bouncy",
      "firm",
      "soft",
    ]);
  });

  it("each preset has damping + stiffness", () => {
    for (const preset of Object.values(SPRINGS)) {
      expect(preset).toHaveProperty("damping");
      expect(preset).toHaveProperty("stiffness");
      expect(typeof preset.damping).toBe("number");
      expect(typeof preset.stiffness).toBe("number");
    }
  });
});
