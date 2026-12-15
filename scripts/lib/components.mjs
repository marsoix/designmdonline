import { esc, icon } from "./layout.mjs";

/* -------------------------------------------------------------------------- */
/* Color helpers                                                              */
/* -------------------------------------------------------------------------- */

function rgb(hex) {
  const value = String(hex || "#000000").replace("#", "");
  const full =
    value.length === 3
      ? value.split("").map((c) => c + c).join("")
      : value.padEnd(6, "0").slice(0, 6);
  return {
    r: Number.parseInt(full.slice(0, 2), 16) || 0,
    g: Number.parseInt(full.slice(2, 4), 16) || 0,
    b: Number.parseInt(full.slice(4, 6), 16) || 0,
  };
}

export function luminance(hex) {
  const { r, g, b } = rgb(hex);
  const channel = (value) => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function readableOn(hex) {
  return contrast("#000000", hex) >= contrast("#ffffff", hex)
    ? "#000000"
    : "#ffffff";
}

export function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function toHex({ r, g, b }) {
  return (
    "#" +
    [r, g, b]
      .map((value) => Math.max(0, Math.min(255, Math.round(value))))
      .map((value) => value.toString(16).padStart(2, "0"))
      .join("")
  );
}

/* Blend color b into color a by amount (0–1), matching CSS color-mix in srgb. */
function mix(a, b, amount) {
  const from = rgb(a);
  const to = rgb(b);
  return toHex({
    r: from.r + (to.r - from.r) * amount,
    g: from.g + (to.g - from.g) * amount,
    b: from.b + (to.b - from.b) * amount,
  });
}

/* Keep a brand hue, but nudge it toward black or white until it passes. */
function ensureContrast(fg, bg, ratio) {
  if (contrast(fg, bg) >= ratio) return fg;
  const target =
    contrast("#000000", bg) >= contrast("#ffffff", bg) ? "#000000" : "#ffffff";
  for (let step = 0.05; step <= 1; step += 0.05) {
    const candidate = mix(fg, target, step);
    if (contrast(candidate, bg) >= ratio) return candidate;
  }
  return target;
}

/* Maximize the worst-case contrast of one text color across several surfaces. */
function textOn(backgrounds, preferred) {
  let best = preferred;
  let bestScore = Math.min(...backgrounds.map((bg) => contrast(preferred, bg)));
  for (let step = 0.05; step <= 1; step += 0.05) {
    for (const target of ["#000000", "#ffffff"]) {
      const candidate = mix(preferred, target, step);
      const score = Math.min(...backgrounds.map((bg) => contrast(candidate, bg)));
      if (score > bestScore) {
        bestScore = score;
        best = candidate;
      }
    }
  }
  return best;
}

/* -------------------------------------------------------------------------- */
/* System helpers                                                             */
/* -------------------------------------------------------------------------- */

const COPY_BY_CATEGORY = {
  "AI & LLM Platforms": "Intelligence, with a point of view.",
  "Developer Tools & IDEs": "Tools that disappear into the work.",
  "Backend, Database & DevOps": "Infrastructure, made legible.",
  "Productivity & SaaS": "Work, with less friction.",
  "Design & Creative Tools": "Make something worth keeping.",
  "Fintech & Crypto": "Money, moved with intent.",
  "E-commerce & Retail": "Built to be desired.",
  "Media & Consumer Tech": "Stories worth your attention.",
  "Enterprise & Consulting": "Clarity at scale.",
  Automotive: "Engineered to move you.",
  "Retro Web · DESIGN.md Nostalgia": "Welcome to the world wide web.",
};

function previewCopy(system) {
  return COPY_BY_CATEGORY[system.category] || "A design language of its own.";
}

export function systemVars(system) {
  const t = system.theme;
  const radius = Number.isFinite(t.radius) ? Math.min(t.radius, 20) : 12;
  const tile = mix(t.canvas, t.primary, 0.12);
  return [
    `--s-canvas:${t.canvas}`,
    `--s-ink:${t.ink}`,
    `--s-primary:${t.primary}`,
    `--s-on-primary:${ensureContrast(t.onPrimary, t.primary, 4.5)}`,
    `--s-surface:${t.surface}`,
    `--s-line:${t.line}`,
    `--s-muted:${textOn([t.canvas, t.surface], t.muted)}`,
    `--s-aa:${ensureContrast(t.primary, tile, 3)}`,
    `--s-accent:${t.accent}`,
    `--s-radius:${radius}px`,
    `--s-font-display:${t.fontDisplay}`,
    `--s-font-body:${t.fontBody}`,
  ].join(";");
}

function styleVars(system) {
  return esc(systemVars(system));
}

function displayStyle(system) {
  return (
    system.typographyStyles.find((style) =>
      /display|hero|h1|statement/i.test(style.role),
    ) ||
    [...system.typographyStyles].sort(
      (a, b) => (b.sizePx || 0) - (a.sizePx || 0),
    )[0] ||
    system.typeStyles[0] || {
      label: "Display",
      family: system.fonts.display?.family || "System Sans",
      size: "48px",
      sizePx: 48,
      weight: "600",
      lineHeight: "1.05",
      letterSpacing: "-0.02em",
    }
  );
}

function swatches(system, count = 5) {
  return system.colors
    .slice(0, count)
    .map(
      (color) =>
        `<i style="background:${esc(color.hex)}" title="${esc(color.name)} ${esc(color.hex)}"></i>`,
    )
    .join("");
}

function firstName(system) {
  return esc(system.name.slice(0, 1).toUpperCase());
}

/* -------------------------------------------------------------------------- */
/* Miniature product UI                                                       */
/* -------------------------------------------------------------------------- */

export function miniUi(system, options = {}) {
  const display = displayStyle(system);
  const title = previewCopy(system);
  const size = Math.min(Math.max(display.sizePx || 44, 26), 64);
  const name = esc(system.name);
  const initial = firstName(system);
  return `
  <div class="mini${options.large ? " mini-large" : ""}" style="${styleVars(system)}">
    <div class="mini-nav">
      <span class="mini-brand"><span class="mini-logo">${initial}</span><span class="mini-wordmark">${name}</span></span>
      <span class="mini-links"><span>Product</span><span>Company</span><span>Pricing</span></span>
      <span class="mini-pill">Get started</span>
    </div>
    <div class="mini-hero">
      <div class="mini-copy">
        <span class="mini-eyebrow">${esc(system.category)}</span>
        <div class="mini-title" style="font-family:${esc(system.theme.fontDisplay)};font-size:${size}px;font-weight:${esc(display.weight || 600)};line-height:${esc(display.lineHeight || 1.05)};letter-spacing:${esc(display.letterSpacing || "-0.02em")}">${esc(title)}</div>
        <p class="mini-text">${esc(system.tagline)}</p>
        <div class="mini-actions">
          <span class="mini-btn mini-btn-solid">Start building</span>
          <span class="mini-btn mini-btn-ghost">Documentation</span>
        </div>
      </div>
      <div class="mini-specimen">
        <div class="mini-specimen-top"><span>Type specimen</span><span>${esc(display.label)}</span></div>
        <div class="mini-aa" style="font-family:${esc(system.theme.fontDisplay)}">Aa</div>
        <div class="mini-specimen-meta"><span>${esc(display.family)}</span><span>${esc(display.size || "")}</span></div>
        <div class="mini-swatch-row">${swatches(system, 5)}</div>
      </div>
    </div>
    <div class="mini-foot">
      <span class="mini-foot-item"><i style="background:${esc(system.theme.primary)}"></i>${esc(system.theme.primary)}</span>
      <span class="mini-foot-item">${esc(system.colorCount)} color tokens</span>
      <span class="mini-foot-item">${esc(system.typeStyleCount)} type styles</span>
      <span class="mini-foot-item">${esc(system.theme.radius)}px radius</span>
    </div>
  </div>`;
}

/* -------------------------------------------------------------------------- */
/* Cards                                                                      */
/* -------------------------------------------------------------------------- */

export function systemCard(system, index) {
  const variant = index % 4;
  const display = displayStyle(system);
  const number = String(system.position || index + 1).padStart(3, "0");
  let visual = "";

  if (variant === 0) {
    visual = `
      <div class="cv cv-word">
        <span class="cv-number">${number}</span>
        <span class="cv-corner" style="background:${esc(system.theme.primary)}"></span>
        <span class="cv-wordmark" style="font-family:${esc(system.theme.fontDisplay)}">${esc(system.name)}</span>
        <span class="cv-wordmark-line"></span>
        <span class="cv-foot"><span>${esc(system.category)}</span><span>${esc(system.theme.mode)}</span></span>
      </div>`;
  } else if (variant === 1) {
    visual = `
      <div class="cv cv-glyph">
        <span class="cv-number">${number}</span>
        <span class="cv-mode">${esc(system.theme.mode)}</span>
        <span class="cv-aa" style="font-family:${esc(system.theme.fontDisplay)}">Aa</span>
        <span class="cv-glyph-foot"><span>${esc(display.family)}</span><span>${esc(display.size || "")}</span></span>
      </div>`;
  } else if (variant === 2) {
    visual = `
      <div class="cv cv-ui">
        <span class="cv-number">${number}</span>
        <span class="cv-mode">${esc(system.theme.mode)}</span>
        <div class="cv-window">
          <div class="cv-bar"><i></i><i></i><i></i><span></span></div>
          <div class="cv-nav"><b>${esc(system.name)}</b><span></span><span></span><em></em></div>
          <div class="cv-hero">
            <div class="cv-lines"><i class="l1"></i><i class="l2"></i><i class="l3"></i><span class="cv-btn"></span></div>
            <div class="cv-tile"><span class="cv-tile-aa" style="font-family:${esc(system.theme.fontDisplay)}">Aa</span></div>
          </div>
        </div>
      </div>`;
  } else {
    const palette = system.colors.slice(0, 5);
    visual = `
      <div class="cv cv-pal">
        <span class="cv-number">${number}</span>
        <span class="cv-mode">${esc(system.theme.mode)}</span>
        <div class="cv-strips">
          ${palette
            .map(
              (color) =>
                `<span style="background:${esc(color.hex)}"></span>`,
            )
            .join("")}
        </div>
        <div class="cv-pal-meta">
          <span class="cv-pal-name" style="font-family:${esc(system.theme.fontDisplay)}">${esc(system.name)}</span>
          <span class="cv-pal-hex">${esc(palette[0]?.hex || "")}</span>
        </div>
      </div>`;
  }

  return `
  <a class="system-card" href="${esc(system.pagePath)}" data-category="${esc(system.categorySlug)}" data-mode="${system.theme.isDark ? "dark" : "light"}" data-search="${esc(system.search)}">
    <div class="card-visual" style="${styleVars(system)}">
      ${visual}
    </div>
    <div class="card-info">
      <div class="card-title-row">
        <h3>${esc(system.name)}</h3>
        <span class="card-arrow">${icon("arrow")}</span>
      </div>
      <p class="card-desc">${esc(system.tagline)}</p>
      <div class="card-meta">
        <span>${esc(system.category)}</span>
        <span class="meta-dot"></span>
        <span>${esc(system.colorCount)} colors</span>
      </div>
    </div>
  </a>`;
}

/* -------------------------------------------------------------------------- */
/* Hero demo                                                                  */
/* -------------------------------------------------------------------------- */

export function heroDemo(systems) {
  const slides = systems
    .map(
      (system, index) => `
      <div class="demo-slide${index === 0 ? " is-active" : ""}" data-slide="${index}" data-slug="${esc(system.slug)}" ${index === 0 ? "" : 'aria-hidden="true"'}>
        ${miniUi(system)}
      </div>`,
    )
    .join("");

  const dots = systems
    .map(
      (system, index) =>
        `<button type="button" class="demo-dot${index === 0 ? " is-active" : ""}" data-demo-dot="${index}" aria-label="Show ${esc(system.name)}" ${index === 0 ? 'aria-current="true"' : ""}></button>`,
    )
    .join("");

  return `
  <div class="demo" data-demo data-count="${systems.length}">
    <div class="demo-chrome">
      <span class="demo-traffic"><i></i><i></i><i></i></span>
      <span class="demo-url"><span class="demo-lock">${icon("file")}</span>design-md.online/<b data-demo-slug>${esc(systems[0].slug)}</b></span>
      <span class="demo-live"><i></i>live specimen</span>
    </div>
    <div class="demo-viewport" data-demo-viewport>
      ${slides}
    </div>
    <div class="demo-controls">
      <div class="demo-dots" role="group" aria-label="Featured systems">${dots}</div>
      <div class="demo-caption">
        <span class="demo-name" data-demo-name>${esc(systems[0].name)}</span>
        <span class="demo-category" data-demo-category>${esc(systems[0].category)}</span>
      </div>
      <div class="demo-arrows">
        <button type="button" class="icon-btn" data-demo-prev aria-label="Previous system">${icon("arrowLeft")}</button>
        <button type="button" class="icon-btn" data-demo-next aria-label="Next system">${icon("arrowRight")}</button>
      </div>
    </div>
  </div>`;
}

/* -------------------------------------------------------------------------- */
/* Detail page pieces                                                         */
/* -------------------------------------------------------------------------- */

export function specimenStage(system) {
  return `
  <div class="specimen-stage">
    <div class="specimen-browser">
      <div class="demo-chrome">
        <span class="demo-traffic"><i></i><i></i><i></i></span>
        <span class="demo-url"><span class="demo-lock">${icon("file")}</span>${esc(system.slug)}<b>/design</b></span>
        <span class="demo-live"><i></i>${esc(system.theme.mode)} theme</span>
      </div>
      <div class="specimen-body">
        ${miniUi(system, { large: true })}
      </div>
    </div>
    <aside class="specimen-aside" style="${styleVars(system)}">
      <div class="aside-block">
        <span class="aside-label">Core palette</span>
        <div class="aside-palette">
          ${system.colors
            .slice(0, 5)
            .map(
              (color) => `
            <span class="aside-swatch">
              <i style="background:${esc(color.hex)}"></i>
              <span><b>${esc(color.name)}</b><code>${esc(color.hex)}</code></span>
            </span>`,
            )
            .join("")}
        </div>
      </div>
      <div class="aside-block">
        <span class="aside-label">Display face</span>
        <p class="aside-face" style="font-family:${esc(system.theme.fontDisplay)}">${esc(displayStyle(system).family)}</p>
        <p class="aside-note">${esc(displayStyle(system).size || "")} ${esc(displayStyle(system).weight ? `· ${displayStyle(system).weight} weight` : "")}</p>
      </div>
      <div class="aside-block">
        <span class="aside-label">Shape</span>
        <div class="aside-shape-row">
          <span class="aside-shape" style="border-radius:${esc(system.theme.radius)}px"></span>
          <span class="aside-note">${esc(system.theme.radius)}px base radius</span>
        </div>
      </div>
    </aside>
  </div>`;
}

export function colorTokens(system) {
  const { theme } = system;
  return `
  <div class="swatch-grid">
    ${system.colors
      .map((color) => {
        const ratio = contrast(color.hex, theme.canvas);
        return `
        <div class="swatch">
          <div class="swatch-chip" style="background:${esc(color.hex)};color:${readableOn(color.hex)}">
            <span>Aa</span>
            <span class="swatch-ratio">${ratio.toFixed(1)}:1</span>
          </div>
          <div class="swatch-meta">
            <span class="swatch-name">${esc(color.name)}</span>
            <code>${esc(color.hex)}</code>
            <span class="swatch-role">${esc(color.role)}${color.key ? ` · ${esc(color.key)}` : ""}</span>
          </div>
        </div>`;
      })
      .join("")}
  </div>`;
}

function typeSampleText(role) {
  if (/display|hero|statement|h1/i.test(role)) {
    return "Build something worth remembering.";
  }
  if (/heading|title|h2|h3|section/i.test(role)) {
    return "Clarity at every scale.";
  }
  if (/mono|code/i.test(role)) {
    return 'const system = "design";';
  }
  if (/caption|micro|label|small/i.test(role)) {
    return "A small detail, considered.";
  }
  return "The quick brown fox jumps over the lazy dog.";
}

export function typeTokens(system) {
  const families = [
    ...new Set(
      system.typographyStyles
        .map((style) => style.font?.name || style.family)
        .filter(Boolean),
    ),
  ];
  return `
  <div class="type-families">
    ${families
      .map((family) => {
        const google = system.googleFonts.includes(family);
        return `<span class="type-family">${esc(family)}${google ? '<em>Google</em>' : '<em class="is-local">Local</em>'}</span>`;
      })
      .join("")}
  </div>
  <div class="type-list">
    ${system.typeStyles
      .map((style) => {
        const px = Math.min(Math.max(style.sizePx || 16, 13), 60);
        return `
        <div class="type-row">
          <div class="type-meta">
            <span class="type-role">${esc(style.label || style.role)}</span>
            <span class="type-specs">${esc(style.family)}${style.size ? ` · ${esc(style.size)}` : ""}${style.weight ? ` · ${esc(style.weight)}` : ""}${style.lineHeight ? ` / ${esc(style.lineHeight)}` : ""}${style.letterSpacing ? ` · ${esc(style.letterSpacing)}` : ""}</span>
          </div>
          <p class="type-sample" style="font-family:${esc(style.font?.stack || style.family)};font-size:${px}px;font-weight:${esc(style.weight || 400)};line-height:${esc(style.lineHeight || 1.2)};letter-spacing:${esc(style.letterSpacing || "normal")}">${esc(typeSampleText(style.role))}</p>
        </div>`;
      })
      .join("")}
  </div>`;
}

export function radiusTokens(system) {
  if (!system.radii.length) {
    return `<p class="empty-note">This file does not define a named radius scale.</p>`;
  }
  return `
  <div class="radius-grid">
    ${system.radii
      .map(
        (token) => `
      <div class="radius-item">
        <span class="radius-box" style="border-radius:${esc(token.value)}"></span>
        <span class="radius-meta"><b>${esc(token.name)}</b><code>${esc(token.value)}</code></span>
      </div>`,
      )
      .join("")}
  </div>`;
}

function spacingNumber(value) {
  const match = String(value).match(/([\d.]+)\s*(px|rem|em)?/);
  if (!match) return null;
  const n = Number.parseFloat(match[1]);
  if (!Number.isFinite(n)) return null;
  return match[2] === "rem" || match[2] === "em" ? n * 16 : n;
}

export function spacingTokens(system) {
  if (!system.spacing.length) {
    return `<p class="empty-note">This file does not define a named spacing scale.</p>`;
  }
  const values = system.spacing
    .map((token) => ({ ...token, n: spacingNumber(token.value) }))
    .filter((token) => token.n !== null);
  const max = Math.max(...values.map((token) => token.n), 1);
  return `
  <div class="spacing-list">
    ${values
      .map(
        (token) => `
      <div class="spacing-row">
        <code class="spacing-value">${esc(token.value)}</code>
        <span class="spacing-bar"><i style="width:${Math.max((token.n / max) * 100, 2)}%"></i></span>
        <span class="spacing-name">${esc(token.name)}</span>
      </div>`,
      )
      .join("")}
  </div>`;
}

export function docToc(toc) {
  if (!toc.length) return "";
  return `
  <aside class="doc-toc">
    <div class="toc-sticky">
      <span class="aside-label">On this page</span>
      <nav aria-label="Document contents">
        ${toc
          .map(
            (item) =>
              `<a href="#${esc(item.id)}" data-toc-link class="toc-depth-${item.depth}">${esc(item.text)}</a>`,
          )
          .join("")}
      </nav>
    </div>
  </aside>`;
}

export function categoryChips(categories, activeSlug = "") {
  return `
  <div class="chip-row" role="group" aria-label="Filter by category">
    <button type="button" class="chip is-active" data-filter-category="all">All <span>${categories.reduce((sum, category) => sum + category.count, 0)}</span></button>
    ${categories
      .map(
        (category) =>
          `<button type="button" class="chip${category.slug === activeSlug ? " is-active" : ""}" data-filter-category="${esc(category.slug)}">${esc(category.name)} <span>${category.count}</span></button>`,
      )
      .join("")}
  </div>`;
}

export function modeChips() {
  return `
  <div class="mode-row" role="group" aria-label="Filter by theme">
    <button type="button" class="mode-chip is-active" data-filter-mode="all">All</button>
    <button type="button" class="mode-chip" data-filter-mode="light"><i class="mode-swatch is-light"></i>Light</button>
    <button type="button" class="mode-chip" data-filter-mode="dark"><i class="mode-swatch is-dark"></i>Dark</button>
  </div>`;
}
