// next/link and next/image auto-prefix the app's basePath, but a raw <img src="/...">
// does not - GitHub Pages project sites are served from a /<repo> subpath, so hardcoded
// absolute asset paths need this prefix applied by hand.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function withBasePath(path) {
  return `${BASE_PATH}${path}`;
}
