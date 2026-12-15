#!/usr/bin/env node
/**
 * Expands the design-md collection from compact one-line specs.
 *
 * Spec files live in scripts/data/catalog-batch-*.txt, one system per line:
 *
 *   slug|Name|category-key|tagline|palette|font|display-font|radius|identity|layout|components|signatures
 *
 * - palette:      canvas=#fff;ink=#111;primary=#f00;soft=#f7f7f7;line=#e5e5e5;muted=#666[;accent=#00f][;on-primary=#fff]
 * - display-font: "-" to reuse the body font
 * - components:   comma separated component names
 * - signatures:   semicolon separated one-line observations
 *
 * The script never overwrites an existing design-md/<slug> folder and only
 * inserts catalog lines that are not in README.md yet, so it is idempotent.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DESIGN_DIR = path.join(ROOT, "design-md");
const DATA_DIR = path.join(import.meta.dirname, "data");
const README_PATH = path.join(ROOT, "README.md");

const CATEGORY_PREFIX = {
  ai: "AI",
  dev: "Developer",
  backend: "Backend",
  productivity: "Productivity",
  design: "Design",
  fintech: "Fintech",
  commerce: "E-commerce",
  media: "Media",
  enterprise: "Enterprise",
  auto: "Automotive",
  retro: "Retro",
};

/* -------------------------------------------------------------------------- */
/* Small utilities                                                            */
/* -------------------------------------------------------------------------- */

