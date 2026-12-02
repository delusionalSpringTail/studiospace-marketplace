export interface Studio {
  _id?: string;
  id?: string;
  title: string;
  category: string;
  capacity: number;
  hourlyRate: number;
  securityDeposit?: number;
  area: string;
  address?: string;
  instantBook?: boolean;
  images: string[];
  amenities?: string[];
  overview?: string;
  hostEmail?: string;
  hostName?: string;
  hostImage?: string;
  createdAt?: string;
}

export const CATEGORY_OPTIONS = [
  { label: "Photo Studio", value: "photo-studio" },
  { label: "Film & Video Stage", value: "film-video-stage" },
  { label: "Podcast & Audio Room", value: "podcast-audio-room" },
  { label: "Daylight Loft", value: "daylight-loft" },
  { label: "Cyclorama Studio", value: "cyclorama-studio" },
  { label: "Creative Event Space", value: "creative-event-space" },
] as const;

export function toCategorySlug(category: string): string {
  return category
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatCategoryLabel(category: string): string {
  const matched = CATEGORY_OPTIONS.find(
    (opt) => opt.value === toCategorySlug(category)
  );
  if (matched) return matched.label;

  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}