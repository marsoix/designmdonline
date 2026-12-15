import fs from "node:fs";
import path from "node:path";
import { splitFrontmatter } from "./yaml.mjs";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const DESIGN_DIR = path.join(ROOT, "design-md");
const README_PATH = path.join(ROOT, "README.md");

export const REPO_URL = "https://github.com/VoltAgent/awesome-design-md";
export const GETDESIGN_URL = "https://getdesign.md";

const CATEGORY_OVERRIDES = {
  slack: {
    name: "Slack",
    category: "Productivity & SaaS",
    description:
      "Workplace messaging. Deep aubergine, cream-lavender gradients, calm pill CTAs.",
  },
};

/* -------------------------------------------------------------------------- */
/* README catalog                                                             */
/* -------------------------------------------------------------------------- */

function parseReadmeCatalog() {
  const text = fs.readFileSync(README_PATH, "utf8");
  const entries = [];
  let category = null;
  let inside = false;

  for (const line of text.split(/\r?\n/)) {
    if (/^##\s+Collection\s*$/.test(line)) {
      inside = true;
      continue;
    }
    if (inside && /^##\s+/.test(line)) break;
    if (!inside) continue;

    const heading = line.match(/^###\s+(.+?)\s*$/);
    if (heading) {
      category = heading[1];
      continue;
    }

    const item = line.match(/^-\s+\[\*\*(.+?)\*\*\]\((.+?)\)\s*[-–—]\s*(.+)$/);
    if (!item) continue;

    const url = item[2];
    const slug = url.match(
      /(?:design-md\/|\/)([^/]+)\/(?:DESIGN\.md|design-md)(?:[?#].*)?$/,
    )?.[1];
    if (!slug) continue;

    entries.push({
      slug,
      name: item[1],
      description: item[3].trim(),
      category: category || "Uncategorized",
    });
  }

  return entries;
}

/* -------------------------------------------------------------------------- */
/* Colors                                                                     */
/* -------------------------------------------------------------------------- */

const HEX_RE = /^#([0-9a-fA-F]{3,8})$/;

function normalizeHex(value) {
  const match = String(value ?? "").trim().match(HEX_RE);
  if (!match) return null;
  let hex = match[1];
  if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
  if (hex.length === 4) hex = hex.slice(0, 3).split("").map((c) => c + c).join("");
  if (hex.length === 6) return `#${hex.toLowerCase()}`;
  if (hex.length === 8) return `#${hex.slice(0, 6).toLowerCase()}`;
  return null;
}

function titleCase(value) {
  return String(value)
    .replace(/[-_/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function colorRole(key, name) {
  const value = `${key || ""} ${name || ""}`.toLowerCase();
  if (/(success|positive|error|negative|danger|warning|warn|info|announce|semantic|special)/.test(value)) {
    return "Semantic";
  }
  if (/(hairline|border|divider|stroke|outline|separator|rule)/.test(value)) {
    return "Border";
  }
  if (/(canvas|background|surface|paper|cream|elevated|overlay|\bbg\b|card|base)/.test(value)) {
    return "Surface";
  }
  if (/(on-primary|on-accent|on-brand|foreground|text|ink|\bfg\b|label|caption|body|link|muted|subtle|tertiary)/.test(value)) {
    return "Text";
  }
  if (/(primary|brand|accent|action|cta|violet|purple|blue|green|red|orange|yellow|gold|teal|pink|lime|coral|mint|indigo)/.test(value)) {
    return "Brand";
  }
  return "Token";
}

function parseLegacyColors(body) {
  const section = numberedSection(body, 2);
  if (!section) return [];

  const colors = [];
  const seenHex = new Set();
  const add = (name, hex, note = "") => {
    const normalized = normalizeHex(hex);
    if (!normalized) return;
    if (name) {
      colors.push({
        key: null,
        name: name.trim(),
        hex: normalized,
        role: colorRole("", name),
        note: note.trim(),
      });
      seenHex.add(normalized);
      return;
    }
    if (seenHex.has(normalized)) return;
    seenHex.add(normalized);
    colors.push({
      key: null,
      name: "Token",
      hex: normalized,
      role: "Token",
      note: "",
    });
  };

  const named =
    /-\s+\*\*(.+?)\*\*\s*\(?\s*`?(#[0-9a-fA-F]{6,8})`?\s*\)?\s*:?\s*(.*)$/gm;
  let match;
  while ((match = named.exec(section))) {
    add(match[1], match[2], match[3].replace(/[*`]/g, ""));
  }

  const all = section.match(/#[0-9a-fA-F]{6,8}/g) || [];
  for (const hex of all) add(null, hex);

  return colors;
}

function dedupeByHex(colors) {
  const seen = new Set();
  return colors.filter((color) => {
    if (seen.has(color.hex)) return false;
    seen.add(color.hex);
    return true;
  });
}

function parsePalette(frontmatter) {
  const source = frontmatter.colors;
  if (!source || typeof source !== "object") return [];

  const colors = [];
  for (const [key, value] of Object.entries(source)) {
    const hex = normalizeHex(value);
    if (!hex) continue;
    colors.push({
      key,
      name: titleCase(key),
      hex,
      role: colorRole(key, key),
    });
  }
  return colors;
}

/* -------------------------------------------------------------------------- */
/* Typography                                                                 */
/* -------------------------------------------------------------------------- */

const GOOGLE_FONTS = new Map([
  ["inter", { name: "Inter", weights: "wght@400;500;600;700" }],
  ["dm sans", { name: "DM Sans", weights: "wght@400;500;600;700" }],
  ["dm serif display", { name: "DM Serif Display", weights: "" }],
  ["dm mono", { name: "DM Mono", weights: "wght@400;500" }],
  ["open sans", { name: "Open Sans", weights: "wght@400;500;600;700" }],
  ["sora", { name: "Sora", weights: "wght@400;500;600;700" }],
  ["geist", { name: "Geist", weights: "wght@400;500;600;700" }],
  ["geist mono", { name: "Geist Mono", weights: "wght@400;500;600;700" }],
  ["ibm plex sans", { name: "IBM Plex Sans", weights: "wght@400;500;600;700" }],
  ["ibm plex mono", { name: "IBM Plex Mono", weights: "wght@400;500;600;700" }],
  ["source sans pro", { name: "Source Sans 3", weights: "wght@400;500;600;700" }],
  ["source sans 3", { name: "Source Sans 3", weights: "wght@400;500;600;700" }],
  ["source code pro", { name: "Source Code Pro", weights: "wght@400;500;600;700" }],
  ["nunito sans", { name: "Nunito Sans", weights: "wght@400;500;600;700" }],
  ["poppins", { name: "Poppins", weights: "wght@400;500;600;700" }],
  ["jetbrains mono", { name: "JetBrains Mono", weights: "wght@400;500;600;700" }],
  ["rubik", { name: "Rubik", weights: "wght@400;500;600;700" }],
  ["roboto", { name: "Roboto", weights: "wght@400;500;700" }],
  ["outfit", { name: "Outfit", weights: "wght@400;500;600;700" }],
  ["lato", { name: "Lato", weights: "wght@400;700" }],
  ["fira sans", { name: "Fira Sans", weights: "wght@400;500;600;700" }],
  ["fira mono", { name: "Fira Mono", weights: "wght@400;500;700" }],
  ["montserrat", { name: "Montserrat", weights: "wght@400;500;600;700" }],
  ["space grotesk", { name: "Space Grotesk", weights: "wght@400;500;600;700" }],
  ["space mono", { name: "Space Mono", weights: "wght@400;700" }],
  ["titillium web", { name: "Titillium Web", weights: "wght@400;600;700" }],
  ["hind", { name: "Hind", weights: "wght@400;500;600;700" }],
  ["noto serif", { name: "Noto Serif", weights: "wght@400;500;600;700" }],
  ["instrument serif", { name: "Instrument Serif", weights: "" }],
  ["instrument sans", { name: "Instrument Sans", weights: "wght@400;500;600;700" }],
  ["shantell sans", { name: "Shantell Sans", weights: "" }],
]);

const SERIF_HINTS =
  /(serif|times|georgia|garamond|playfair|editorial|reckless|exposure|caecilia|domaine|copernicus|sentri|arizona|pp editorial|noto serif|dm serif|instrument serif|basier|aa serif|charter|palatino|book)/i;

function stripFamily(raw) {
  if (!raw) return "";
  return String(raw)
    .split(",")[0]
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveFont(rawFamily) {
  const name = stripFamily(rawFamily);
  if (!name) {
    return {
      name: "System Sans",
      kind: "sans",
      google: null,
      stack: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
    };
  }

  const lookup = name.toLowerCase();
  let google = null;

  const googleKeys = [...GOOGLE_FONTS.keys()].sort((a, b) => b.length - a.length);
  for (const key of googleKeys) {
    if (
      lookup === key ||
      lookup === `${key} variable` ||
      lookup === `${key} vf` ||
      lookup === `${key} display` ||
      lookup === `${key} text` ||
      lookup === `${key} pro` ||
      lookup.startsWith(`${key} `)
    ) {
      google = GOOGLE_FONTS.get(key);
      break;
    }
  }
  if (!google && lookup === "inter variable") google = GOOGLE_FONTS.get("inter");
  if (!google && lookup === "source sans") google = GOOGLE_FONTS.get("source sans 3");

  const kind = /mono|code|console/i.test(name)
    ? "mono"
    : SERIF_HINTS.test(name)
      ? "serif"
      : "sans";

  const fallback =
    kind === "serif"
      ? 'Georgia, "Times New Roman", serif'
      : kind === "mono"
        ? 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace'
        : '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif';

  return {
    name,
    kind,
    google: google?.name ?? null,
    weights: google?.weights ?? "",
    stack: google ? `"${google.name}", ${fallback}` : fallback,
  };
}

function numericSize(value) {
  const match = String(value ?? "").match(/([\d.]+)\s*(px|rem|em)?/);
  if (!match) return null;
  const number = Number.parseFloat(match[1]);
  if (!Number.isFinite(number)) return null;
  const unit = match[2] || "px";
  if (unit === "rem" || unit === "em") return number * 16;
  return number;
}

function cleanCssValue(value) {
  if (value === undefined || value === null) return "";
  return String(value).trim();
}

function parseFrontmatterTypography(frontmatter) {
  const source = frontmatter.typography;
  if (!source || typeof source !== "object") return { styles: [], fonts: {} };

  const styles = [];
  const fonts = {};
  for (const [role, spec] of Object.entries(source)) {
    if (!spec || typeof spec !== "object") continue;
    const family = stripFamily(spec.fontFamily);
    if (family && !fonts[role]) fonts[role] = family;
    styles.push({
      role,
      label: titleCase(role),
      family: family || "System Sans",
      font: resolveFont(spec.fontFamily),
      size: cleanCssValue(spec.fontSize),
      sizePx: numericSize(spec.fontSize),
      weight: cleanCssValue(spec.fontWeight),
      lineHeight: cleanCssValue(spec.lineHeight),
      letterSpacing: cleanCssValue(spec.letterSpacing),
    });
  }
  return { styles, fonts };
}

function splitLegacyRow(row) {
  let value = row.trim();
  if (value.startsWith("|")) value = value.slice(1);
  if (value.endsWith("|")) value = value.slice(0, -1);
  return value.split("|").map((cell) => cell.trim());
}

function parseLegacyTypography(body) {
  const section = numberedSection(body, 3);
  if (!section) return { styles: [], fonts: {} };

  const fonts = {};
  const fontLines = section.split("\n").filter((line) => /\*\*.+\*\*.*`/.test(line));
  for (const line of fontLines) {
    const match = line.match(/-\s+\*\*(.+?)\*\*:\s*`([^`]+)`/);
    if (match) fonts[match[1].trim()] = stripFamily(match[2]);
  }

  const lines = section.split("\n");
  const tableStart = lines.findIndex((line) => /^\s*\|/.test(line));
  const styles = [];

  if (tableStart !== -1) {
    const headers = splitLegacyRow(lines[tableStart]).map((h) =>
      h.toLowerCase().replace(/[^a-z ]/g, "").trim(),
    );
    for (let i = tableStart + 2; i < lines.length; i++) {
      const line = lines[i];
      if (!/^\s*\|/.test(line)) break;
      const cells = splitLegacyRow(line);
      if (!cells.some(Boolean)) continue;
      const row = {};
      headers.forEach((header, index) => {
        row[header] = cells[index] ?? "";
      });
      const role = row.role || row.name || `Style ${styles.length + 1}`;
      const family = stripFamily(row.font || "");
      const size = row.size || "";
      styles.push({
        role: role.toLowerCase().replace(/\s+/g, "-"),
        label: role,
        family: family || Object.values(fonts)[0] || "System Sans",
        font: resolveFont(family),
        size,
        sizePx: numericSize(size),
        weight: (row.weight || "").replace(/[^\d]/g, "") || "",
        lineHeight: row["line height"] || "",
        letterSpacing: row["letter spacing"] || "",
      });
    }
  }

  if (!styles.length) {
    const display = fonts.Display || fonts.display || Object.values(fonts)[0] || "";
    const bodyFont = fonts["UI / Body"] || fonts.Body || fonts["UI/Body"] || display;
    if (display) {
      styles.push({
        role: "display",
        label: "Display",
        family: display,
        font: resolveFont(display),
        size: "48px",
        sizePx: 48,
        weight: "700",
        lineHeight: "1.1",
        letterSpacing: "-0.02em",
      });
    }
    if (bodyFont) {
      styles.push({
        role: "body",
        label: "Body",
        family: bodyFont,
        font: resolveFont(bodyFont),
        size: "16px",
        sizePx: 16,
        weight: "400",
        lineHeight: "1.5",
        letterSpacing: "0",
      });
    }
  }

  return { styles, fonts };
}

function pickTypeStyles(styles) {
  if (!styles.length) return [];
  const picked = [];
  const add = (style) => {
    if (style && !picked.includes(style)) picked.push(style);
  };

  const byRole = (regex) => styles.filter((style) => regex.test(style.role));

  add(byRole(/display|hero|h1|title-xl|heading-1|statement/)[0]);
  add(byRole(/heading-lg|heading-md|h2|h3|section|title/)[0]);
  add(styles.find((style) => style.role === "body"));
  add(byRole(/body-md|body-lg|body-sm|body-base/)[0]);
  add(byRole(/caption|micro|small|label/)[0]);
  add(byRole(/mono|code/)[0]);

  for (const style of styles) {
    if (picked.length >= 9) break;
    add(style);
  }

  return picked.slice(0, 9);
}

function selectFonts(styles) {
  const display =
    styles.find((style) => /display|hero|h1|statement/i.test(style.role)) ||
    [...styles].sort((a, b) => (b.sizePx || 0) - (a.sizePx || 0))[0] ||
    styles[0];
  const body =
    styles.find((style) => style.role === "body") ||
    styles.find((style) => /body-md|body-lg|body-base/i.test(style.role)) ||
    styles.find((style) => (style.sizePx || 0) >= 15 && (style.sizePx || 0) <= 20) ||
    styles[0];

  return { display, body };
}

/* -------------------------------------------------------------------------- */
/* Shapes & spacing                                                           */
/* -------------------------------------------------------------------------- */

function parseRadii(frontmatter, body) {
  if (frontmatter.rounded && typeof frontmatter.rounded === "object") {
    return Object.entries(frontmatter.rounded)
      .map(([name, value]) => ({ name: titleCase(name), value: cleanCssValue(value) }))
      .filter((token) => token.value);
  }

  const counts = new Map();
  for (const line of String(body).split("\n")) {
    if (!/radius|rounded/i.test(line)) continue;
    const matches = line.match(/\d+(?:\.\d+)?(?:px|rem|em|%)|9999px|50%/g) || [];
    for (const value of matches) {
      counts.set(value, (counts.get(value) || 0) + 1);
    }
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([value]) => ({
      name: value === "50%" ? "Circle" : "Radius",
      value,
    }));
}

function parseSpacing(frontmatter, body) {
  if (frontmatter.spacing && typeof frontmatter.spacing === "object") {
    return Object.entries(frontmatter.spacing)
      .map(([name, value]) => ({ name: titleCase(name), value: cleanCssValue(value) }))
      .filter((token) => token.value);
  }

  const section = numberedSection(body, 5);
  if (!section) return [];
  const line = section
    .split("\n")
    .find((value) => (value.match(/\d+(?:\.\d+)?(?:px|rem|em)/g) || []).length >= 2);
  if (!line) return [];
  const values = line.match(/\d+(?:\.\d+)?(?:px|rem|em)/g) || [];
  return [...new Set(values)].map((value) => ({ name: value, value }));
}

/* -------------------------------------------------------------------------- */
/* Theme resolution                                                           */
/* -------------------------------------------------------------------------- */

function hexToRgb(hex) {
  const normalized = String(hex).replace("#", "");
  const full =
    normalized.length === 3
      ? normalized.split("").map((c) => c + c).join("")
      : normalized;
  return {
    r: Number.parseInt(full.slice(0, 2), 16),
    g: Number.parseInt(full.slice(2, 4), 16),
    b: Number.parseInt(full.slice(4, 6), 16),
  };
}

function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const channel = (value) => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function saturation(hex) {
  const { r, g, b } = hexToRgb(hex);
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  if (max === min) return 0;
  const light = (max + min) / 2;
  return light > 0.5 ? (max - min) / (2 - max - min) : (max - min) / (max + min);
}

function contrastRatio(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function readableOn(hex) {
  return luminance(hex) > 0.55 ? "#121212" : "#ffffff";
}

function mix(hexA, hexB, amount = 0.5) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const blend = (channel) =>
    Math.round(a[channel] * (1 - amount) + b[channel] * amount)
      .toString(16)
      .padStart(2, "0");
  return `#${blend("r")}${blend("g")}${blend("b")}`;
}

function pickByNames(colors, candidates, { exactOnly = false } = {}) {
  const normalized = colors.map((color) => ({
    ...color,
    search: `${color.key || ""} ${color.name || ""}`.toLowerCase(),
  }));

  for (const candidate of candidates) {
    const exact = normalized.find((color) => color.key === candidate);
    if (exact) return exact;
  }
  if (exactOnly) return null;

  for (const candidate of candidates) {
    const partial = normalized.find((color) =>
      color.search.split(/\s+/).includes(candidate),
    );
    if (partial) return partial;
  }

  return null;
}

function lightestColor(colors) {
  return colors.reduce(
    (best, color) => (luminance(color.hex) > luminance(best.hex) ? color : best),
    colors[0] || null,
  );
}

function darkestColor(colors) {
  return colors.reduce(
    (best, color) => (luminance(color.hex) < luminance(best.hex) ? color : best),
    colors[0] || null,
  );
}

function resolveTheme(colors, typeStyles, tagline) {
  const taglineSaysDark = /(dark|near-black|midnight|night|black canvas|black background)/i.test(
    tagline || "",
  );
  const keyed = colors.some((color) => color.key);
  const pick = (candidates) =>
    pickByNames(colors, candidates, { exactOnly: keyed });
  const hasCanvas = Boolean(
    pick(["canvas", "background", "bg", "base", "paper", "page"]),
  );

  let canvasEntry = pick([
    "canvas",
    "background",
    "bg",
    "base",
    "paper",
    "page",
    "surface-0",
    "surface-base",
  ]);

  if (!keyed) {
    const has = (color, regex) =>
      regex.test(`${color.name || ""} ${color.note || ""}`);
    const noteCanvas =
      colors.find((color) =>
        has(color, /(primary canvas|page canvas|canvas (color|surface)|default .*background|body background|page background)/i),
      ) ||
      colors.find((color) => /canvas|background/i.test(color.name || "")) ||
      colors.find((color) =>
        has(color, /(background surface|deepest background|primary background)/i),
      ) ||
      colors.find(
        (color) =>
          has(color, /background/i) &&
          !has(color, /(text|button|foreground|ink)/),
      ) ||
      colors.find(
        (color) =>
          has(color, /primary surface/i) &&
          luminance(color.hex) > 0.6,
      );
    if (noteCanvas) canvasEntry = noteCanvas;
  }

  if (!canvasEntry && !hasCanvas && taglineSaysDark) {
    const candidates = colors.filter(
      (color) => !/white|silver|platinum|light|ice|pale/i.test(color.name || ""),
    );
    canvasEntry = darkestColor(candidates.length ? candidates : colors);
  }

  const canvas = canvasEntry?.hex || (taglineSaysDark ? "#0d0d0e" : "#ffffff");

  const inkEntry = pick([
    "ink",
    "text",
    "foreground",
    "fg",
    "text-primary",
    "ink-primary",
    "charcoal",
    "near-black",
    "black",
  ]);
  const noteInk = !keyed
    ? colors.find((color) =>
        /(primary text|text-base|foreground|body text|headings and body|primary ink)/i.test(
          `${color.name || ""} ${color.note || ""}`,
        ),
      )
    : null;
  let ink =
    noteInk?.hex ||
    inkEntry?.hex ||
    (luminance(canvas) < 0.45
      ? lightestColor(colors)?.hex
      : darkestColor(colors)?.hex) ||
    (luminance(canvas) < 0.45 ? "#f5f5f5" : "#161616");
  if (contrastRatio(ink, canvas) < 4.5) {
    ink = readableOn(canvas);
  }

  const canvasLuminance = luminance(canvas);
  const isDark =
    canvasLuminance < 0.45 && luminance(ink) > canvasLuminance;

  const primaryEntry = pick([
    "primary",
    "brand",
    "accent",
    "action",
    "cta",
  ]);
  const notePrimary = !keyed
    ? colors.find((color) =>
        /(primary cta|primary brand|brand accent|primary action|main brand|primary conversion|cta button|primary button)/i.test(
          `${color.name || ""} ${color.note || ""}`,
        ),
      )
    : null;
  let primary = notePrimary?.hex || primaryEntry?.hex;
  if (!primary) {
    const saturated = colors.find(
      (color) =>
        saturation(color.hex) > 0.3 &&
        color.hex !== canvas &&
        color.hex !== ink &&
        contrastRatio(color.hex, canvas) > 1.2,
    );
    primary = saturated?.hex || ink;
  }
  if (contrastRatio(primary, canvas) < 1.05) {
    primary = ink;
  }

  const onPrimaryEntry = pick([
    "on-primary",
    "primary-foreground",
    "text-on-primary",
    "on-accent",
    "on-brand",
  ]);
  const onPrimary = onPrimaryEntry?.hex || readableOn(primary);

  const surfaceEntry = pick([
    "surface-card",
    "surface-1",
    "surface",
    "card",
    "elevated",
    "surface-elev",
    "surface-2",
    "surface-container",
  ]);
  const noteSurfaceCandidates = [];
  if (!keyed) {
    for (const color of colors) {
      const label = `${color.name || ""} ${color.note || ""}`;
      if (color.hex === canvas || color.hex === ink) continue;
      if (/(border|outline|divider|text|logo|placeholder|disabled)/i.test(label)) {
        continue;
      }
      if (/(card surface|card background|cards?|modal|panel|container|elevated)/i.test(label)) {
        noteSurfaceCandidates.push(color);
      }
    }
    for (const color of colors) {
      const label = `${color.name || ""} ${color.note || ""}`;
      if (color.hex === canvas || color.hex === ink) continue;
      if (/(border|outline|divider|text|logo|placeholder|disabled|background|canvas)/i.test(label)) {
        continue;
      }
      if (/surface/i.test(label) && !noteSurfaceCandidates.includes(color)) {
        noteSurfaceCandidates.push(color);
      }
    }
  }
  const noteSurface =
    noteSurfaceCandidates.find((color) =>
      isDark ? luminance(color.hex) < 0.4 : luminance(color.hex) > 0.6,
    ) || noteSurfaceCandidates[0];
  let surface =
    noteSurface?.hex ||
    surfaceEntry?.hex ||
    mix(canvas, ink, isDark ? 0.07 : 0.04);
  if (surface === canvas) surface = mix(canvas, ink, 0.06);

  const lineEntry = pick([
    "hairline",
    "hairline-base",
    "border",
    "line",
    "divider",
    "stroke",
    "outline",
  ]);
  let noteLine = null;
  if (!keyed) {
    const lineCandidates = colors.filter((color) => {
      if (color.hex === canvas) return false;
      const label = `${color.name || ""} ${color.note || ""}`;
      if (/(divider|hairline|separator|1px border|image frame)/i.test(label)) {
        return true;
      }
      return (
        /border/i.test(label) &&
        !/(button|vertical|accent|brand|logo|focus)/i.test(label)
      );
    });
    noteLine =
      lineCandidates.find((color) =>
        isDark ? luminance(color.hex) < 0.55 : luminance(color.hex) > 0.5,
      ) || lineCandidates[0];
  }
  let line = noteLine?.hex || lineEntry?.hex || mix(canvas, ink, 0.16);
  if (contrastRatio(line, canvas) < 1.1) line = mix(canvas, ink, 0.24);

  const mutedEntry = pick([
    "ink-muted",
    "text-secondary",
    "muted",
    "ink-subtle",
    "subtle",
    "text-muted",
    "ink-tertiary",
  ]);
  const noteMuted = !keyed
    ? colors.find(
        (color) =>
          color.hex !== ink &&
          /(secondary text|muted|inactive|tertiary)/i.test(
            `${color.name || ""} ${color.note || ""}`,
          ),
      )
    : null;
  let muted = noteMuted?.hex || mutedEntry?.hex || mix(ink, canvas, 0.45);
  if (contrastRatio(muted, canvas) < 2.2) muted = mix(ink, canvas, 0.3);

  const accentEntry = colors
    .filter((color) => color.hex !== primary)
    .filter((color) => saturation(color.hex) > 0.35)
    .filter((color) => contrastRatio(color.hex, canvas) > 1.2)
    .sort((a, b) => saturation(b.hex) - saturation(a.hex))[0];

  const chips = [];
  for (const value of [canvas, surface, primary, accentEntry?.hex, ink]) {
    if (value && !chips.includes(value)) chips.push(value);
  }
  for (const color of colors) {
    if (chips.length >= 5) break;
    if (!chips.includes(color.hex)) chips.push(color.hex);
  }

  const displayStyle =
    typeStyles.find((style) => /display|hero|h1|statement/i.test(style.role)) ||
    [...typeStyles].sort((a, b) => (b.sizePx || 0) - (a.sizePx || 0))[0];
  const bodyStyle =
    typeStyles.find((style) => style.role === "body") ||
    typeStyles.find((style) => /body-md|body-lg|body-base/i.test(style.role)) ||
    typeStyles[0];

  const displayFont = displayStyle?.font || resolveFont("");
  const bodyFont = bodyStyle?.font || displayFont;

  return {
    canvas,
    ink,
    primary,
    onPrimary,
    surface,
    line,
    muted,
    accent: accentEntry?.hex || primary,
    chips,
    isDark,
    mode: isDark ? "Dark" : "Light",
    displayFont,
    bodyFont,
    radius: 12,
    fontDisplay: displayFont.stack,
    fontBody: bodyFont.stack,
  };
}

/* -------------------------------------------------------------------------- */
/* Legacy helpers                                                             */
/* -------------------------------------------------------------------------- */

function numberedSection(body, number) {
  const chunks = String(body).split(/\n(?=##\s)/);
  return (
    chunks.find((chunk) => new RegExp(`^##\\s*${number}[.)]`).test(chunk.trim())) ||
    ""
  );
}

function cleanFontName(value) {
  return String(value || "")
    .replace(/\s*(analysis|design analysis|design-analysis)$/i, "")
    .replace(/-design.*$/i, "")
    .replace(/-inspired.*$/i, "")
    .trim();
}

function slugToName(slug) {
  return slug
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bAi\b/g, "AI");
}

/* -------------------------------------------------------------------------- */
/* Systems                                                                    */
/* -------------------------------------------------------------------------- */

export function loadSystems() {
  const catalog = parseReadmeCatalog();
  const catalogBySlug = new Map(catalog.map((entry) => [entry.slug, entry]));
  const folders = fs
    .readdirSync(DESIGN_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));

  const categoryOrder = [];
  for (const entry of catalog) {
    if (!categoryOrder.includes(entry.category)) categoryOrder.push(entry.category);
  }
  if (!categoryOrder.includes("Productivity & SaaS")) {
    categoryOrder.push("Productivity & SaaS");
  }

  const systems = folders.map((folder) => {
    const raw = fs.readFileSync(
      path.join(DESIGN_DIR, folder, "DESIGN.md"),
      "utf8",
    );
    const frontmatter = splitFrontmatter(raw);
    const fm = frontmatter.data || {};
    const catalogEntry = catalogBySlug.get(folder);
    const override = CATEGORY_OVERRIDES[folder];

    const name =
      override?.name ||
      catalogEntry?.name ||
      cleanFontName(fm.name) ||
      slugToName(folder);
    const category =
      override?.category || catalogEntry?.category || "Uncategorized";
    const tagline =
      override?.description ||
      catalogEntry?.description ||
      String(fm.description || "").split(/(?<=\.)\s/)[0] ||
      "A design language captured as a DESIGN.md file.";

    let body = frontmatter.body;
    if (body.startsWith("# ")) {
      body = body.replace(/^# .+\n+/, "");
    }

    const allColors = fm.colors
      ? parsePalette(fm)
      : parseLegacyColors(frontmatter.body);
    const colors = fm.colors ? allColors : dedupeByHex(allColors);
    const typography = fm.typography
      ? parseFrontmatterTypography(fm)
      : parseLegacyTypography(frontmatter.body);
    const typeStyles = pickTypeStyles(typography.styles);
    const fonts = selectFonts(typography.styles);
    const theme = resolveTheme(allColors, typography.styles, tagline);

    const radii = parseRadii(fm, frontmatter.body);
    const spacing = parseSpacing(fm, frontmatter.body);

    const radiusNames = ["Md", "Medium", "Lg", "Large", "Xl", "Sm", "Small"];
    let radiusToken = null;
    for (const name of radiusNames) {
      const found = radii.find((token) => token.name === name);
      if (found) {
        radiusToken = found;
        break;
      }
    }
    radiusToken =
      radiusToken ||
      radii.find((token) => numericSize(token.value) > 0) ||
      radii[0] ||
      { value: "12px" };
    const numericRadius = numericSize(radiusToken.value);
    if (numericRadius !== null) theme.radius = Math.min(numericRadius, 24);

    const googleFonts = [...new Set(
      typography.styles
        .flatMap((style) => [style.font.google])
        .filter(Boolean),
    )].slice(0, 4);

    return {
      slug: folder,
      folder,
      name,
      category,
      categorySlug: slugifyCategory(category),
      tagline,
      description: fm.description || tagline,
      body,
      colors,
      colorCount: colors.length,
      typeStyles,
      typeStyleCount: typography.styles.length,
      typographyStyles: typography.styles,
      fonts,
      theme,
      radii,
      spacing,
      googleFonts,
      hasFrontmatter: frontmatter.hasFrontmatter,
      generatedAt: null,
      search: [
        name,
        tagline,
        category,
        folder,
        ...typography.styles.map((style) => style.family),
        ...colors.map((color) => `${color.name} ${color.key || ""}`),
      ]
        .join(" ")
        .toLowerCase(),
      rawPath: `/design/${folder}/DESIGN.md`,
      pagePath: `/design/${folder}/`,
      githubPath: `${REPO_URL}/blob/main/design-md/${folder}/DESIGN.md`,
      getdesignPath: `${GETDESIGN_URL}/${folder}/design-md`,
    };
  });

  // Categories in README order, then any extras.
  const categories = [];
  for (const name of categoryOrder) {
    const members = systems.filter((system) => system.category === name);
    if (!members.length) continue;
    categories.push({
      name,
      slug: slugifyCategory(name),
      count: members.length,
    });
  }
  for (const system of systems) {
    if (!categories.some((category) => category.name === system.category)) {
      categories.push({
        name: system.category,
        slug: system.categorySlug,
        count: systems.filter((entry) => entry.category === system.category).length,
      });
    }
  }

  // Prev / next following the catalog order.
  const ordered = [...systems].sort((a, b) => {
    const catA = categories.findIndex((cat) => cat.name === a.category);
    const catB = categories.findIndex((cat) => cat.name === b.category);
    if (catA !== catB) return catA - catB;
    return a.name.localeCompare(b.name);
  });
  ordered.forEach((system, index) => {
    system.prev = index > 0 ? ordered[index - 1] : null;
    system.next = index < ordered.length - 1 ? ordered[index + 1] : null;
    system.position = index + 1;
  });

  return { systems, categories };
}

export function slugifyCategory(name) {
  return String(name)
    .toLowerCase()
    .replace(/&amp;/g, "and")
    .replace(/&/g, "and")
    .replace(/·/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function allFontsLink(googleFonts) {
  if (!googleFonts.length) return "";
  const families = googleFonts.map((font) => {
    const entry = [...GOOGLE_FONTS.values()].find((value) => value.name === font);
    return `family=${font.replace(/ /g, "+")}${entry?.weights ? `:${entry.weights}` : ""}`;
  });
  return `https://fonts.googleapis.com/css2?${families.join("&")}&display=swap`;
}
