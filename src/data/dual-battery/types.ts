/**
 * Dual battery system education pages (/dual-battery-system/<slug>/).
 * Content follows docs/superpowers/specs/2026-12-04-12v-education-pages-brief.md:
 * Australian English, no em dashes, no invented specs, ratings, run times or test results.
 */

export interface EduSection {
  /** H2 */
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Optional simple table (e.g. Anderson SB sizes) */
  table?: { caption?: string; head: string[]; rows: string[][] };
}

export interface EduFaq {
  q: string;
  a: string;
}

export type EduGroup = 'Inverters' | 'Batteries' | 'Fridges' | 'Solar' | 'Accessories' | 'Victron' | 'Bushman';

export interface EduPage {
  /** URL segment, exactly as in the brief, e.g. 'pure-sine-wave-inverter' */
  slug: string;
  group: EduGroup;
  /** Short label for the hub's page list, e.g. 'Pure sine wave inverters' */
  navLabel: string;
  /** One-line summary for the hub's page list */
  summary: string;
  /** <title>, about 50 to 60 characters, primary phrase first, ends with ' | Bush Bound' */
  title: string;
  /** Meta description, about 140 to 160 characters, includes the primary phrase */
  description: string;
  /** H1, exactly as the brief gives it */
  h1: string;
  /** 1 to 2 opening paragraphs. The primary phrase appears in the first one. */
  intro: string[];
  sections: EduSection[];
  faqs?: EduFaq[];
  /**
   * "Our pick" box: the trusted brand we recommend for this category, linking to their brand page.
   * `brand` is a slug from src/data/brands.ts. Only set it where that brand's `picks` cover this category.
   */
  pick?: { brand: string; heading: string; text: string };
  /** Sibling pages to link across to (slugs from these files), plus '/4wd-drawers' where relevant */
  related: string[];
  /** Official brand page, for Victron and Bushman pages (homepage URLs unless verified) */
  external?: { label: string; href: string };
  /** Josh's "why we choose it" notes. Leave undefined until supplied: the block is hidden when empty. */
  whyWeChoose?: string;
}

/** Extra content for the /dual-battery-system/ hub (rendered above the existing install content). */
export interface HubContent {
  intro: string[];
  sections: EduSection[];
  faqs: EduFaq[];
}
