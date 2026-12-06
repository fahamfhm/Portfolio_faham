import fs from "fs";
import path from "path";

const files = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    const s = fs.statSync(p);
    if (s.isDirectory()) walk(p);
    else if (/\.(tsx|ts)$/.test(f)) files.push(p);
  }
})("src");

const css = ["base", "layout", "sections"]
  .map((n) => fs.readFileSync("src/styles/" + n + ".css", "utf8"))
  .join("\n");

const used = new Set();
for (const f of files) {
  const t = fs.readFileSync(f, "utf8");
  for (const m of t.matchAll(/className="([^"]*)"/g)) {
    m[1].split(/\s+/).forEach((c) => c && used.add(c));
  }
  for (const m of t.matchAll(/className=\{`([^`]*)`\}/g)) {
    m[1].split(/\s+/).forEach((c) => {
      if (c && !c.includes("$")) used.add(c);
    });
  }
  for (const m of t.matchAll(/className=\{"([^"]*)"\}/g)) {
    m[1].split(/\s+/).forEach((c) => c && used.add(c));
  }
}

const defined = new Set();
for (const m of css.matchAll(/\.([a-zA-Z][\w-]*)/g)) defined.add(m[1]);

const missing = [...used].filter((c) => !defined.has(c));
console.log("MISSING CSS CLASSES:");
console.log(missing.join("\n") || "(none)");

const unused = [...defined].filter((c) => !used.has(c) && !c.startsWith("is-") && !c.includes("-"));
console.log("\nPOSSIBLY UNUSED:", unused.join(", ") || "(none)");
