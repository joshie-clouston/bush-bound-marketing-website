import type { EduGroup, EduPage, HubContent } from './types';

// Every content file in this folder exports `pages` (and bushman.ts the `hub` content). Loaded with a glob
// so a new group file is picked up without touching this one.
const modules = import.meta.glob<{ pages?: EduPage[]; hub?: HubContent }>(['./*.ts', '!./index.ts', '!./types.ts'], { eager: true });

export type { EduPage, EduGroup } from './types';

export const eduPages: EduPage[] = Object.values(modules).flatMap((m) => m.pages ?? []);

export const hub: HubContent = Object.values(modules).find((m) => m.hub)?.hub ?? { intro: [], sections: [], faqs: [] };

/** Order of the groups on the hub. */
export const eduGroups: EduGroup[] = ['Inverters', 'Batteries', 'Fridges', 'Solar', 'Accessories', 'Victron', 'Bushman'];

export const eduHref = (slug: string) => (slug.startsWith('/') ? slug : `/dual-battery-system/${slug}`);
export const findEduPage = (slug: string) => eduPages.find((p) => p.slug === slug);
/** True when a /dual-battery-system/... page exists (so we never link to a page that isn't built yet). */
export const eduPageExists = (href: string) => !href.startsWith('/dual-battery-system/') || !!findEduPage(href.split('/').pop()!);
