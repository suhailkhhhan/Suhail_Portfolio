import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import type { Plugin } from "vite";
import { pages, site } from "./pages";

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const css =
  "@media (scripting:enabled){.page-text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}" +
  "@media (scripting:none){body{overflow:auto!important;background:#e7e5e0;color:#141416}.page-text{max-width:72ch;margin:0 auto;padding:24px;font-family:sans-serif}.page-text>*{margin:0 0 .85em}.page-text a{color:#2b36ff}}";

export function seo(): Plugin {
  let out = "dist";
  return {
    name: "seo",
    apply: "build",
    configResolved(config) {
      out = resolve(config.root, config.build.outDir);
    },
    writeBundle() {
      const shell = readFileSync(join(out, "index.html"), "utf8")
        .replace(/<title>[\s\S]*?<\/title>/i, "")
        .replace(
          /<meta\b[^>]*\b(?:name="(?:description|robots|twitter:[^"]*)"|property="og:[^"]*")[^>]*>/gi,
          ""
        )
        .replace(/<link\b[^>]*rel="canonical"[^>]*>/gi, "");

      if (!/<div id="root">\s*<\/div>/.test(shell)) {
        throw new Error('seo: no empty <div id="root"></div> in index.html');
      }

      for (const p of pages) {
        const url = site + p.path;
        const head = [
          `<title>${esc(p.title)}</title>`,
          `<meta name="description" content="${esc(p.description)}">`,
          `<link rel="canonical" href="${url}">`,
          `<meta property="og:type" content="website">`,
          `<meta property="og:title" content="${esc(p.title)}">`,
          `<meta property="og:description" content="${esc(p.description)}">`,
          `<meta property="og:url" content="${url}">`,
          `<meta property="og:image" content="${site}/og.jpg">`,
          `<meta name="twitter:card" content="summary_large_image">`,
          p.jsonLd
            ? `<script type="application/ld+json">${JSON.stringify(p.jsonLd).replace(/</g, "\\u003c")}</script>`
            : "",
          `<style>${css}</style>`,
        ]
          .filter(Boolean)
          .join("\n");

        const html = shell
          .replace("</head>", () => `${head}\n</head>`)
          .replace(
            /<div id="root">\s*<\/div>/,
            () => `<div id="root"><main class="page-text">${p.html}</main></div>`
          );

        const file = join(
          out,
          p.path === "/" ? "index.html" : `${p.path.slice(1)}.html`
        );
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, html);
      }

      const urls = pages
        .map(
          (p) =>
            `<url><loc>${site}${p.path}</loc><lastmod>${p.updated}</lastmod></url>`
        )
        .join("\n");

      writeFileSync(
        join(out, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      );
      writeFileSync(
        join(out, "robots.txt"),
        `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`
      );
    },
  };
}
