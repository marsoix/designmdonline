#!/usr/bin/env node
/**
 * Static QA for the generated site.
 *
 * Verifies the catalog, internal links, canonical URLs, metadata, JSON-LD and
 * the sitemap. Exits non-zero when an error is found, so it can run in CI.
 */
import fs from "node:fs";
import path from "node:path";
import { loadSystems } from "./lib/data.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const DIST = path.join(ROOT, "dist");
const BASE = "https://design-md.online";

const errors = [];
const warnings = [];
const error = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

const decodeEntities = (value) =>
  String(value)
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

/* -------------------------------------------------------------------------- */
/* Catalog                                                                    */
/* -------------------------------------------------------------------------- */

const { systems, categories } = loadSystems();
const slugs = new Set();
const names = new Map();

for (const system of systems) {
  if (slugs.has(system.slug)) error(`Duplicate slug: ${system.slug}`);
  slugs.add(system.slug);

  if (names.has(system.name)) {
    error(`Duplicate name "${system.name}": ${names.get(system.name)} and ${system.slug}`);
  }
  names.set(system.name, system.slug);

  if (system.category === "Uncategorized") {
    error(`${system.slug}: missing README catalog entry (uncategorized)`);
  }
  if (system.colors.length < 3) error(`${system.slug}: only ${system.colors.length} colors`);
  if (system.typographyStyles.length < 3) {
    error(`${system.slug}: only ${system.typographyStyles.length} type styles`);
  }
  if (!system.tagline || system.tagline.length < 20) {
    error(`${system.slug}: tagline too short`);
  }
}

/* -------------------------------------------------------------------------- */
/* Generated HTML                                                             */
/* -------------------------------------------------------------------------- */

