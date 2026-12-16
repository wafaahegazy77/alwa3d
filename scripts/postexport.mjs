// Make the static preview export (out/) work from the domain root AND from any subfolder:
// every absolute "/..." asset/link becomes relative, and webpack's public path is computed at runtime.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve(process.argv[2] || "out");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(OUT);
const ASSET = /^\/(_next|images|fonts|vendor)\//;

for (const f of files) {
  const rel = path.relative(OUT, path.dirname(f));
  const prefix = rel ? rel.split(path.sep).map(() => "..").join("/") + "/" : "./";
  if (f.endsWith(".html")) {
    let s = fs.readFileSync(f, "utf8");
    s = s.replace(/(\s(?:href|src|poster|data-src)=")(\/[^"]*)"/g, (m, a, url) => {
      if (url.startsWith("//")) return m;
      if (ASSET.test(url)) return `${a}${prefix}${url.slice(1)}"`;
      const [p, hash = ""] = url.split("#");
      const route = p.replace(/^\/|\/$/g, "");
      return `${a}${prefix}${route ? route + "/" : ""}index.html${hash ? "#" + hash : ""}"`;
    });
    s = s.replace(/url\((['"]?)\/(images|fonts)\//g, `url($1${prefix}$2/`);
    // RSC payload asset paths (stylesheets re-inserted on hydration)
    s = s.split('\\"/_next/').join('\\"' + prefix + "_next/");
    fs.writeFileSync(f, s);
  } else if (f.endsWith(".css")) {
    let s = fs.readFileSync(f, "utf8");
    s = s.replace(/url\((['"]?)\/(images|fonts|vendor|_next)\//g, `url($1${prefix}$2/`);
    fs.writeFileSync(f, s);
  } else if (/\/webpack-[^/]*\.js$/.test(f)) {
    let s = fs.readFileSync(f, "utf8");
    s = s.replace('"/_next/"', '((document.currentScript&&document.currentScript.src||"").replace(/_next\\/.*$/,"_next/")||"/_next/")');
    fs.writeFileSync(f, s);
  }
}
fs.writeFileSync(path.join(OUT, "README-UPLOAD.txt"),
`Al Waad — client preview (static HTML)
Upload the whole folder to any hosting (root or a subfolder) and open index.html.
Start at index.html — every page is <route>/index.html (20 pages).
This is a preview only; the real product is the Next.js source.
`);
console.log("post-export done:", files.length, "files");

// Some static hosts reserve "_" names: rename _next -> nx everywhere.
fs.renameSync(path.join(OUT, "_next"), path.join(OUT, "nx"));
for (const f of walk(OUT)) {
  if (!/\.(html|css|js)$/.test(f)) continue;
  const s = fs.readFileSync(f, "utf8");
  if (s.includes("_next")) fs.writeFileSync(f, s.split("_next/").join("nx/").split("_next\\/").join("nx\\/"));
}
console.log("renamed _next -> nx");
