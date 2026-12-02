export interface StudioImageItem {
  id: string;
  previewUrl: string; // Local blob URL for files, or direct URL for links
  file?: File;        // Present if uploaded from device (sent to ImgBB on submit)
  source: "upload" | "link";
}

export interface StudioFormState {
  title: string;
  category: string;
  capacity: string;
  hourlyRate: string;
  securityDeposit: string;
  area: string;
  address: string;
  instantBook: boolean;
  amenities: string[];
  overview: string;
}

export interface StudioBooking {
  _id?: string;
  id?: string;
  studioId: string;
  studioTitle: string;
  hostEmail?: string;
  guestEmail: string;
  guestName?: string;
  date: string;
  startTime: string;
  hours: number;
  hourlyRate: number;
  securityDeposit?: number;
  totalAmount: number;
  status?: string;
  createdAt?: string;
}

export interface NewStudioPayload {
  title: string;
  category: string;
  capacity: number;
  hourlyRate: number;
  securityDeposit: number;
  area: string;
  address: string;
  instantBook: boolean;
  images: [string, string, string]; // Strictly 3 image URLs
  amenities: string[];
  overview: string;
  hostEmail: string;
  hostName: string;
  hostImage?: string | null;
  createdAt: string;
}

export const STUDIO_CATEGORIES = [
  "Photo Studio",
  "Film & Video Stage",
  "Podcast & Audio Room",
  "Daylight Loft",
  "Cyclorama Studio",
  "Creative Event Space",
] as const;

export const PRESET_AMENITIES = [
  "High-Speed WiFi",
  "Air Conditioning",
  "Freight Elevator",
  "Hair & Makeup Vanity",
  "Soundproof Isolation",
  "Profoto Lighting Kit",
  "Private Dressing Room",
  "Kitchenette & Espresso Bar",
  "C-Stands & Sandbags",
  "Green Room Lounge",
  "Ground Floor Loading Bay",
  "4K / Multi-Cam Setup",
] as const;