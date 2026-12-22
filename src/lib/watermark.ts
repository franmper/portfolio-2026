// The logo (public/images/F.svg) without its background square, with a dark outline so it reads on any photo.
const PATH = "M54 20H78V47M22 53V80H46M43 68V37H62M43 51H58";

const mark = `<g fill="none" stroke-linecap="square"><path d="${PATH}" stroke="#000" stroke-opacity=".4" stroke-width="6"/><path d="${PATH}" stroke="#fff" stroke-width="3.2"/></g>`;

const dataUri = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

/** A single logo, cropped to its edges. */
export const logoMark = dataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="17 15 66 70">${mark}</svg>`);

/** Repeating pattern with staggered logos, to cover the whole screen. */
export const logoPattern = dataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><g opacity=".7">${mark}<g transform="translate(120 120)">${mark}</g></g></svg>`,
);
