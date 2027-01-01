import { describe, expect, it } from "vitest";
import { TIMMA_RATING, timmaRatingLabels } from "@/content/timma-rating";

describe("Timma rating", () => {
  it("formats the numbers the Finnish way", () => {
    const l = timmaRatingLabels({ score: 4.5, outOf: 5, count: 1110, checkedOn: "2027-01-01" });
    expect(l.score).toBe("4,5/5");
    expect(l.count.replace(/\s/g, " ")).toBe("1 110 arviota Timmassa");
    expect(l.checkedOn).toBe("1.1.2027");
  });

  it("holds plausible values and a clean Timma link", () => {
    expect(TIMMA_RATING.score).toBeGreaterThan(0);
    expect(TIMMA_RATING.score).toBeLessThanOrEqual(TIMMA_RATING.outOf);
    expect(Number.isInteger(TIMMA_RATING.count)).toBe(true);
    expect(TIMMA_RATING.url).toBe("https://timma.fi/yritys/mano");
    expect(TIMMA_RATING.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
