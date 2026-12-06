import GalleryClient from "./GalleryClient";
import type { GalleryItem } from "@/data/gallery";
import { getPortfolioImages } from "@/lib/designs";

export default function GalleryPage() {
  const items: GalleryItem[] = [...getPortfolioImages("images"), ...getPortfolioImages("gallery")]
    .sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: "base" }));

  return <GalleryClient items={items} />;
}
