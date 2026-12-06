/**
 * Vehicle models: one list that drives the mega menus, the /4wd-drawers/<model> pages, and the
 * pre-filled "Order a DIY kit" / "Get a quote" links on every model page.
 *
 * Build each model up over time. Every optional field below shows on the model's drawer page as
 * soon as it has content, and is hidden until then. Only add vehicle facts you've confirmed
 * (floor fixing points, arch widths, factory gear to work around): never guess measurements.
 *
 * Search volumes noted are Google Keyword Planner monthly searches, Australia (Nov 2026 export in
 * docs/keywords/bushbound-drawer-kit-keywords-2026-11-20.csv).
 */
import type { VehicleId } from '@/data/kit-builder';

export type MenuGroup = 'Toyota LandCruiser' | 'Toyota Prado' | 'Nissan Patrol' | 'Toyota HiLux' | 'Vans';

export interface DrawerPage {
  /** URL segment under /4wd-drawers/ */
  slug: string;
  /** The phrase people search, used in the H1 and title, e.g. "GU Patrol rear drawers" */
  keyword: string;
  /** Optional custom opening paragraph (otherwise a template intro is used) */
  intro?: string;
  /** Floor installation notes for this vehicle (confirmed facts only) */
  floor?: string[];
  /** Allowances: things this vehicle's drawers are designed around (arches, factory fittings, seats, barriers) */
  allowances?: string[];
  /** Extra vehicle-specific sections */
  sections?: { heading: string; paragraphs: string[] }[];
  /** Vehicle-specific questions */
  faqs?: { q: string; a: string }[];
}

export interface VehicleModel {
  key: string;
  /** Full name, e.g. "Nissan Patrol GU (Y61)" */
  name: string;
  /** Short name for the menu and headings, e.g. "GU Patrol" */
  short: string;
  group: MenuGroup;
  /** /fit-outs/<id> page, if we have one for this vehicle */
  fitOut?: string;
  drawers?: DrawerPage;
  /** Vehicle in the DIY kit builder ('other' means "Something else", with `name` filled in) */
  kit?: VehicleId;
  /** Customer reviews of this vehicle (slugs in src/data/reviews.ts), for photos and proof */
  reviews?: string[];
}

