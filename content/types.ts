/** A logo chip in one of the home-page marquee bands. */
export type MarqueeLogo = {
  /** Display name — used for the wordmark fallback and image alt text. */
  name: string;
  /** Path to a logo asset under /public. When omitted, a wordmark shows. */
  logo?: string;
  /** Optional external URL (opens the brand site in a new tab). */
  url?: string;
  /** Short mono tag shown under the wordmark fallback. */
  tag?: string;
};
