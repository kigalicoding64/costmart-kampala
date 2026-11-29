import paths from "./image-paths.json";

// Resolve historical catalogue/order URLs without mutating shared database rows.
export function imagePath(src: string | null | undefined): string | undefined {
  if (!src) return undefined;
  const mapping: Record<string, string> = paths;
  return mapping[src] ?? src;
}