export const models: VehicleModel[] = [
  // Toyota LandCruiser
  { key: '76-series', name: 'Toyota LandCruiser 76 Series', short: '76 Series', group: 'Toyota LandCruiser', fitOut: '76-series-fitout', kit: '76-series-wagon', reviews: ['jacob-h-76-series'],
    drawers: { slug: '76-series-rear-drawers', keyword: '76 Series rear drawers' } }, // "76 series rear draws" 70
  { key: '78-troopy', name: 'Toyota LandCruiser 78 Series Troop Carrier', short: 'Troopy', group: 'Toyota LandCruiser', fitOut: '78-series-troopy-fitout', kit: 'other', reviews: ['jack-f-troopy', 'mick-d-troopy', 'norman-h-troopy', 'joshua-c-troopy'],
    drawers: { slug: 'troopy-drawers', keyword: 'Troopy drawers' } }, // 40
  { key: '80-series', name: 'Toyota LandCruiser 80 Series', short: '80 Series', group: 'Toyota LandCruiser', kit: '80-series', reviews: ['luke-c-80-series'],
    drawers: { slug: '80-series-rear-drawers', keyword: '80 Series rear drawers' } }, // 170
  { key: '100-series', name: 'Toyota LandCruiser 100 Series', short: '100 Series', group: 'Toyota LandCruiser', fitOut: '100-series-fitout', kit: '100-series', reviews: ['jai-g-100-series', 'brock-c-100-series'],
    drawers: { slug: '100-series-rear-drawers', keyword: '100 Series rear drawers' } }, // 70
  { key: '200-series', name: 'Toyota LandCruiser 200 Series', short: '200 Series', group: 'Toyota LandCruiser', fitOut: '200-series-fitout', kit: '200-series',
    drawers: { slug: '200-series-rear-drawers', keyword: '200 Series rear drawers' } }, // 170
  { key: '300-series', name: 'Toyota LandCruiser 300 Series', short: '300 Series', group: 'Toyota LandCruiser', kit: '300-series',
    drawers: { slug: '300-series-rear-drawers', keyword: '300 Series rear drawers' } }, // "300 series drawers" 40
  // Toyota Prado
  { key: 'prado-150', name: 'Toyota Prado 150 Series', short: 'Prado 150', group: 'Toyota Prado', fitOut: 'prado-150-fitout', kit: 'prado-150', reviews: ['jack-r-prado'],
    drawers: { slug: 'prado-150-rear-drawers', keyword: 'Prado 150 rear drawers' } }, // 140, up 89%
  // Nissan Patrol
  { key: 'patrol-gq', name: 'Nissan Patrol GQ (Y60)', short: 'GQ Patrol', group: 'Nissan Patrol', kit: 'patrol-gq',
    drawers: { slug: 'gq-patrol-rear-drawers', keyword: 'GQ Patrol rear drawers' } }, // 70
  { key: 'patrol-gu', name: 'Nissan Patrol GU (Y61)', short: 'GU Patrol', group: 'Nissan Patrol', fitOut: 'patrol-fitout', kit: 'patrol-gu',
    drawers: { slug: 'gu-patrol-rear-drawers', keyword: 'GU Patrol rear drawers' } }, // 210, priority 1
  { key: 'patrol-y62', name: 'Nissan Patrol Y62', short: 'Y62 Patrol', group: 'Nissan Patrol', fitOut: 'patrol-fitout', kit: 'patrol-y62',
    drawers: { slug: 'y62-patrol-rear-drawers', keyword: 'Y62 Patrol rear drawers' } }, // 110
  // Fit outs only (no drawer page yet)
  { key: 'hilux', name: 'Toyota HiLux', short: 'HiLux', group: 'Toyota HiLux', fitOut: 'hilux-fitout' },
  { key: 'hiace', name: 'Toyota HiAce', short: 'HiAce', group: 'Vans', fitOut: 'toyota-hiace-fitout', reviews: ['luis-c-hiace'] },
  { key: 'transporter', name: 'VW Transporter', short: 'VW Transporter', group: 'Vans', fitOut: 'vw-transporter-fitout', reviews: ['luke-w-transporter'] },
  { key: 'multivan', name: 'VW Multivan', short: 'VW Multivan', group: 'Vans', fitOut: 'vw-multivan-fitout', reviews: ['katrina-s-multivan'] },
];

export const menuGroups: MenuGroup[] = ['Toyota LandCruiser', 'Toyota Prado', 'Nissan Patrol', 'Toyota HiLux', 'Vans'];

export const drawerModels = models.filter((m): m is VehicleModel & { drawers: DrawerPage } => !!m.drawers);
export const fitOutModels = models.filter((m) => !!m.fitOut);

export const drawersHref = (m: VehicleModel) => (m.drawers ? `/4wd-drawers/${m.drawers.slug}` : '/4wd-drawers');
export const fitOutHref = (m: VehicleModel) => (m.fitOut ? `/fit-outs/${m.fitOut}` : '/4wd-fit-outs');
export const findModelByFitOut = (id: string) => models.find((m) => m.fitOut === id);

/** DIY kit builder, with this vehicle already picked. */
export function diyHref(m: VehicleModel) {
  if (!m.kit) return '/diy-drawer-kits';
  const q = new URLSearchParams({ vehicle: m.kit });
  if (m.kit === 'other') q.set('name', m.name);
  return `/diy-drawer-kits?${q}`;
}

/** Quote form, with the vehicle filled in and the right options ticked. */
export function quoteHref(m: VehicleModel, service: 'drawers' | 'fit-out') {
  const features = service === 'drawers' ? ['drawers'] : ['drawers', 'fridge', '12v', 'bed'];
  return `/quote?${new URLSearchParams({ vehicle: m.name, features: features.join(','), service })}`;
}
