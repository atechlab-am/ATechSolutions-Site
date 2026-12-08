import { fr } from './fr';
import { en } from './en';
import { routes, routeKeyFromPath, normalizePath, localeFromPath, sectorUrl, townBase, townUrl, type Locale } from './routes';
import { sectors } from '../data/sectors';
import { townPages } from '../data/towns';

export * from './routes';

/** Twin of a page in another language; also resolves sector pages (/secteurs/<slug>, /en/sectors/<slug>) and town pages (/region/<slug>, /en/area/<slug>). Shadows routes.ts twinUrl. */
export function twinUrl(pathname: string, target: Locale): string | undefined {
  const key = routeKeyFromPath(pathname);
  if (key) return routes[key][target];
  const path = normalizePath(pathname);
  const from = localeFromPath(path);
  const sectorPrefix = `${routes.sectors[from]}/`;
  if (path.startsWith(sectorPrefix)) {
    const sector = sectors.find((s) => s.slug[from] === path.slice(sectorPrefix.length));
    return sector ? sectorUrl(sector.slug[target], target) : undefined;
  }
  const townPrefix = `${townBase[from]}/`;
  if (path.startsWith(townPrefix)) {
    const page = townPages.find((p) => p.slug[from] === path.slice(townPrefix.length));
    return page ? townUrl(page.slug[target], target) : undefined;
  }
  return undefined;
}

const ui = { fr, en } as const;

export function useUi(locale: Locale) {
  return ui[locale];
}
