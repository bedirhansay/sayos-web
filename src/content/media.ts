/**
 * Videos and their posters are re-rendered under the same file names, and Cloudflare and the image optimizer keep a
 * file for days. A version from the files' content goes into the address instead (`/media/v/<v>/…`); next.config
 * rewrites it to the file, so a new render is a new URL everywhere and nothing is copied.
 */
export const versioned = (v: string, path: string) =>
  v ? path.replace(/^\/media\//, `/media/v/${v}/`) : path;

/** The file's own address, without the version (the blur previews are keyed by it). */
export const unversioned = (src: string) =>
  src.replace(/^\/media\/v\/[0-9a-f]+\//, "/media/");
