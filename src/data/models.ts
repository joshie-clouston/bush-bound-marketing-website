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

/** Menus are grouped by brand (what people know about their car). Toyota is split into three blocks. */
export type MenuGroup =
  | 'Toyota LandCruiser' | 'Toyota LandCruiser Prado' | 'Toyota'
  | 'Nissan' | 'Ford' | 'Isuzu' | 'Mitsubishi' | 'Mazda' | 'Land Rover' | 'Jeep' | 'Suzuki'
  | 'Volkswagen' | 'Mercedes-Benz' | 'Renault' | 'Fiat' | 'Iveco' | 'Hyundai' | 'LDV' | 'GWM' | 'Fuso' | 'Hino';

/** Body type: changes the template wording (a ute's drawers go in the canopy, a van gets a full van fit out). */
export type Body = 'wagon' | 'troopy' | 'ute' | 'van' | 'truck';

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
  /** Also list it under these menu groups (e.g. the 79 Series ute under LandCruiser too) */
  alsoIn?: MenuGroup[];
  body: Body;
  /** /fit-outs/<id> page. Uses src/data/services/<id>.md when it exists, otherwise the template. */
  fitOut?: string;
  /** Vehicle-specific sections for a template fit out page (confirmed facts only) */
  fitOutSections?: { heading: string; paragraphs: string[] }[];
  drawers?: DrawerPage;
  /** Vehicle in the DIY kit builder ('other' means "Something else", with `name` filled in) */
  kit?: VehicleId;
  /** Customer reviews of this vehicle (slugs in src/data/reviews.ts), for photos and proof */
  reviews?: string[];
}

const rear = (slug: string, keyword: string): DrawerPage => ({ slug: `${slug}-rear-drawers`, keyword: `${keyword} rear drawers` });
const canopy = (slug: string, keyword: string): DrawerPage => ({ slug: `${slug}-canopy-drawers`, keyword: `${keyword} canopy drawers` });
const vanDrawers = (slug: string, keyword: string): DrawerPage => ({ slug: `${slug}-drawers`, keyword: `${keyword} drawers` });

