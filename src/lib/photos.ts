import { urlFor } from "./sanity/client";
import type { Entry, SanityPhoto } from "./sanity/types";

export interface GalleryPhoto {
  id: string;
  src: string;
  srcSet: string;
  width: number;
  height: number;
  lqip?: string;
  alt: string;
  caption?: string;
  category?: string;
  /** Page of this photo. Without it, the gallery opens the lightbox instead. */
  href?: string;
  /** Large versions for the lightbox. */
  full: { src: string; width: number; height: number }[];
}

const THUMB_WIDTHS = [300, 500, 800, 1200, 1600];
// Largest size the site links to. The full-resolution files are what the shop will sell.
export const MAX_WIDTH = 1600;
const FULL_WIDTHS = [1080, MAX_WIDTH];

/** Size of the photo after applying the crop set in the Studio. */
export function photoSize(photo: SanityPhoto) {
  const { width, height } = photo.asset.metadata.dimensions;
  const c = photo.crop;
  return c
    ? { width: Math.round(width * (1 - c.left - c.right)), height: Math.round(height * (1 - c.top - c.bottom)) }
    : { width, height };
}

export function srcSet(photo: SanityPhoto, widths = THUMB_WIDTHS) {
  const { width } = photoSize(photo);
  const usable = widths.filter((w) => w <= width);
  return (usable.length ? usable : [width]).map((w) => `${urlFor(photo).width(w).url()} ${w}w`).join(", ");
}

export function toGalleryPhoto(photo: SanityPhoto, category?: string, fallbackAlt = "", href?: string): GalleryPhoto {
  const { width, height } = photoSize(photo);
  const largest = Math.min(width, MAX_WIDTH);
  const fullWidths = FULL_WIDTHS.filter((w) => w < largest).concat(largest);
  return {
    id: photo._key ?? photo.asset._id,
    src: urlFor(photo).width(800).url(),
    srcSet: srcSet(photo),
    width,
    height,
    lqip: photo.asset.metadata.lqip,
    alt: photo.alt || fallbackAlt,
    caption: photo.caption,
    category,
    href,
    full: fullWidths.map((w) => ({
      src: urlFor(photo).width(w).url(),
      width: w,
      height: Math.round((height * w) / width),
    })),
  };
}

/** Position in the event: "<event name>, photo 12". */
export const autoName = (event: string, position: number, word: string) => `${event}, ${word} ${position}`;

export const entriesOf = (photo: SanityPhoto): Entry[] => (photo.entries ?? []).filter((e): e is Entry => e !== null);

/** "Driver #43 (Team, Car)" */
export function entryLabel({ driver, number, team, car }: Entry) {
  const [main, ...rest] = [driver, team, car].filter(Boolean);
  return [main, number && `#${number}`, rest.length > 0 && `(${rest.join(", ")})`].filter(Boolean).join(" ");
}

/** Alt text written in the Studio, or else who is in the photo plus its position in the event. */
export function photoAlt(photo: SanityPhoto, event: string, position: number, word: string) {
  return photo.alt || [...entriesOf(photo).map(entryLabel), autoName(event, position, word)].join(", ");
}

/**
 * Maps each asset to the first event (project) it belongs to, with its position in that event,
 * so category galleries can describe photos as "<event>, photo N".
 */
export function eventPositions(projects: { name: string; slug: string; photos: SanityPhoto[] }[]) {
  const map = new Map<string, { name: string; slug: string; position: number; photo: SanityPhoto }>();
  for (const project of projects) {
    project.photos.forEach((p, i) => {
      if (!map.has(p.asset._id)) map.set(p.asset._id, { name: project.name, slug: project.slug, position: i + 1, photo: p });
    });
  }
  return map;
}

/** Short id for a photo's URL. It comes from the file itself, so reordering an event never breaks links. */
export const photoId = (photo: SanityPhoto) => photo.asset._id.split("-")[1].slice(0, 10);

/** Path of a photo's page, without language prefix. */
export const photoPath = (projectSlug: string, photo: SanityPhoto) => `projects/${projectSlug}/${photoId(photo)}/`;

/** Photo for wide banners: the chosen cover, or else the first landscape photo. */
export function wideCover(project: { coverImage?: SanityPhoto; photos: SanityPhoto[] }): SanityPhoto | undefined {
  const isLandscape = (p: SanityPhoto) => photoSize(p).width > photoSize(p).height;
  return project.coverImage ?? project.photos.find(isLandscape) ?? project.photos[0];
}

export const hotspotPosition = (photo: SanityPhoto) =>
  photo.hotspot ? `${photo.hotspot.x * 100}% ${photo.hotspot.y * 100}%` : undefined;

/** Sanity dates have no time, so format them in UTC or they shift a day in Argentina. */
export const formatDate = (date: string, locale: string) =>
  new Intl.DateTimeFormat(locale.replace("_", "-"), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
