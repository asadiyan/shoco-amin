#!/usr/bin/env node
/* Checks data.js against the photo tree.
 *
 *   node tools/check-data.mjs
 *
 * Exits non-zero on anything that would break the page: a missing field, an
 * unknown line, a spec key the card layout does not know about, a duplicated
 * code, or a photo path with no file behind it.
 */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/* mirrors MAINS[].fields in index.html */
const LINES = {
  "سوپرمارکتی": ["perBox", "perCarton"],
  "کادویی": ["perBox", "weight", "perCarton"],
  "فله ای": ["weight", "pack", "perCarton"],
};
const LABELS = {
  perBox: "تعداد در باکس", weight: "وزن", perCarton: "تعداد در کارتن", pack: "نوع بسته‌بندی",
};
const SMALL = "-270";

const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

/* data.js declares `const PRODUCTS = [...]` for a classic <script>; harvest it */
const src = readFileSync(join(root, "data.js"), "utf8");
const sandbox = {};
vm.runInNewContext(src + "\n;globalThis.__p = PRODUCTS;", sandbox);
const products = sandbox.__p;

if (!Array.isArray(products) || !products.length) {
  console.error("data.js did not define a non-empty PRODUCTS array");
  process.exit(1);
}

const seen = new Map();
const lineCount = {};

for (const p of products) {
  const at = `#${p.code ?? "?"}`;
  if (!Number.isInteger(p.code)) fail(`${at}: code must be an integer`);
  else if (seen.has(p.code)) fail(`${at}: duplicated code (also ${seen.get(p.code)})`);
  else seen.set(p.code, p.name);

  if (!p.name) fail(`${at}: missing name`);
  if (!p.cat) fail(`${at}: missing cat`);

  const expected = LINES[p.main];
  if (!expected) {
    fail(`${at}: main "${p.main}" is not one of ${Object.keys(LINES).join(" / ")}`);
    continue;
  }
  lineCount[p.main] = (lineCount[p.main] || 0) + 1;

  if (!p.spec || typeof p.spec !== "object") {
    fail(`${at}: missing spec`);
  } else {
    for (const key of Object.keys(p.spec)) {
      if (!expected.includes(key)) {
        fail(`${at}: spec.${key} (${LABELS[key] || "?"}) does not belong to "${p.main}"`);
      }
      if (p.spec[key] === "" || p.spec[key] == null) fail(`${at}: spec.${key} is empty`);
    }
    for (const key of expected) {
      if (!p.spec[key]) warn(`${at}: no spec.${key} (${LABELS[key]}) — the card will show one pill fewer`);
    }
  }

  if (!p.exp) fail(`${at}: missing exp`);

  if (!Array.isArray(p.img)) fail(`${at}: img must be an array`);
  else {
    for (const path of p.img.filter(Boolean)) {
      if (!existsSync(join(root, path))) fail(`${at}: ${path} is not on disk`);
      const small = path.replace(/(\.[a-z]+)$/, SMALL + "$1");
      if (!existsSync(join(root, small))) {
        warn(`${at}: ${small} missing — run tools/build-images.py`);
      }
    }
    if (p.img.filter(Boolean).length < 2) warn(`${at}: only ${p.img.filter(Boolean).length} photo(s)`);
  }
}

/* photo folders vs product lines */
for (const folder of ["supermarket", "gift", "bulk"]) {
  const dir = join(root, "images/src", folder);
  if (!existsSync(dir)) fail(`images/src/${folder} is missing`);
}

console.log(`${products.length} products in ${Object.keys(lineCount).length} lines: ` +
  Object.entries(lineCount).map(([k, v]) => `${k} ${v}`).join(" · "));

for (const w of warnings) console.log(`warning  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`error    ${e}`);
  console.error(`\n${errors.length} error(s)`);
  process.exit(1);
}
console.log(`ok — ${warnings.length} warning(s)`);
