/**
 * Prefix a public-asset path with the configured basePath, if any.
 * basePath is set at build time via NEXT_PUBLIC_BASE_PATH (see next.config.mjs).
 * Required because raw <video src="/foo.mp4"> isn't auto-prefixed by Next.js.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE}${clean}`;
}