export const models: VehicleModel[] = [
  // Toyota LandCruiser
  { key: '40-series', name: 'Toyota LandCruiser 40 Series', short: '40 Series', group: 'Toyota LandCruiser', body: 'wagon', fitOut: '40-series-fitout', kit: '40-series', drawers: rear('40-series', '40 Series') },
  { key: '60-series', name: 'Toyota LandCruiser 60 Series', short: '60 Series', group: 'Toyota LandCruiser', body: 'wagon', fitOut: '60-series-fitout', kit: '60-series', drawers: rear('60-series', '60 Series') },
  { key: '75-series', name: 'Toyota LandCruiser 75 Series', short: '75 Series', group: 'Toyota LandCruiser', body: 'troopy', fitOut: '75-series-fitout', kit: 'other', drawers: { slug: '75-series-drawers', keyword: '75 Series drawers' } },
  { key: '76-series', name: 'Toyota LandCruiser 76 Series', short: '76 Series', group: 'Toyota LandCruiser', body: 'wagon', fitOut: '76-series-fitout', kit: '76-series-wagon', reviews: ['jacob-h-76-series'], drawers: rear('76-series', '76 Series') }, // "76 series rear draws" 70
  { key: '78-troopy', name: 'Toyota LandCruiser 78 Series Troop Carrier', short: 'Troopy', group: 'Toyota LandCruiser', body: 'troopy', fitOut: '78-series-troopy-fitout', kit: 'other', reviews: ['jack-f-troopy', 'mick-d-troopy', 'norman-h-troopy', 'joshua-c-troopy'], drawers: { slug: 'troopy-drawers', keyword: 'Troopy drawers' } }, // 40
  { key: '80-series', name: 'Toyota LandCruiser 80 Series', short: '80 Series', group: 'Toyota LandCruiser', body: 'wagon', fitOut: '80-series-fitout', kit: '80-series', reviews: ['luke-c-80-series'], drawers: rear('80-series', '80 Series') }, // 170
  { key: '100-series', name: 'Toyota LandCruiser 100 / 105 Series', short: '100 Series', group: 'Toyota LandCruiser', body: 'wagon', fitOut: '100-series-fitout', kit: '100-series', reviews: ['jai-g-100-series', 'brock-c-100-series'], drawers: rear('100-series', '100 Series') }, // 70
  { key: '200-series', name: 'Toyota LandCruiser 200 Series', short: '200 Series', group: 'Toyota LandCruiser', body: 'wagon', fitOut: '200-series-fitout', kit: '200-series', drawers: rear('200-series', '200 Series') }, // 170
  { key: '300-series', name: 'Toyota LandCruiser 300 Series', short: '300 Series', group: 'Toyota LandCruiser', body: 'wagon', fitOut: '300-series-fitout', kit: '300-series', drawers: rear('300-series', '300 Series') }, // "300 series drawers" 40
  // LandCruiser Prado
  { key: 'prado-90', name: 'Toyota LandCruiser Prado 90 Series', short: 'Prado 90', group: 'Toyota LandCruiser Prado', body: 'wagon', fitOut: 'prado-90-fitout', kit: 'prado-90', drawers: rear('prado-90', 'Prado 90') },
  { key: 'prado-120', name: 'Toyota LandCruiser Prado 120 Series', short: 'Prado 120', group: 'Toyota LandCruiser Prado', body: 'wagon', fitOut: 'prado-120-fitout', kit: 'prado-120', drawers: rear('prado-120', 'Prado 120') },
  { key: 'prado-150', name: 'Toyota LandCruiser Prado 150 Series', short: 'Prado 150', group: 'Toyota LandCruiser Prado', body: 'wagon', fitOut: 'prado-150-fitout', kit: 'prado-150', reviews: ['jack-r-prado'], drawers: rear('prado-150', 'Prado 150') }, // 140, up 89%
  { key: 'prado-250', name: 'Toyota LandCruiser Prado 250 Series', short: 'Prado 250', group: 'Toyota LandCruiser Prado', body: 'wagon', fitOut: 'prado-250-fitout', kit: 'prado-250', drawers: rear('prado-250', 'Prado 250') },
  { key: 'fortuner', name: 'Toyota Fortuner', short: 'Fortuner', group: 'Toyota', body: 'wagon', fitOut: 'fortuner-fitout', kit: 'fortuner', drawers: rear('fortuner', 'Fortuner') },
  { key: 'fj-cruiser', name: 'Toyota FJ Cruiser', short: 'FJ Cruiser', group: 'Toyota', body: 'wagon', fitOut: 'fj-cruiser-fitout', kit: 'fj-cruiser', drawers: rear('fj-cruiser', 'FJ Cruiser') },
  // Nissan Patrol
  { key: 'patrol-gq', name: 'Nissan Patrol GQ (Y60)', short: 'GQ Patrol', group: 'Nissan', body: 'wagon', fitOut: 'gq-patrol-fitout', kit: 'patrol-gq', drawers: rear('gq-patrol', 'GQ Patrol') }, // 70
  { key: 'patrol-gu', name: 'Nissan Patrol GU (Y61)', short: 'GU Patrol', group: 'Nissan', body: 'wagon', fitOut: 'gu-patrol-fitout', kit: 'patrol-gu', drawers: rear('gu-patrol', 'GU Patrol') }, // 210, priority 1
  { key: 'patrol-y62', name: 'Nissan Patrol Y62', short: 'Y62 Patrol', group: 'Nissan', body: 'wagon', fitOut: 'y62-patrol-fitout', kit: 'patrol-y62', drawers: rear('y62-patrol', 'Y62 Patrol') }, // 110
  // Other 4WD wagons
  { key: 'everest', name: 'Ford Everest', short: 'Everest', group: 'Ford', body: 'wagon', fitOut: 'everest-fitout', kit: 'everest', drawers: rear('everest', 'Ford Everest') },
  { key: 'mu-x', name: 'Isuzu MU-X', short: 'MU-X', group: 'Isuzu', body: 'wagon', fitOut: 'mu-x-fitout', kit: 'mu-x', drawers: rear('mu-x', 'Isuzu MU-X') },
  { key: 'pajero-sport', name: 'Mitsubishi Pajero Sport', short: 'Pajero Sport', group: 'Mitsubishi', body: 'wagon', fitOut: 'pajero-sport-fitout', kit: 'pajero-sport', drawers: rear('pajero-sport', 'Pajero Sport') },
  { key: 'pajero', name: 'Mitsubishi Pajero', short: 'Pajero', group: 'Mitsubishi', body: 'wagon', fitOut: 'pajero-fitout', kit: 'pajero', drawers: rear('pajero', 'Pajero') },
  { key: 'defender', name: 'Land Rover Defender (2020 on)', short: 'Defender', group: 'Land Rover', body: 'wagon', fitOut: 'defender-fitout', kit: 'defender', drawers: rear('defender', 'Defender') },
  { key: 'jimny', name: 'Suzuki Jimny', short: 'Jimny', group: 'Suzuki', body: 'wagon', fitOut: 'jimny-fitout', kit: 'jimny', drawers: rear('jimny', 'Suzuki Jimny') },
  { key: 'wrangler', name: 'Jeep Wrangler', short: 'Wrangler', group: 'Jeep', body: 'wagon', fitOut: 'wrangler-fitout', kit: 'wrangler', drawers: rear('wrangler', 'Jeep Wrangler') },
  { key: 'grand-cherokee', name: 'Jeep Grand Cherokee', short: 'Grand Cherokee', group: 'Jeep', body: 'wagon', fitOut: 'grand-cherokee-fitout', kit: 'grand-cherokee', drawers: rear('grand-cherokee', 'Grand Cherokee') },
  // Utes with canopies ("canopy fit out" 480, the strongest fit out phrase)
  { key: '79-series', name: 'Toyota LandCruiser 79 Series', short: '79 Series', group: 'Toyota LandCruiser', body: 'ute', fitOut: '79-series-canopy-fitout', drawers: canopy('79-series', '79 Series') },
  { key: 'hilux', name: 'Toyota HiLux', short: 'HiLux', group: 'Toyota', body: 'ute', fitOut: 'hilux-fitout', drawers: canopy('hilux', 'HiLux') },
  { key: 'ranger', name: 'Ford Ranger', short: 'Ranger', group: 'Ford', body: 'ute', fitOut: 'ranger-canopy-fitout', drawers: canopy('ranger', 'Ford Ranger') },
  { key: 'd-max', name: 'Isuzu D-Max', short: 'D-Max', group: 'Isuzu', body: 'ute', fitOut: 'd-max-canopy-fitout', drawers: canopy('d-max', 'Isuzu D-Max') },
  { key: 'triton', name: 'Mitsubishi Triton', short: 'Triton', group: 'Mitsubishi', body: 'ute', fitOut: 'triton-canopy-fitout', drawers: canopy('triton', 'Triton') },
  { key: 'navara', name: 'Nissan Navara', short: 'Navara', group: 'Nissan', body: 'ute', fitOut: 'navara-canopy-fitout', drawers: canopy('navara', 'Navara') },
  { key: 'bt-50', name: 'Mazda BT-50', short: 'BT-50', group: 'Mazda', body: 'ute', fitOut: 'bt-50-canopy-fitout', drawers: canopy('bt-50', 'BT-50') },
  // Vans
  { key: 'hiace', name: 'Toyota HiAce', short: 'HiAce', group: 'Toyota', body: 'van', fitOut: 'toyota-hiace-fitout', reviews: ['luis-c-hiace'], drawers: vanDrawers('hiace', 'HiAce') },
  { key: 'transporter', name: 'VW Transporter', short: 'VW Transporter', group: 'Volkswagen', body: 'van', fitOut: 'vw-transporter-fitout', reviews: ['luke-w-transporter'], drawers: vanDrawers('vw-transporter', 'VW Transporter') },
  { key: 'multivan', name: 'VW Multivan', short: 'VW Multivan', group: 'Volkswagen', body: 'van', fitOut: 'vw-multivan-fitout', reviews: ['katrina-s-multivan'], drawers: vanDrawers('vw-multivan', 'VW Multivan') },
  { key: 'sprinter', name: 'Mercedes-Benz Sprinter', short: 'Sprinter', group: 'Mercedes-Benz', body: 'van', fitOut: 'sprinter-fitout', drawers: vanDrawers('sprinter', 'Sprinter') },
  { key: 'transit', name: 'Ford Transit', short: 'Transit', group: 'Ford', body: 'van', fitOut: 'transit-fitout', drawers: vanDrawers('transit', 'Ford Transit') },
  { key: 'trafic', name: 'Renault Trafic', short: 'Trafic', group: 'Renault', body: 'van', fitOut: 'trafic-fitout', drawers: vanDrawers('trafic', 'Renault Trafic') },
  // More well-known models
  { key: 'pathfinder', name: 'Nissan Pathfinder R51', short: 'Pathfinder', group: 'Nissan', body: 'wagon', fitOut: 'pathfinder-fitout', kit: 'pathfinder', drawers: rear('pathfinder', 'Pathfinder') },
  { key: 'delica', name: 'Mitsubishi Delica', short: 'Delica', group: 'Mitsubishi', body: 'van', fitOut: 'delica-fitout', drawers: vanDrawers('delica', 'Delica') },
  { key: 'discovery', name: 'Land Rover Discovery 3, 4 and 5', short: 'Discovery', group: 'Land Rover', body: 'wagon', fitOut: 'discovery-fitout', kit: 'discovery', drawers: rear('discovery', 'Discovery') },
  { key: 'defender-classic', name: 'Land Rover Defender 110 / 130 (classic)', short: 'Classic Defender', group: 'Land Rover', body: 'wagon', fitOut: 'classic-defender-fitout', kit: 'defender-classic', drawers: rear('classic-defender', 'Classic Defender') },
  { key: 'gladiator', name: 'Jeep Gladiator', short: 'Gladiator', group: 'Jeep', body: 'ute', fitOut: 'gladiator-canopy-fitout', drawers: canopy('gladiator', 'Jeep Gladiator') },
  { key: 'amarok', name: 'Volkswagen Amarok', short: 'Amarok', group: 'Volkswagen', body: 'ute', fitOut: 'amarok-canopy-fitout', drawers: canopy('amarok', 'Amarok') },
  { key: 'crafter', name: 'Volkswagen Crafter', short: 'Crafter', group: 'Volkswagen', body: 'van', fitOut: 'crafter-fitout', drawers: vanDrawers('crafter', 'VW Crafter') },
  { key: 'vito', name: 'Mercedes-Benz Vito / Valente', short: 'Vito / Valente', group: 'Mercedes-Benz', body: 'van', fitOut: 'vito-fitout', drawers: vanDrawers('vito', 'Mercedes Vito') },
  { key: 'master', name: 'Renault Master', short: 'Master', group: 'Renault', body: 'van', fitOut: 'master-fitout', drawers: vanDrawers('master', 'Renault Master') },
  { key: 'ducato', name: 'Fiat Ducato', short: 'Ducato', group: 'Fiat', body: 'van', fitOut: 'ducato-fitout', drawers: vanDrawers('ducato', 'Fiat Ducato') },
  { key: 'daily', name: 'Iveco Daily', short: 'Daily', group: 'Iveco', body: 'van', fitOut: 'daily-fitout', drawers: vanDrawers('iveco-daily', 'Iveco Daily') },
  { key: 'staria', name: 'Hyundai Staria', short: 'Staria', group: 'Hyundai', body: 'van', fitOut: 'staria-fitout', drawers: vanDrawers('staria', 'Hyundai Staria') },
  { key: 'iload', name: 'Hyundai iLoad', short: 'iLoad', group: 'Hyundai', body: 'van', fitOut: 'iload-fitout', drawers: vanDrawers('iload', 'Hyundai iLoad') },
  { key: 'deliver-9', name: 'LDV Deliver 9', short: 'Deliver 9', group: 'LDV', body: 'van', fitOut: 'deliver-9-fitout', drawers: vanDrawers('deliver-9', 'LDV Deliver 9') },
  { key: 't60', name: 'LDV T60', short: 'T60', group: 'LDV', body: 'ute', fitOut: 't60-canopy-fitout', drawers: canopy('t60', 'LDV T60') },
  { key: 'cannon', name: 'GWM Cannon', short: 'Cannon', group: 'GWM', body: 'ute', fitOut: 'cannon-canopy-fitout', drawers: canopy('cannon', 'GWM Cannon') },
  // 4x4 trucks (expedition truck builds)
  { key: 'nps', name: 'Isuzu NPS 4x4', short: 'NPS 4x4', group: 'Isuzu', body: 'truck', fitOut: 'isuzu-nps-4x4-fitout' },
  { key: 'canter', name: 'Fuso Canter 4x4', short: 'Canter 4x4', group: 'Fuso', body: 'truck', fitOut: 'fuso-canter-4x4-fitout' },
  { key: 'daily-4x4', name: 'Iveco Daily 4x4', short: 'Daily 4x4', group: 'Iveco', body: 'truck', fitOut: 'iveco-daily-4x4-fitout' },
  { key: 'hino-300', name: 'Hino 300 Series 4x4', short: 'Hino 300 4x4', group: 'Hino', body: 'truck', fitOut: 'hino-300-4x4-fitout' },
];