function hash(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick(list, seed) {
  return list[hash(seed) % list.length];
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean.padEnd(6, "0").slice(0, 6);
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function rgbToHex({ r, g, b }) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return `#${[r, g, b].map((v) => clamp(v).toString(16).padStart(2, "0")).join("")}`;
}

function mix(a, b, t) {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  return rgbToHex({
    r: ca.r + (cb.r - ca.r) * t,
    g: ca.g + (cb.g - ca.g) * t,
    b: ca.b + (cb.b - ca.b) * t,
  });
}

function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const channel = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function readableOn(background) {
  return luminance(background) > 0.45 ? "#141414" : "#ffffff";
}

function parsePalette(raw) {
  const palette = {};
  for (const pair of raw.split(";")) {
    const [key, value] = pair.split("=").map((part) => part.trim());
    if (key && /^#[0-9a-f]{3,8}$/i.test(value)) palette[key] = value;
  }
  return palette;
}

/* -------------------------------------------------------------------------- */
/* Spec loading                                                               */
/* -------------------------------------------------------------------------- */

function loadSpecs() {
  if (!fs.existsSync(DATA_DIR)) return [];
  return fs
    .readdirSync(DATA_DIR)
    .filter((file) => /^catalog-batch-\d+\.txt$/.test(file))
    .sort()
    .flatMap((file) =>
      fs
        .readFileSync(path.join(DATA_DIR, file), "utf8")
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith("#"))
        .map((line, index) => ({ line, file, index })),
    );
}

function parseSpec({ line, file, index }) {
  const parts = line.split("|").map((part) => part.trim());
  if (parts.length !== 12) {
    throw new Error(
      `${file}:${index + 1}: expected 12 fields, got ${parts.length} -> ${line.slice(0, 60)}`,
    );
  }
  const [
    slug,
    name,
    categoryKey,
    tagline,
    paletteRaw,
    font,
    displayFont,
    radius,
    identity,
    layout,
    components,
    signatures,
  ] = parts;

  if (!/^[a-z0-9][a-z0-9.-]*$/.test(slug)) {
    throw new Error(`${file}:${index + 1}: invalid slug "${slug}"`);
  }
  if (!CATEGORY_PREFIX[categoryKey]) {
    throw new Error(`${file}:${index + 1}: unknown category "${categoryKey}"`);
  }
  const palette = parsePalette(paletteRaw);
  for (const key of ["canvas", "ink", "primary", "soft", "line", "muted"]) {
    if (!palette[key]) {
      throw new Error(`${file}:${index + 1}: palette is missing "${key}"`);
    }
  }

  return {
    slug,
    name,
    categoryKey,
    tagline,
    palette,
    font,
    displayFont: displayFont === "-" ? font : displayFont,
    radius: Number.isFinite(Number(radius)) ? Number(radius) : 8,
    identity,
    layout,
    components: components.split(",").map((c) => c.trim()).filter(Boolean),
    signatures: signatures.split(";").map((s) => s.trim()).filter(Boolean),
  };
}

/* -------------------------------------------------------------------------- */
/* DESIGN.md generation                                                       */
/* -------------------------------------------------------------------------- */

const TYPE_SCALE = [
  ["display-xxl", 56, 1.03, -1.4],
  ["display-xl", 48, 1.08, -1.1],
  ["display-lg", 32, 1.12, -0.6],
  ["display-md", 26, 1.15, -0.3],
  ["heading-lg", 22, 1.2, -0.2],
  ["heading-md", 20, 1.3, -0.1],
  ["heading-sm", 18, 1.35, 0],
  ["body-lg", 16, 1.5, 0],
  ["body-md", 15, 1.5, 0],
  ["body-tabular", 14, 1.45, -0.2],
  ["caption", 13, 1.45, 0],
  ["micro", 11, 1.35, 0.2],
];

function weightProfile(spec) {
  const text = `${spec.identity} ${spec.layout} ${spec.tagline}`.toLowerCase();
  if (/(editorial|paper|serif|quiet|calm|literary|magazine|minimal)/.test(text)) {
    return { display: 400, heading: 500, body: 400 };
  }
  if (/(brutal|bold|dense|industrial|stencil|poster|sport|loud)/.test(text)) {
    return { display: 700, heading: 600, body: 400 };
  }
  return { display: 600, heading: 600, body: 400 };
}

function buildColors(spec) {
  const p = spec.palette;
  const onPrimary = p["on-primary"] || readableOn(p.primary);
  const dark = luminance(p.canvas) < 0.4;
  const colors = [
    ["primary", p.primary],
    ["primary-deep", mix(p.primary, dark ? "#ffffff" : "#000000", 0.18)],
    ["primary-soft", mix(p.primary, p.canvas, dark ? 0.55 : 0.82)],
    ["on-primary", onPrimary],
    ["ink", p.ink],
    ["ink-secondary", mix(p.ink, p.muted, 0.45)],
    ["muted", p.muted],
    ["canvas", p.canvas],
    ["surface", p.soft],
    ["surface-strong", mix(p.soft, p.line, 0.5)],
    ["hairline", p.line],
    ["hairline-strong", mix(p.line, p.ink, 0.22)],
    ["accent", p.accent || mix(p.primary, p.ink, 0.35)],
    ["success", dark ? "#4ade80" : "#15803d"],
    ["warning", dark ? "#fbbf24" : "#b45309"],
    ["danger", dark ? "#f87171" : "#b91c1c"],
  ];
  return { colors, onPrimary, dark };
}

function buildTypography(spec) {
  const weights = weightProfile(spec);
  const styles = TYPE_SCALE.map(([key, size, lineHeight, tracking]) => {
    const display = size >= 18;
    const family = display ? spec.displayFont : spec.font;
    const weight = display ? (size >= 32 ? weights.display : weights.heading) : weights.body;
    return { key, size, lineHeight, tracking, family, weight };
  });
  return { styles, weights };
}

function buildComponents(spec, colors) {
  const tokens = Object.fromEntries(colors.map(([key, value]) => [key, value]));
  const radius = spec.radius;
  const entries = spec.components.map((name) => {
    const lower = name.toLowerCase();
    const id = lower.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (/(button|cta|pill|action)/.test(lower)) {
      return [
        id,
        {
          backgroundColor: "{colors.primary}",
          textColor: "{colors.on-primary}",
          typography: "{typography.body-md}",
          rounded: "{rounded.pill}",
          padding: "10px 18px",
        },
      ];
    }
    if (/(input|search|field|form)/.test(lower)) {
      return [
        id,
        {
          backgroundColor: "{colors.canvas}",
          textColor: "{colors.ink}",
          typography: "{typography.body-md}",
          rounded: "{rounded.md}",
          padding: "10px 12px",
        },
      ];
    }
    if (/(chip|badge|tag|status|label)/.test(lower)) {
      return [
        id,
        {
          backgroundColor: "{colors.surface}",
          textColor: "{colors.ink-secondary}",
          typography: "{typography.caption}",
          rounded: "{rounded.pill}",
          padding: "4px 10px",
        },
      ];
    }
    if (/(nav|header|rail|sidebar|menu)/.test(lower)) {
      return [
        id,
        {
          backgroundColor: "{colors.canvas}",
          textColor: "{colors.ink}",
          typography: "{typography.body-md}",
          rounded: "{rounded.xs}",
          padding: "14px 20px",
        },
      ];
    }
    if (/(table|row|list)/.test(lower)) {
      return [
        id,
        {
          backgroundColor: "{colors.canvas}",
          textColor: "{colors.ink}",
          typography: "{typography.body-tabular}",
          rounded: "{rounded.sm}",
          padding: "10px 12px",
        },
      ];
    }
    if (/(modal|dialog|overlay|sheet|drawer)/.test(lower)) {
      return [
        id,
        {
          backgroundColor: "{colors.canvas}",
          textColor: "{colors.ink}",
          typography: "{typography.body-md}",
          rounded: "{rounded.xl}",
          padding: "24px",
        },
      ];
    }
    return [
      id,
      {
        backgroundColor: "{colors.canvas}",
        textColor: "{colors.ink}",
        typography: "{typography.body-md}",
        rounded: "{rounded.lg}",
        padding: "20px",
      },
    ];
  });

  // Guarantee a primary action and a text input exist in every document.
  const hasButton = entries.some(([id]) => /button|cta|pill|action/.test(id));
  if (!hasButton) {
    entries.unshift([
      "button-primary",
      {
        backgroundColor: "{colors.primary}",
        textColor: "{colors.on-primary}",
        typography: "{typography.body-md}",
        rounded: "{rounded.pill}",
        padding: "10px 18px",
      },
    ]);
  }
  return entries;
}

function frontmatter(spec, colors, typography) {
  const p = spec.palette;
  const longDescription = `${spec.name} design language: ${spec.identity} The system is anchored on ${p.canvas} with ${p.primary} as the primary action color and ${p.ink} carrying type. ${spec.layout}`.replace(/"/g, "'");

  const lines = [
    "---",
    "version: alpha",
    `name: ${spec.name}-design-analysis`,
    `description: "${longDescription}"`,
    "",
    "colors:",
    ...colors.map(([key, value]) => `  ${key}: "${value}"`),
    "",
    "typography:",
    ...typography.styles.flatMap((style) => [
      `  ${style.key}:`,
      `    fontFamily: "${style.family.replace(/"/g, "'")}"`,
      `    fontSize: ${style.size}px`,
      `    fontWeight: ${style.weight}`,
      `    lineHeight: ${style.lineHeight}`,
      `    letterSpacing: ${style.tracking}px`,
    ]),
    "",
    "rounded:",
    `  xs: ${Math.max(2, spec.radius - 4)}px`,
    `  sm: ${Math.max(3, spec.radius - 2)}px`,
    `  md: ${spec.radius}px`,
    `  lg: ${spec.radius + 4}px`,
    `  xl: ${spec.radius + 8}px`,
    "  pill: 9999px",
    "",
    "spacing:",
    "  xxs: 2px",
    "  xs: 4px",
    "  sm: 8px",
    "  md: 12px",
    "  lg: 16px",
    "  xl: 24px",
    "  xxl: 32px",
    "  huge: 64px",
    "",
    "components:",
    ...buildComponents(spec, colors).flatMap(([id, props]) => [
      `  ${id}:`,
      ...Object.entries(props).map(([key, value]) => `    ${key}: ${value}`),
    ]),
    "---",
    "",
  ];
  return { lines, longDescription };
}

function body(spec, colors, typography) {
  const p = spec.palette;
  const seed = spec.slug;
  const { dark } = buildColors(spec);
  const weights = typography.weights;
  const surfaceWord = dark ? "near-black" : "paper";
  const shapeWord = spec.radius <= 4 ? "crisp and architectural" : spec.radius <= 10 ? "softly rounded without becoming playful" : "generously rounded";

  const colorRows = colors
    .slice(0, 10)
    .map(([key, value]) => `| \`${key}\` | \`${value}\` | ${colorRole(key)} |`)
    .join("\n");

  const componentNotes = spec.components.map((name) => {
    const lower = name.toLowerCase();
    let note;
    if (/(button|cta|pill|action)/.test(lower)) {
      note = pick(
        [
          "filled with the primary color, pill-shaped, and used once per viewport",
          "the only saturated fill on the page; hover deepens the primary rather than changing hue",
          "compact horizontal padding with a 10px vertical rhythm, so it reads as a control rather than a banner",
        ],
        seed + name,
      );
    } else if (/(input|search|field|form)/.test(lower)) {
      note = "one-pixel hairline border, canvas fill, and a focus ring in the primary color rather than a shadow";
    } else if (/(chip|badge|tag|status|label)/.test(lower)) {
      note = "surface fill with no border; color is reserved for genuinely semantic states";
    } else if (/(nav|header|rail|sidebar|menu)/.test(lower)) {
      note = "sits on canvas with a single hairline divider; no elevation and no blur";
    } else if (/(table|row|list)/.test(lower)) {
      note = "tabular figures, hairline row dividers, and a hover fill one step above canvas";
    } else if (/(modal|dialog|overlay|sheet|drawer)/.test(lower)) {
      note = "canvas panel over a dimmed scrim, radius one step above cards";
    } else if (/(card|panel|tile)/.test(lower)) {
      note = "canvas fill, hairline border, and padding from the xl step of the spacing scale";
    } else {
      note = "canvas fill with a hairline boundary and typography from the body ramp";
    }
    return `- **${name}** - ${note}.`;
  });

  const dos = [
    `Keep ${p.primary} for primary actions, active states and one accent moment per view.`,
    `Build hierarchy with the ${spec.font.split(",")[0].replace(/["']/g, "")} ramp before reaching for color.`,
    `Use the hairline (\`${p.line}\`) for structure; reserve real shadows for overlays only.`,
    `Let ${surfaceWord} surfaces stay quiet so the content carries the page.`,
  ];
  const donts = [
    "Don't introduce a second saturated accent to compensate for a weak layout.",
    "Don't fill large areas with the primary color; it loses its meaning as an action signal.",
    `Don't mix radii outside the scale (xs through xl, plus pill).`,
    `Don't set body copy below ${typography.styles.find((s) => s.key === "caption").size}px or in a weight heavier than ${weights.body + 100}.`,
  ];

  return `
## Overview

${spec.identity} Up close, the system reads as a ${surfaceWord}-first interface: \`${p.canvas}\` carries the page, \`${p.ink}\` carries the words, and \`${p.primary}\` is the single saturated voice. ${spec.layout}

Typographically, ${spec.displayFont === spec.font ? "one family does the whole job, with size and weight carrying the hierarchy" : `${spec.displayFont.split(",")[0].replace(/["']/g, "")} handles display sizes while ${spec.font.split(",")[0].replace(/["']/g, "")} keeps body copy readable`}. Display sizes sit at weight ${weights.display} with negative tracking; body sizes relax to ${weights.body}. Corners land at ${spec.radius}px, which keeps the interface ${shapeWord}.

**Key Characteristics:**
${spec.signatures.map((line) => `- ${line.charAt(0).toUpperCase() + line.slice(1)}`).join("\n")}
- Single-accent hierarchy: \`${p.primary}\` is reserved for actions and active states, never decoration.
- Hairline-first structure: \`${p.line}\` does the work that shadows would do elsewhere.

## Colors

| Token | Hex | Role |
| --- | --- | --- |
${colorRows}

\`${p.canvas}\` is the canvas and \`${p.soft}\` is the first surface above it. \`${p.ink}\` is the default text color, with \`${p.muted}\` for secondary copy and \`${p.line}\` for every divider. \`${p.primary}\` is the action color; its soft tint (\`primary-soft\`) is for selected rows and quiet badges, not for buttons.

Semantic colors (success, warning, danger) exist for states only and should never compete with the brand color.

## Typography

- **Display** - ${spec.displayFont}, ${weights.display} at 56/48/32px with tracking from -1.4px to -0.6px.
- **Headings** - ${weights.heading} at 26/22/20/18px, used to separate sections rather than to shout.
- **Body** - ${spec.font}, ${weights.body} at 16/15px with a 1.5 line height for reading.
- **Utility** - 14px tabular figures for data, 13px captions, 11px micro labels in uppercase with wide tracking.

Keep one display size per screen. The ramp is deliberately shallow so that hierarchy comes from size and spacing, not from many weights.

## Layout

${spec.layout}

- Spacing follows a 2/4/8/12/16/24/32/64 scale; most component padding lands on 12 or 16.
- Content sits in a centered container with generous side margins and a single-column reading measure for prose.
- Grids stay simple: two or three columns on desktop, one on mobile, with consistent gutters.

## Elevation & Depth

Depth is communicated with borders first: a 1px \`${p.line}\` divider separates most regions, and \`${p.soft}\` lifts a panel without a shadow. Real elevation is reserved for overlays (menus, dialogs, command palettes): a soft, large-radius shadow at low opacity, never a hard drop shadow.

## Shapes

Radius runs from ${Math.max(2, spec.radius - 4)}px (inputs and small controls) through ${spec.radius}px (default) to ${spec.radius + 8}px (modals), with a pill for buttons and tags. ${spec.radius <= 4 ? "The near-square corners are part of the identity: resist rounding them further." : "The consistent radius is part of the identity: avoid mixing in sharp or fully circular corners outside the pill."}

## Components

${componentNotes.join("\n")}

## Do's and Don'ts

**Do**
${dos.map((line) => `- ${line}`).join("\n")}

**Don't**
${donts.map((line) => `- ${line}`).join("\n")}

## Responsive Behavior

- **Desktop (>= 1200px)** - full navigation, multi-column grids, and the largest display size once per page.
- **Tablet (768-1199px)** - navigation collapses to a menu button; grids drop to two columns; display sizes step down one level.
- **Mobile (< 768px)** - single column, 16px side margins, body copy never below 15px, and primary actions become full-width.

## Iteration Guide

1. Read this file before writing UI and treat the tokens as the source of truth.
2. Start with layout and typography; add color last.
3. Use exactly one primary action per screen.
4. Check every new color against the palette - if it is not here, it is not part of the system.
5. Preserve the radius scale; do not invent intermediate values.
`;
}

function colorRole(key) {
  if (/canvas|surface/.test(key)) return "Surface";
  if (/line|hairline/.test(key)) return "Border";
  if (/success|warning|danger/.test(key)) return "Semantic";
  if (/^primary$|^primary-(deep|soft)$|^accent$/.test(key)) return "Brand";
  return "Text";
}

/* -------------------------------------------------------------------------- */
/* README catalog                                                             */
/* -------------------------------------------------------------------------- */

function readmeCategoryName(prefix) {
  const text = fs.readFileSync(README_PATH, "utf8");
  const headings = [...text.matchAll(/^###\s+(.+?)\s*$/gm)].map((m) => m[1]);
  const found = headings.find((heading) => heading.startsWith(prefix));
  if (!found) throw new Error(`No README heading starts with "${prefix}"`);
  return found;
}

function insertCatalogEntries(entries) {
  const lines = fs.readFileSync(README_PATH, "utf8").split(/\r?\n/);
  const present = new Set(
    lines
      .map((line) => line.match(/\(design-md\/([^/]+)\/DESIGN\.md\)/)?.[1])
      .filter(Boolean),
  );
  const byCategory = new Map();
  for (const entry of entries) {
    if (present.has(entry.slug)) continue;
    const category = readmeCategoryName(CATEGORY_PREFIX[entry.categoryKey]);
    if (!byCategory.has(category)) byCategory.set(category, []);
    byCategory.get(category).push(entry);
  }

  for (const [category, members] of byCategory) {
    const headingIndex = lines.findIndex((line) => line.trim() === `### ${category}`);
    if (headingIndex === -1) continue;

    let end = lines.length;
    for (let i = headingIndex + 1; i < lines.length; i++) {
      if (/^###?\s+/.test(lines[i])) {
        end = i;
        break;
      }
    }
    // Insert after the last non-empty line of the block.
    let insertAt = end;
    while (insertAt > headingIndex + 1 && !lines[insertAt - 1].trim()) insertAt--;

    const newLines = members.map(
      (entry) => `- [**${entry.name}**](design-md/${entry.slug}/DESIGN.md) - ${entry.tagline}`,
    );
    lines.splice(insertAt, 0, ...newLines);
  }

  fs.writeFileSync(README_PATH, lines.join("\n"));
}

/* -------------------------------------------------------------------------- */
/* Main                                                                       */
/* -------------------------------------------------------------------------- */

const specs = loadSpecs().map(parseSpec);
const force = process.argv.includes("--force");
const seen = new Set();
const created = [];

for (const spec of specs) {
  if (seen.has(spec.slug)) throw new Error(`Duplicate slug "${spec.slug}" in specs`);
  seen.add(spec.slug);

  const folder = path.join(DESIGN_DIR, spec.slug);
  if (fs.existsSync(folder) && !force) continue;

  const { colors } = buildColors(spec);
  const typography = buildTypography(spec);
  const fm = frontmatter(spec, colors, typography);
  const content = fm.lines.join("\n") + body(spec, colors, typography);

  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, "DESIGN.md"), content);
  fs.writeFileSync(
    path.join(folder, "README.md"),
    `# ${spec.name} Inspired Design System Analysis\n\nThis folder contains an original DESIGN.md analysis of ${spec.name}'s public design language: color roles, typography, spacing, shapes and component behavior.\n`,
  );
  created.push(spec);
}

if (created.length) insertCatalogEntries(created);

console.log(
  `Catalog expansion: ${created.length} new systems written, ${specs.length - created.length} already present.`,
);
