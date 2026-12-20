import { z } from "zod";
import { galleryPageImages } from "./images";

export const GALLERY_PHOTOS = [
  { img: galleryPageImages.photo1, caption: "Backyards of Northeast India" },
  { img: galleryPageImages.photo2, caption: "Resin-rich agarwood chips" },
  { img: galleryPageImages.photo3, caption: "Slow-distilled oudh oil" },
  { img: galleryPageImages.photo4, caption: "Artisan hands at work" },
  { img: galleryPageImages.photo5, caption: "Rising oudh smoke" },
  { img: galleryPageImages.photo6, caption: "Hand-rolled incense sticks" },
  { img: galleryPageImages.photo7, caption: "EcoOudh Mukhallat Blends" },
  { img: galleryPageImages.photo8, caption: "Natural agarwood" },
];

export const galleryPhotosSchema = z.array(z.object({
  img: z.string().min(1).max(6000).refine(url => {
    if (url.startsWith("/") && !url.startsWith("//")) return true;
    try { return new URL(url).protocol === "https:"; } catch { return false; }
  }, "Choose a valid photo"),
  caption: z.string().trim().max(200),
})).max(100);

export function parseGalleryPhotos(value: string) {
  try {
    const result = galleryPhotosSchema.safeParse(JSON.parse(value));
    if (result.success) return result.data;
  } catch { /* Original photos remain available for invalid legacy content. */ }
  return GALLERY_PHOTOS;
}