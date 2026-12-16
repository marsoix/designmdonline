import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { loadSystems } from "./lib/data.mjs";
import { homePage, detailPage, aboutPage, notFoundPage, categoryPage, categoriesPage, insightsPage, guidePage, contactPage, privacyPage, legalNoticePage } from "./lib/pages.mjs";
import { computeInsights } from "./lib/insights.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const SITE_DIR = path.join(ROOT, "site");
const OUT = path.join(ROOT, "dist");

const baseUrl = (
  process.env.SITE_URL || "https://design-md.online"
).replace(/\/$/, "");

function write(relative, contents) {
  const target = path.join(OUT, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents);
  return target;
}

/* Content hash so a stale CDN copy can never pair old CSS with new HTML. */
function assetVersion() {
  const hash = crypto.createHash("sha256");
  for (const file of ["styles.css", "app.js", "favicon.svg"]) {
    hash.update(fs.readFileSync(path.join(SITE_DIR, "assets", file)));
  }
  return hash.digest("hex").slice(0, 10);
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildLlms(ctx) {
  const lines = [
    "# design-md.online",
    "",
    `> A browsable index of ${ctx.systems.length} real-world design systems captured as plain-text DESIGN.md files. Palettes, typography, spacing, components and voice, ready to use as context for AI coding agents.`,
    "",
    "This site is generated from the VoltAgent/awesome-design-md collection. Each system page links to a raw Markdown file that can be copied into a project and read by a coding agent.",
    "",
    "## How to use",
    "",
    "1. Pick a system and copy its DESIGN.md into the project root.",
    "2. Tell the agent to read DESIGN.md before writing UI and to treat it as the source of truth.",
    "3. Ask for one screen at a time and review the output against the file.",
    "",
    "## Categories",
    "",
    ...ctx.categories.map(
      (category) => `- ${category.name}: ${category.count} systems`,
    ),
    "",
    "## Systems",
    "",
  ];

  for (const category of ctx.categories) {
    lines.push(`### ${category.name}`, "");
    const members = ctx.systems
      .filter((system) => system.category === category.name)
      .sort((a, b) => a.name.localeCompare(b.name));
    for (const system of members) {
      lines.push(
        `- [${system.name}](${baseUrl}${system.pagePath}): ${system.tagline}`,
      );
    }
    lines.push("");
  }

  lines.push(
    "## Machine-readable data",
    "",
    `- [systems.json](${baseUrl}/data/systems.json): structured tokens, categories and links for every system.`,
    `- [Sitemap](${baseUrl}/sitemap.xml).`,
    `- [Insights](${baseUrl}/insights/): palette, typography and theme statistics computed from every file.`,
    `- [AI agent guide](${baseUrl}/guides/design-md-for-ai-agents/): how to use DESIGN.md with Cursor, Claude, OpenCode and v0.`,
    `- [About the index](${baseUrl}/about/).`,
    "",
    "## Notes",
    "",
    "Brand names and design languages belong to their respective owners. The files are independent studies for learning and prototyping, not official brand kits.",
    "",
  );

  return lines.join("\n");
}

function buildSystemsJson(ctx) {
  const data = {
    generatedAt: ctx.generatedAt,
    site: baseUrl,
    repo: ctx.repo,
    count: ctx.systems.length,
    categories: ctx.categories,
    systems: ctx.systems
      .sort((a, b) => a.position - b.position)
      .map((system) => ({
        slug: system.slug,
        name: system.name,
        category: system.category,
        categorySlug: system.categorySlug,
        tagline: system.tagline,
        url: `${baseUrl}${system.pagePath}`,
        rawUrl: `${baseUrl}${system.rawPath}`,
        githubUrl: system.githubPath,
        getdesignUrl: system.getdesignPath,
        theme: {
          canvas: system.theme.canvas,
          ink: system.theme.ink,
          primary: system.theme.primary,
          onPrimary: system.theme.onPrimary,
          surface: system.theme.surface,
          line: system.theme.line,
          muted: system.theme.muted,
          accent: system.theme.accent,
          mode: system.theme.mode,
          radius: system.theme.radius,
        },
        fonts: {
          display: system.fonts.display?.family || null,
          body: system.fonts.body?.family || null,
          google: system.googleFonts,
        },
        colors: system.colors.map((color) => ({
          key: color.key,
          name: color.name,
          hex: color.hex,
          role: color.role,
        })),
        typography: system.typographyStyles.map((style) => ({
          role: style.role,
          label: style.label,
          family: style.family,
          size: style.size,
          sizePx: style.sizePx,
          weight: style.weight,
          lineHeight: style.lineHeight,
          letterSpacing: style.letterSpacing,
          google: style.font?.google || null,
        })),
        radii: system.radii,
        spacing: system.spacing,
      })),
  };
  return `${JSON.stringify(data, null, 2)}\n`;
}

function buildSitemap(ctx) {
  const urls = [
    { loc: `${baseUrl}/`, changefreq: "weekly", priority: "1.0" },
    { loc: `${baseUrl}/categories/`, changefreq: "weekly", priority: "0.7" },
    { loc: `${baseUrl}/about/`, changefreq: "monthly", priority: "0.5" },
    ...ctx.categories.map((category) => ({
      loc: `${baseUrl}/category/${category.slug}/`,
      changefreq: "weekly",
      priority: "0.8",
    })),
    { loc: `${baseUrl}/insights/`, changefreq: "weekly", priority: "0.7" },
    {
      loc: `${baseUrl}/guides/design-md-for-ai-agents/`,
      changefreq: "monthly",
      priority: "0.7",
    },
    { loc: `${baseUrl}/contact/`, changefreq: "yearly", priority: "0.3" },
    { loc: `${baseUrl}/privacy/`, changefreq: "yearly", priority: "0.3" },
    { loc: `${baseUrl}/legal/`, changefreq: "yearly", priority: "0.3" },
    ...ctx.systems.map((system) => ({
      loc: `${baseUrl}${system.pagePath}`,
      changefreq: "monthly",
      priority: "0.7",
    })),
  ];
  const body = urls
    .map(
      (entry) => `  <url>
    <loc>${xmlEscape(entry.loc)}</loc>
    <lastmod>${ctx.date}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

function buildRedirect() {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Design systems - design-md.online</title>
<meta name="description" content="Opening the design system library: every DESIGN.md, grouped by category.">
<link rel="canonical" href="${baseUrl}/#collection">
<meta http-equiv="refresh" content="0; url=/#collection">
<meta name="robots" content="noindex">
<style>body{font-family:system-ui,sans-serif;background:#f3eee3;color:#1c1a15;display:grid;place-items:center;min-height:100vh;margin:0}a{color:#d34f27}</style>
</head>
<body><p>Opening the <a href="/#collection">design system library</a>…</p></body>
</html>
`;
}

function build() {
  const started = Date.now();
  const { systems, categories } = loadSystems();
  const now = new Date();
  const ctx = {
    systems,
    categories,
    baseUrl,
    assetVersion: assetVersion(),
    repo: "https://github.com/VoltAgent/awesome-design-md",
    getdesign: "https://getdesign.md",
    generatedAt: now.toISOString(),
    date: now.toISOString().slice(0, 10),
  };

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  write("index.html", homePage(ctx));
  write("categories/index.html", categoriesPage(ctx));
  for (const category of categories) {
    write(`category/${category.slug}/index.html`, categoryPage(ctx, category));
  }
  write("insights/index.html", insightsPage(ctx, computeInsights(systems, categories)));
  write("guides/design-md-for-ai-agents/index.html", guidePage(ctx));
  write("contact/index.html", contactPage(ctx));
  write("privacy/index.html", privacyPage(ctx));
  write("legal/index.html", legalNoticePage(ctx));
  write("about/index.html", aboutPage(ctx));
  write("404.html", notFoundPage(ctx));
  write("design/index.html", buildRedirect());

  for (const system of systems) {
    write(`design/${system.slug}/index.html`, detailPage(ctx, system));
    const source = path.join(ROOT, "design-md", system.folder, "DESIGN.md");
    write(system.rawPath.replace(/^\//, ""), fs.readFileSync(source));
  }

  fs.cpSync(path.join(SITE_DIR, "assets"), path.join(OUT, "assets"), {
    recursive: true,
  });

  const adsTxt = path.join(SITE_DIR, "ads.txt");
  if (fs.existsSync(adsTxt)) {
    write("ads.txt", fs.readFileSync(adsTxt));
  }

  write("data/systems.json", buildSystemsJson(ctx));
  write("llms.txt", buildLlms(ctx));
  write("sitemap.xml", buildSitemap(ctx));
  write(
    "robots.txt",
    `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`,
  );

  write(
    "_headers",
    `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: geolocation=(), microphone=(), camera=()

/assets/*
  Cache-Control: public, max-age=86400

/assets/styles.css
  Cache-Control: public, max-age=31536000, immutable

/assets/app.js
  Cache-Control: public, max-age=31536000, immutable

/design/*/DESIGN.md
  Content-Type: text/markdown; charset=utf-8
  Cache-Control: public, max-age=3600
`,
  );

  const pageCount = systems.length + categories.length + 10;
  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  console.log(
    `Built ${pageCount} HTML pages, ${systems.length} raw files, ${categories.length} categories in ${seconds}s → dist/`,
  );
  console.log(`Canonical base: ${baseUrl}`);
}

build();
