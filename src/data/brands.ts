/**
 * Brands we fit and trust. Drives the home page banner and the /trusted-brands page, and the
 * "our pick" boxes on the dual battery system education pages.
 *
 * Only list brands we genuinely use. Keep "what" and "why" factual: what we fit from them, and
 * reasons backed by the site's own content or the brand's published facts (no invented specs,
 * test results or comparisons). Add a `logo` (SVG/PNG in /public/images/brands/) to show it in
 * place of the name. The home banner shows logos in white, the Trusted Brands page in full colour.
 */
export interface Brand {
  slug: string;
  name: string;
  /** Official website (opens in a new tab) */
  url?: string;
  /** What we fit from them, in a few words */
  what?: string;
  /** Why we choose them (short points) */
  why?: string[];
  /** Product categories where they're our recommended pick (used on the education pages) */
  picks?: string[];
  /** Their page on our site, when there is one */
  page?: string;
  /** Official logo (from the brand's own website), in /public/images/brands/ */
  logo?: string;
  /** The logo is made for dark backgrounds (light text), so show it on a dark tile */
  logoOnDark?: boolean;
}

export const trustedBrands: Brand[] = [
  {
    slug: 'victron',
    name: 'Victron Energy',
    url: 'https://www.victronenergy.com/',
    what: 'DC-DC chargers, MPPT solar controllers, battery monitors, inverters and system monitoring',
    why: [
      'The charging, monitoring and inverter gear at the heart of our dual battery systems',
      'Check your chargers, solar and battery from your phone over Bluetooth',
      'Backed by a 5-year manufacturer warranty',
    ],
    picks: ['dc-dc-charger', 'solar-controller', 'battery-monitor', 'inverter', 'system-monitoring'],
    page: '/dual-battery-system/victron',
    logo: '/images/brands/victron.svg',
  },
  {
    slug: 'bushman',
    name: 'Bushman',
    url: 'https://bushman.com.au/',
    what: 'Upright and drawer fridges',
    why: [
      'Every DIY drawer kit and fridge cabinet we design is built around Bushman fridges',
      'Front-opening uprights, so you grab what you need like the fridge at home',
      'Backed by a 7-year manufacturer warranty',
    ],
    picks: ['fridge'],
    page: '/dual-battery-system/bushman-fridge',
    logo: '/images/brands/bushman.svg',
  },
  {
    slug: 'arb',
    name: 'ARB',
    url: 'https://www.arb.com.au/',
    what: 'Air compressors',
    why: ['Fitted into our builds so airing up after the beach or the track is quick and easy'],
    picks: ['air-compressor'],
    logo: '/images/brands/arb.svg',
  },
  {
    slug: 'crashpad',
    name: 'Crashpad',
    url: 'https://crashpadgear.com.au/',
    what: 'Swags, sleeping bags and outdoor gear',
    why: ['Swags and sleeping bags designed for Australia\'s tough conditions'],
    logo: '/images/brands/crashpad.png',
  },
  {
    slug: 'raslarr',
    name: 'Raslarr Engineering',
    url: 'https://www.raslarr.com.au/',
    what: 'Bull bars, rear bars, rock sliders and bash plates',
    why: ['Locally manufactured 4WD protection'],
    logo: '/images/brands/raslarr.png',
    logoOnDark: true,
  },
];
