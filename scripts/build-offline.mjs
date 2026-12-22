// Runs after `next build`. Lists every app file except the case images in the
// service worker, with a version made from their contents.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
const files = readdirSync(OUT, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => relative(OUT, join(f.parentPath, f.name)).split(sep).join("/"))
  .filter((f) => !f.startsWith("images/") && f !== "sw.js" && f !== ".nojekyll" && !f.startsWith("404") && !f.startsWith("_not-found"))
  .sort();

const hash = createHash("sha256");
let bytes = 0;
for (const f of files) {
  const body = readFileSync(join(OUT, f));
  bytes += body.length;
  hash.update(f).update(body);
}
// Pages are requested as folders: "case/", not "case/index.html".
const urls = files.map((f) => f.replace(/(^|\/)index\.html$/, "$1") || "./");
const sw = readFileSync(join(OUT, "sw.js"), "utf8");
const done = sw.replace("__VERSION__", hash.digest("hex").slice(0, 12)).replace("/*__FILES__*/", urls.map((u) => JSON.stringify(u)).join(","));
if (done === sw || done.includes("__FILES__")) throw new Error("public/sw.js has no placeholders to fill");
writeFileSync(join(OUT, "sw.js"), done);
console.log(`Offline: ${files.length} app files, ${(bytes / 1024).toFixed(0)} KB`);
