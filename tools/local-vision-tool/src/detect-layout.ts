import sharp from "sharp";

export async function detectLayout(imagePath: string) {
  const meta = await sharp(imagePath).metadata();
  const w = meta.width ?? 0;
  const h = meta.height ?? 0;
  return [
    { id: "top_nav_hypothesis", bbox: [0, 0, w, Math.round(h * 0.12)], role: "navigation" },
    { id: "hero_hypothesis", bbox: [Math.round(w * 0.18), Math.round(h * 0.12), Math.round(w * 0.64), Math.round(h * 0.48)], role: "hero_focus" },
    { id: "left_edge_decoration_zone", bbox: [0, 0, Math.round(w * 0.18), h], role: "decorative_or_empty" },
    { id: "right_edge_decoration_zone", bbox: [Math.round(w * 0.82), 0, Math.round(w * 0.18), h], role: "decorative_or_empty" }
  ];
}