if (!fs.existsSync(DIST)) {
  error("dist/ does not exist - run the build first");
} else {
  const files = walk(DIST);
  const htmlFiles = files.filter((file) => file.endsWith(".html"));
  const titles = new Map();
  const descriptions = new Map();
  const canonicals = new Map();
  let externalAnchors = 0;

  const expectedPath = (file) => {
    const relative = path.relative(DIST, file).split(path.sep).join("/");
    if (relative === "404.html") return "/404.html";
    if (relative === "index.html") return "/";
    if (relative.endsWith("/index.html")) {
      const dir = relative.slice(0, -"index.html".length);
      return `/${dir}`;
    }
    return `/${relative}`;
  };

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, "utf8");
    const relative = path.relative(DIST, file).split(path.sep).join("/");
    const noindex = /<meta name="robots" content="noindex/.test(html);

    for (const match of html.matchAll(/<a\b[^>]*>/g)) {
      const tag = match[0];
      const href = tag.match(/\bhref="([^"]*)"/)?.[1];
      if (!href) continue;
      if (/^(https?:)?\/\//i.test(href) || /^(mailto|tel):/i.test(href)) {
        externalAnchors += 1;
        error(`${relative}: external anchor -> ${href}`);
        continue;
      }
      if (href.startsWith("#") || href.startsWith("data:")) continue;
      const clean = href.split("#")[0].split("?")[0];
      if (!clean) continue;
      const target = clean.startsWith("/")
        ? path.join(DIST, decodeURIComponent(clean))
        : path.resolve(path.dirname(file), decodeURIComponent(clean));
      const exists =
        fs.existsSync(target) && fs.statSync(target).isFile()
          ? true
          : fs.existsSync(path.join(target, "index.html"));
      if (!exists) error(`${relative}: broken link -> ${href}`);
    }

    for (const match of html.matchAll(/(?:href|src)="([^"]*assets\/[^"]*)"/g)) {
      const value = match[1];
      if (!value.startsWith("/") && !/^https?:/i.test(value)) {
        error(`${relative}: relative asset URL -> ${value}`);
      }
    }

    const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    if (!title) {
      error(`${relative}: missing <title>`);
    } else {
      const value = decodeEntities(title.replace(/\s+/g, " ").trim());
      if (titles.has(value)) error(`Duplicate title "${value}" in ${titles.get(value)} and ${relative}`);
      titles.set(value, relative);
      if (value.length > 90) error(`${relative}: title is ${value.length} chars`);
      else if (value.length > 68) warn(`${relative}: title is ${value.length} chars`);
    }

    const description = decodeEntities(
      html.match(/<meta name="description" content="([^"]*)"/)?.[1] || "",
    );
    if (!description) {
      error(`${relative}: missing meta description`);
    } else {
      if (descriptions.has(description)) {
        error(`Duplicate description in ${descriptions.get(description)} and ${relative}`);
      }
      descriptions.set(description, relative);
      if (description.length < 50) error(`${relative}: description is ${description.length} chars`);
      else if (description.length > 170) warn(`${relative}: description is ${description.length} chars`);
      if (description.length > 200) error(`${relative}: description is ${description.length} chars`);
      if (relative === "index.html" && (description.length < 140 || description.length > 158)) {
        error(`home: description is ${description.length} chars (expected 140-158)`);
      }
    }

    for (const tag of html.matchAll(/<img\b[^>]*>/g)) {
      if (!/\balt="[^"]*"/.test(tag[0])) error(`${relative}: <img> without alt`);
    }

    if (!noindex) {
      const canonical = html.match(/<link rel="canonical" href="([^"]*)">/)?.[1];
      if (!canonical) {
        error(`${relative}: missing canonical`);
      } else {
        const expected = `${BASE}${expectedPath(file)}`;
        if (canonical !== expected) error(`${relative}: canonical ${canonical} != ${expected}`);
        if (canonicals.has(canonical)) {
          error(`Duplicate canonical ${canonical} in ${canonicals.get(canonical)} and ${relative}`);
        }
        canonicals.set(canonical, relative);
      }
      if ((html.match(/<h1\b/g) || []).length !== 1) {
        error(`${relative}: expected exactly one <h1>`);
      }

      const headings = [...html.matchAll(/<h([1-4])\b/g)].map((match) => Number(match[1]));
      if (headings[0] !== 1) {
        error(`${relative}: first heading is h${headings[0] || "none"}`);
      }
      for (let index = 1; index < headings.length; index++) {
        if (headings[index] > headings[index - 1] + 1) {
          error(
            `${relative}: heading jump h${headings[index - 1]} -> h${headings[index]}`,
          );
        }
      }

      const meta = (name) =>
        html.match(
          new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)">`),
        )?.[1];
      for (const key of [
        "og:title",
        "og:description",
        "og:type",
        "og:url",
        "og:image",
        "og:site_name",
        "twitter:card",
        "twitter:title",
        "twitter:description",
        "twitter:image",
      ]) {
        if (!meta(key)) error(`${relative}: missing ${key}`);
      }
      if (meta("og:url") && canonical && meta("og:url") !== canonical) {
        error(`${relative}: og:url ${meta("og:url")} != canonical ${canonical}`);
      }
      for (const key of ["og:image", "twitter:image"]) {
        const value = meta(key);
        if (value && !value.startsWith(`${BASE}/`)) {
          error(`${relative}: ${key} is not absolute on ${BASE}: ${value}`);
        }
      }
    }

    const jsonLdTypes = new Set();
    for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try {
        const data = JSON.parse(match[1]);
        if (!data["@context"]) error(`${relative}: JSON-LD without @context`);
        for (const node of data["@graph"] || [data]) {
          if (node["@type"]) jsonLdTypes.add(node["@type"]);
        }
      } catch (parseError) {
        error(`${relative}: invalid JSON-LD (${parseError.message})`);
      }
    }

    if (!noindex) {
      let requiredTypes = [];
      if (relative === "index.html") {
        requiredTypes = ["WebSite", "CollectionPage", "ItemList"];
      } else if (/^category\//.test(relative) || relative === "categories/index.html") {
        requiredTypes = ["CollectionPage", "ItemList", "BreadcrumbList"];
      } else if (relative === "insights/index.html") {
        requiredTypes = ["CollectionPage", "Dataset", "BreadcrumbList"];
      } else if (relative === "guides/design-md-for-ai-agents/index.html") {
        requiredTypes = ["TechArticle", "BreadcrumbList"];
      } else if (relative === "contact/index.html") {
        requiredTypes = ["ContactPage", "BreadcrumbList"];
      } else if (relative === "privacy/index.html" || relative === "legal/index.html") {
        requiredTypes = ["WebPage", "BreadcrumbList"];
      } else if (/^design\/.+\/index\.html$/.test(relative)) {
        requiredTypes = ["TechArticle", "SoftwareSourceCode", "BreadcrumbList"];
      }
      for (const type of requiredTypes) {
        if (!jsonLdTypes.has(type)) error(`${relative}: JSON-LD missing ${type}`);
      }
    }
  }

  if (externalAnchors === 0) {
    // expected
  }

  /* Sitemap ---------------------------------------------------------------- */

  const sitemapPath = path.join(DIST, "sitemap.xml");
  if (!fs.existsSync(sitemapPath)) {
    error("dist/sitemap.xml is missing");
  } else {
    const sitemap = fs.readFileSync(sitemapPath, "utf8");
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const seen = new Set();
    for (const loc of locs) {
      if (!loc.startsWith(`${BASE}/`)) error(`sitemap: off-domain URL ${loc}`);
      if (seen.has(loc)) error(`sitemap: duplicate URL ${loc}`);
      seen.add(loc);
      const urlPath = decodeURIComponent(loc.slice(BASE.length)) || "/";
      const target =
        urlPath === "/"
          ? path.join(DIST, "index.html")
          : urlPath.endsWith("/")
            ? path.join(DIST, urlPath, "index.html")
            : path.join(DIST, urlPath);
      if (!fs.existsSync(target)) error(`sitemap: ${loc} has no matching file`);
    }
    for (const [canonical, file] of canonicals) {
      if (!seen.has(canonical)) error(`sitemap: ${canonical} (${file}) is missing`);
    }
  }

  /* Robots & social image ------------------------------------------------ */

  const robotsPath = path.join(DIST, "robots.txt");
  if (!fs.existsSync(robotsPath)) {
    error("dist/robots.txt is missing");
  } else {
    const robots = fs.readFileSync(robotsPath, "utf8");
    if (!/^User-agent: \*/m.test(robots)) error("robots.txt: missing User-agent: *");
    if (!/^Allow: \//m.test(robots)) error("robots.txt: missing Allow: /");
    if (!robots.includes(`Sitemap: ${BASE}/sitemap.xml`)) {
      error(`robots.txt: missing Sitemap: ${BASE}/sitemap.xml`);
    }
  }

  if (!fs.existsSync(path.join(DIST, "assets", "og.png"))) {
    error("OG image missing: dist/assets/og.png");
  }

  console.log(
    `Checked ${systems.length} systems, ${categories.length} categories, ${htmlFiles.length} HTML pages.`,
  );
}

if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  for (const message of warnings.slice(0, 40)) console.log(`  ! ${message}`);
  if (warnings.length > 40) console.log(`  … ${warnings.length - 40} more`);
}

if (errors.length) {
  console.error(`\n${errors.length} error(s):`);
  for (const message of errors.slice(0, 60)) console.error(`  x ${message}`);
  if (errors.length > 60) console.error(`  … ${errors.length - 60} more`);
  process.exit(1);
}

console.log("\nAll checks passed.");
