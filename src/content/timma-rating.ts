/**
 * The salon's rating on Timma, shown under the home page buttons.
 *
 * Typed in by hand from the public page, so it does not update itself: when you
 * change the numbers, change `checkedOn` too (it is shown to visitors).
 *
 * Only the score and a link are used. Review texts are not copied: that needs
 * Timma's permission. The score is deliberately not added to the structured
 * data, because Google does not accept ratings a business publishes about
 * itself there.
 */
export const TIMMA_RATING = {
  url: "https://timma.fi/yritys/mano",
  score: 4.5,
  outOf: 5,
  count: 1110,
  /** YYYY-MM-DD */
  checkedOn: "2027-01-01",
} as const;

/** Finnish display strings, e.g. "4,5/5", "1 110 arviota Timmassa", "1.1.2027". */
export function timmaRatingLabels(r: {
  score: number;
  outOf: number;
  count: number;
  checkedOn: string;
} = TIMMA_RATING) {
  const [y, m, d] = r.checkedOn.split("-").map(Number);
  return {
    score: `${r.score.toLocaleString("fi-FI")}/${r.outOf}`,
    count: `${r.count.toLocaleString("fi-FI")} arviota Timmassa`,
    checkedOn: `${d}.${m}.${y}`,
  };
}
