export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://nevox.pro").replace(/\/+$/, "");

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}
