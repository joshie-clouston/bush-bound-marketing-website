import { getCollection, type CollectionEntry } from 'astro:content';
import { models, type VehicleModel } from '@/data/models';

type ServiceData = CollectionEntry<'services'>['data'];

/**
 * Every /fit-outs/<id> page: the hand-written ones in src/data/services/*.md, plus a template page
 * for every model in src/data/models.ts that has a `fitOut` id but no markdown file yet. Write a
 * markdown file with the same id to replace a template page with full content.
 */
export interface FitOutPage {
  id: string;
  data: ServiceData;
  /** The markdown entry, when the page has hand-written content */
  entry?: CollectionEntry<'services'>;
  /** The model(s) this page covers */
  models: VehicleModel[];
}

const label = { wagon: '4WD Fit Outs', troopy: 'Troop Carrier Fit Outs', ute: 'Canopy Fit Outs', van: 'Van Fit Outs', truck: '4x4 Truck Fit Outs' } as const;
const category = { wagon: '4wd', troopy: 'troopy', ute: '4wd', van: 'van', truck: '4wd' } as const;

/** What goes into a template fit out, by body type (matches what the hand-written pages list). */
export const templateFeatures = {
  wagon: ['Drawer system on Bush Bound Teflon slides', 'Fridge cabinet built around a Bushman fridge', 'Sliding bed or sleeping platform', 'Dual battery system, 12V and 240V', 'Water storage', 'CNC-cut birch ply, designed in 3D and approved before we build'],
  troopy: ['Drawer system on Bush Bound Teflon slides', 'Fridge cabinet built around a Bushman fridge', 'Sleeping platform with storage', 'Dual battery system, 12V and 240V', 'Water storage', 'CNC-cut birch ply, designed in 3D and approved before we build'],
  ute: ['Canopy drawers on Bush Bound Teflon slides', 'Fridge slide or cabinet built around a Bushman fridge', 'Dual battery system, 12V and 240V', 'Water storage', 'Storage designed around your canopy doors', 'CNC-cut birch ply, designed in 3D and approved before we build'],
  truck: ['Expedition camper fit out for your 4x4 truck', 'Drawers and storage on Bush Bound Teflon slides', 'Fridge cabinet built around a Bushman fridge', 'Dual battery system, 12V and 240V, sized for life on the road', 'Water storage', 'CNC-cut birch ply, designed in 3D and approved before we build'],
  van: ['Sleeping platform with storage', 'Drawer systems on Bush Bound Teflon slides', 'Built-in slide-out kitchen', 'Integrated water systems', 'Dual battery system, 12V and 240V', 'CNC-cut birch ply, designed in 3D and approved before we build'],
} as const;

function templateData(m: VehicleModel, order: number): ServiceData {
  const what = m.body === 'ute' ? 'canopy fit outs' : 'fit outs';
  const title = m.body === 'ute' ? `${m.short} Canopy Fit Out` : `${m.short} Fit Out`;
  return {
    title,
    description: m.body === 'truck'
      ? `Custom ${m.name} expedition truck fit outs on the Gold Coast: drawers on Teflon slides, fridge, dual battery system and water, designed in 3D and installed.`
      : `Custom ${m.name} ${what} on the Gold Coast: ${m.body === 'ute' ? 'canopy drawers' : 'drawers'} on Teflon slides, fridge, dual battery system and water, designed in 3D and installed.`,
    headline: `${m.name} ${m.body === 'ute' ? 'Canopy Fit Out' : 'Fit Out'} Gold Coast`,
    category: category[m.body],
    categoryLabel: label[m.body],
    features: [...templateFeatures[m.body]],
    vehicles: [],
    heroImages: [],
    order,
    isCategory: false,
    draft: false,
  };
}

export async function getFitOutPages(): Promise<FitOutPage[]> {
  const entries = (await getCollection('services', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);
  const pages: FitOutPage[] = entries.map((entry) => ({ id: entry.id, data: entry.data, entry, models: models.filter((m) => m.fitOut === entry.id) }));
  const have = new Set(pages.map((p) => p.id));
  models.forEach((m, i) => {
    if (!m.fitOut || have.has(m.fitOut)) return;
    have.add(m.fitOut);
    pages.push({ id: m.fitOut, data: templateData(m, 100 + i), models: models.filter((x) => x.fitOut === m.fitOut) });
  });
  return pages;
}
