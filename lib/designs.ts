import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const extensions = new Set([".png", ".jpg", ".jpeg", ".webp"]);

function imageFiles(directory: string): string[] {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true })
    .filter(entry => entry.isFile() && extensions.has(path.extname(entry.name).toLowerCase()))
    .map(entry => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
}

export function getPortfolioImages(folder: "images" | "gallery") {
  const directory = path.join(process.cwd(), "public", folder);
  return imageFiles(directory).map(name => ({
    id: `${folder}/${name}`,
    image: `/${folder}/${encodeURIComponent(name)}`,
    title: path.parse(name).name.replace(/[-_]+/g, " "),
    client: path.parse(name).name.replace(/[-_]+/g, " "),
  }));
}

export function getProjectImageGroups() {
  return getPortfolioImages("images").map(item => item.image.replace("/images/", "/images/thumbs/"));
}
