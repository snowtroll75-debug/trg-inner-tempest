#!/usr/bin/env node
/**
 * verify-icons — every feat, spell and ability in the built packs shows the
 * core's artwork in this book's hue (Graham, 29 December 2026).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { artFor, CLASS_ART } from "./content/art.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ID = JSON.parse(fs.readFileSync(path.join(ROOT, "module.json"), "utf8")).id;
let checks = 0;
const failures = [];
const ok = (label, c, d = "") => { checks += 1; if (!c) failures.push(`${label}${d ? ` — ${d}` : ""}`); };
const src = path.join(ROOT, "packs-source");
const docs = fs.readdirSync(src).flatMap((p) => fs.readdirSync(path.join(src, p)).map((f) => JSON.parse(fs.readFileSync(path.join(src, p, f), "utf8"))));
const dressed = docs.filter((d) => ["feat", "spell", "ability"].includes(d.type));
const base = `modules/${ID}/assets/`;

ok("A1 there are some", dressed.length > 100, String(dressed.length));
ok("A2 each has this book's picture", dressed.every((d) => d.img.startsWith(base)), dressed.filter((d) => !d.img.startsWith(base)).map((d) => `${d.name}: ${d.img}`).slice(0, 5).join("; "));
ok("A3 each picture is shipped", dressed.every((d) => fs.existsSync(path.join(ROOT, d.img.replace(`modules/${ID}/`, "")))));
ok("A4 …the one the rule gives", dressed.every((d) => d.img === artFor(d)), dressed.filter((d) => d.img !== artFor(d)).map((d) => d.name).slice(0, 5).join("; "));
ok("A5 a feat's is its category's", dressed.filter((d) => d.type === "feat" && d.system.category.toLowerCase() !== "archetype" && !/\bheritage\b/i.test(d.system.traits)).every((d) => d.img === `${base}feats/${d.system.category.toLowerCase()}.png`));
ok("A6 every class with abilities has a picture", dressed.filter((d) => d.type === "ability" && d.system.sourceClass).every((d) => CLASS_ART[d.system.sourceClass]));
const races = docs.filter((d) => d.type === "race" && d.system?.category === "Race");
ok("A8 every race has its own portrait, and it is shipped", races.length === 4 && races.every((d) => d.img === `${base}races/${d.name.toLowerCase()}.png` && fs.existsSync(path.join(ROOT, d.img.replace(`modules/${ID}/`, "")))), races.map((d) => `${d.name}: ${d.img}`).join("; "));
const classes = docs.filter((d) => d.type === "class" && d.name !== "Dragon Companion");
ok("A9 every class has its own portrait, and it is shipped", classes.length === 5 && classes.every((d) => d.img === `${base}class-portraits/${d.name.toLowerCase()}.png` && fs.existsSync(path.join(ROOT, d.img.replace(`modules/${ID}/`, "")))), classes.map((d) => `${d.name}: ${d.img}`).join("; "));
const backgrounds = docs.filter((d) => d.type === "background");
ok("A10 each background has its own portrait, and it is shipped", backgrounds.length === 11 && backgrounds.filter((d) => d.img.startsWith(`${base}backgrounds/`) && fs.existsSync(path.join(ROOT, d.img.replace(`modules/${ID}/`, "")))).length === 11 && new Set(backgrounds.map((d) => d.img)).size === 11, backgrounds.map((d) => `${d.name}: ${d.img}`).join("; "));
const archetypes = dressed.filter((d) => d.type === "feat" && d.system.category.toLowerCase() === "archetype");
ok("A11 each archetype has a portrait of its own", archetypes.length === 21 && archetypes.every((d) => d.img.startsWith(`${base}archetypes/`)) && new Set(archetypes.map((d) => d.img)).size === 21);
const heritageDir = path.join(ROOT, "packs-source", "it-heritages");
const heritages = [...fs.readdirSync(heritageDir).map((f) => JSON.parse(fs.readFileSync(path.join(heritageDir, f), "utf8"))).filter((d) => d.type === "heritage"), ...dressed.filter((d) => d.type === "feat" && /\bheritage\b/i.test(d.system.traits))];
ok("A12 each heritage, and each feat with the Heritage trait, has a portrait of its own", heritages.length === 20 && heritages.every((d) => d.img.startsWith(`${base}heritages/`) && fs.existsSync(path.join(ROOT, "assets", "heritages", d.img.split("/").at(-1)))) && new Set(heritages.map((d) => d.img)).size === 20);
ok("A7 anything else is left alone", artFor({ type: "weapon", system: {} }) === null);

if (failures.length) { console.log(`verify-icons: ${checks} checks — ${failures.length} FAILED`); for (const f of failures) console.log(`  ✗ ${f}`); process.exit(1); }
console.log(`verify-icons: ${checks} checks — all green (${dressed.length} entries).`);