export const menuGroups: MenuGroup[] = [
  'Toyota LandCruiser', 'Toyota LandCruiser Prado', 'Toyota',
  'Nissan', 'Ford', 'Isuzu', 'Mitsubishi', 'Mazda', 'Land Rover', 'Jeep', 'Suzuki',
  'Volkswagen', 'Mercedes-Benz', 'Renault', 'Fiat', 'Iveco', 'Hyundai', 'LDV', 'GWM', 'Fuso', 'Hino',
];

/** Is this model listed under a menu group (its own group, or one it's also listed in)? */
export const inGroup = (m: VehicleModel, g: MenuGroup) => m.group === g || !!m.alsoIn?.includes(g);
/** Order models within a group: LandCruiser by series number, the rest as listed. */
export function modelsInGroup<T extends VehicleModel>(list: T[], g: MenuGroup): T[] {
  const inG = list.filter((m) => inGroup(m, g));
  if (g !== 'Toyota LandCruiser') return inG;
  // Series number from the name (the Troopy is the 78 Series).
  const num = (m: VehicleModel) => Number((m.name.match(/(\d+)\s*(?:\/\s*\d+\s*)?Series/) ?? [, '999'])[1]);
  return [...inG].sort((a, b) => num(a) - num(b));
}

export const drawerModels = models.filter((m): m is VehicleModel & { drawers: DrawerPage } => !!m.drawers);
export const fitOutModels = models.filter((m) => !!m.fitOut);

export const drawersHref = (m: VehicleModel) => (m.drawers ? `/4wd-drawers/${m.drawers.slug}` : '/4wd-drawers');
export const fitOutHref = (m: VehicleModel) => (m.fitOut ? `/fit-outs/${m.fitOut}` : '/4wd-fit-outs');
export const findModelByFitOut = (id: string) => models.find((m) => m.fitOut === id);
/** Models that can open the DIY kit builder (wagon layouts for now; utes and vans are quoted). */
export const hasDiyKit = (m: VehicleModel) => !!m.kit && (m.body === 'wagon' || m.body === 'troopy');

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
