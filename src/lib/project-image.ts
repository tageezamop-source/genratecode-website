import fs from "node:fs";
import path from "node:path";

// Drop a screenshot at public/projects/<slug>.(jpg|png|webp) and it appears on that panel.
export function findImage(title: string) {
  const slug = title.toLowerCase().replace(/\s+/g, "-");
  const file = ["jpg", "png", "webp"]
    .map((ext) => slug + "." + ext)
    .find((name) => fs.existsSync(path.join(process.cwd(), "public", "projects", name)));
  return file ? "/projects/" + file : null;
}
