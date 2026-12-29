/**
 * THE BOOK'S ICONS (Graham, 29 December 2026): feats, spells and abilities
 * show TRG Prime's own artwork in this book's hue, as Pillars of Faith's do.
 * The pictures are assets/, made by tools/recolour-core-art.py.
 *
 *   a feat      its category's medallion; an archetype's, that archetype's
 *               portrait (Graham's, 29 December 2026);
 *   a heritage  its portrait (Graham's, the same day), and so with a feat that
 *               has the Heritage trait;
 *   a spell     its school's picture (the first it prints), else the spell book;
 *   an ability  a class's: its class's picture; a race's, an archetype's or
 *               a feat's: that medallion;
 *   a race      its own portrait, Graham's (29 December 2026).
 *
 * A class of this book borrows the core class picture nearest to it. Pure.
 */
const BASE = "modules/trg-inner-tempest/assets";
const SCHOOLS = Object.freeze(["alteration", "enchantment", "insight", "invocation", "shadow", "soul", "translocation", "warding"]);
const FEAT_ART = Object.freeze(["archetype", "class", "general", "racial"]);

/** Class name → the core class whose picture it borrows. */
export const CLASS_ART = Object.freeze({
  "Disciple": "fighter",
  "Ghostwalker": "rogue",
  "Kensai": "fighter",
  "Mystic": "cleric",
  "Oathblade": "crusader",
  "Monastic Path": "fighter",
  "Technique": "fighter"
});

const words = (v) => String(v ?? "").split(/[,;]/).map((t) => t.trim().toLowerCase()).filter(Boolean);
const medallion = (kind) => `${BASE}/feats/${FEAT_ART.includes(kind) ? kind : "class"}.png`;

/** The classes with a portrait of their own, Graham's (29 December 2026). */
const PORTRAIT_CLASSES = Object.freeze(["Disciple", "Ghostwalker", "Kensai", "Mystic", "Oathblade"]);

/** Backgrounds no picture was supplied for (Graham's, 29 December 2026). */
const NO_PORTRAIT = Object.freeze([]);

/** The document's icon, or null for a kind this rule does not dress. */
export function artFor(doc) {
  const category = String(doc?.system?.category ?? "").trim().toLowerCase();
  if (doc?.type === "feat" && category === "archetype") return `${BASE}/archetypes/${doc.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
  if (doc?.type === "heritage" || (doc?.type === "feat" && words(doc.system?.traits).includes("heritage"))) return `${BASE}/heritages/${doc.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
  if (doc?.type === "feat") return medallion(category);
  if (doc?.type === "spell") {
    const school = words(doc.system?.traits).find((t) => SCHOOLS.includes(t));
    return school ? `${BASE}/spells/${school}.svg` : `${BASE}/classes/wizard.png`;
  }
  if (doc?.type === "ability") {
    const picture = CLASS_ART[doc.system?.sourceClass] ?? CLASS_ART[doc.system?.category];
    return picture ? `${BASE}/classes/${picture}.png` : medallion(category);
  }
  if (doc?.type === "class" && PORTRAIT_CLASSES.includes(doc.name)) return `${BASE}/class-portraits/${doc.name.toLowerCase()}.png`;
  if (doc?.type === "background" && !NO_PORTRAIT.includes(doc.name)) return `${BASE}/backgrounds/${doc.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
  if (doc?.type === "race" && category === "race") return `${BASE}/races/${String(doc.name).toLowerCase()}.png`;
  return null;
}
