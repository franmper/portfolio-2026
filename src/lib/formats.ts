// Sizes a photo can be delivered in. Shared by the site and the Studio (sanity/schemas/objects/photo.ts).
export const FORMATS = [
  { id: "press", es: "Original horizontal (prensa)", en: "Original landscape (press)" },
  { id: "story", es: "Historia", en: "Story", width: 1080, height: 1920 },
  { id: "post", es: "Posteo rectangular", en: "Portrait post", width: 1080, height: 1350 },
  { id: "square", es: "Posteo cuadrado", en: "Square post", width: 1080, height: 1080 },
] as const;

export type FormatId = (typeof FORMATS)[number]["id"];

/** The sizes chosen in the Studio, or every size when none are. The landscape original needs a landscape photo. */
export function formatsFor(chosen: FormatId[] | null | undefined, size: { width: number; height: number }) {
  if (chosen?.length) return FORMATS.filter((f) => chosen.includes(f.id));
  return FORMATS.filter((f) => f.id !== "press" || size.width > size.height);
}
