import { renderMarkdown } from "./markdown.mjs";
import { page, esc, icon, SITE } from "./layout.mjs";
import {
  heroDemo,
  systemCard,
  specimenStage,
  colorTokens,
  typeTokens,
  radiusTokens,
  spacingTokens,
  docToc,
  categoryChips,
  modeChips,
  systemVars,
} from "./components.mjs";
import { allFontsLink } from "./data.mjs";

const FEATURED = [
  "linear.app",
  "claude",
  "stripe",
  "spotify",
  "airbnb",
  "nintendo-2001",
];

function countLabel(n, singular, plural = `${singular}s`) {
  return `${n.toLocaleString("en-US")} ${n === 1 ? singular : plural}`;
}

function clampText(value, max = 160) {
  const text = String(value).replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const boundary = Math.max(
    cut.lastIndexOf(". "),
    cut.lastIndexOf("; "),
    cut.lastIndexOf(", "),
  );
  const base = boundary > max * 0.55 ? cut.slice(0, boundary + 1) : cut;
  return `${base.trimEnd()}…`;
}

function sentence(value) {
  const text = String(value).trim();
  return /[.!?]$/.test(text) ? text : `${text}.`;
}

function breadcrumbJsonLd(ctx, trail) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${ctx.baseUrl}${trail[trail.length - 1].path}#breadcrumb`,
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${ctx.baseUrl}${item.path}`,
    })),
  };
}

function categoryPath(category) {
  return `/category/${category.slug}/`;
}

function sectionHead({ index, eyebrow, title, lead, id }) {
  return `
  <div class="section-heading"${id ? ` id="${id}"` : ""}>
    <div class="section-heading-top">
      ${index ? `<span class="section-index">${index}</span>` : ""}
      <p class="eyebrow">${eyebrow}</p>
    </div>
    <h2>${title}</h2>
    ${lead ? `<p class="section-lead">${lead}</p>` : ""}
  </div>`;
}

/* -------------------------------------------------------------------------- */
/* Home                                                                       */
/* -------------------------------------------------------------------------- */

export function homePage(ctx) {
  const ordered = [...ctx.systems].sort((a, b) => a.position - b.position);
  const featured = FEATURED.map((slug) =>
    ctx.systems.find((system) => system.slug === slug),
  ).filter(Boolean);
  const totalColors = ctx.systems.reduce(
    (sum, system) => sum + system.colorCount,
    0,
  );
  const totalType = ctx.systems.reduce(
    (sum, system) => sum + system.typographyStyles.length,
    0,
  );

  const cards = ordered
    .map((system, index) => systemCard(system, index))
    .join("");

  const content = `
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow eyebrow-pulse"><i></i> Open catalog · ${ctx.systems.length} design systems</p>
        <h1>One file.<br><em>Any design language.</em></h1>
        <p class="hero-lede">A field guide to ${ctx.systems.length} real-world design systems — color, type, spacing, components and voice — parsed into a single <code>DESIGN.md</code> you can hand to an AI agent.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#collection">Browse the library ${icon("arrow")}</a>
          <a class="button button-ghost" href="#how">How it works</a>
        </div>
        <div class="hero-command" data-command>
          <div class="command-head"><span class="command-label">${icon("code")} copy a system</span><button class="copy-btn" type="button" data-copy-text="cp design-md/linear.app/DESIGN.md ./DESIGN.md" aria-label="Copy command">${icon("copy")}<span>Copy</span></button></div>
          <pre><span class="cmd-muted">$</span> cp design-md/<span class="cmd-accent">linear.app</span>/DESIGN.md ./DESIGN.md</pre>
        </div>
      </div>
      <div class="hero-demo-wrap">
        ${heroDemo(featured)}
        <p class="demo-hint"><span>Live token preview</span> — six systems, rendered from their own palettes and type scales. Hover to pause.</p>
      </div>
    </div>
  </section>

  <section class="stats-strip" aria-label="Collection statistics">
    <div class="container stats-inner">
      <div class="stat"><strong>${ctx.systems.length}</strong><span>design systems</span></div>
      <div class="stat"><strong>${ctx.categories.length}</strong><span>categories</span></div>
      <div class="stat"><strong>${totalColors.toLocaleString("en-US")}</strong><span>color tokens</span></div>
      <div class="stat"><strong>${totalType.toLocaleString("en-US")}</strong><span>type styles</span></div>
      <div class="stat stat-note"><span>Every entry is a plain-text file.<br>No dependencies. No lock-in.</span></div>
    </div>
  </section>

  <section class="collection" id="collection">
    <div class="container">
      ${sectionHead({
        index: "01",
        eyebrow: "The library",
        title: "Browse <em>every</em> design language.",
        lead: "Search by name, category, font or color. Every card opens a full specimen, the token scale, and the original DESIGN.md.",
      })}
      <div class="collection-controls">
        <div class="search-wrap">
          <label class="search-box" for="system-search">
            ${icon("search")}
            <input id="system-search" type="search" placeholder="Search systems, fonts, colors…" autocomplete="off" data-search-input>
            <kbd>/</kbd>
          </label>
          <div class="filter-meta">
            <span data-result-count>${countLabel(ctx.systems.length, "system")}</span>
            <button class="clear-filters" type="button" data-clear-filters hidden>Clear filters</button>
          </div>
        </div>
        <div class="filter-panel" id="categories">
          ${categoryChips(ctx.categories)}
          ${modeChips()}
        </div>
      </div>
      <div class="card-grid" data-card-grid>
        ${cards}
      </div>
      <div class="empty-state" data-empty-state hidden>
        <span class="empty-mark">${icon("search")}</span>
        <h3>No systems match that search.</h3>
        <p>Try a brand name, a category like “fintech”, or a color like “green”.</p>
        <button class="button button-ghost" type="button" data-clear-filters>Reset filters</button>
      </div>
    </div>
  </section>

  <section class="how" id="how">
    <div class="container">
      ${sectionHead({
        index: "02",
        eyebrow: "The workflow",
        title: "Three steps. <em>Zero setup.</em>",
        lead: "DESIGN.md is not a build tool, a theme package, or a Figma plugin. It is context: the part most prompts leave out.",
      })}
      <div class="steps">
        <article class="step">
          <span class="step-number">01</span>
          <div class="step-icon">${icon("layers")}</div>
          <h3>Choose a system</h3>
          <p>Browse ${ctx.systems.length} captured design languages. Open a specimen to see the palette, type scale, radii and spacing in use before you commit.</p>
        </article>
        <article class="step">
          <span class="step-number">02</span>
          <div class="step-icon">${icon("copy")}</div>
          <h3>Copy the file</h3>
          <p>Drop <code>DESIGN.md</code> into your project root. It is plain Markdown — readable by you, by your editor, and by any coding agent.</p>
        </article>
        <article class="step">
          <span class="step-number">03</span>
          <div class="step-icon">${icon("spark")}</div>
          <h3>Prompt with intent</h3>
          <p>Tell the agent to read the file first and treat it as the source of truth. Then ask for the screen, page or flow you actually want.</p>
        </article>
      </div>
      <div class="prompt-card">
        <div class="prompt-card-head">
          <span class="prompt-label">${icon("file")} A prompt that works</span>
          <button class="copy-btn" type="button" data-copy-text="Read DESIGN.md at the project root before writing any UI. Treat its colors, typography, spacing, radii and component rules as the source of truth. Do not invent tokens or fonts. Build the pricing page, and keep the layout restrained and consistent with the system." aria-label="Copy prompt">${icon("copy")}<span>Copy prompt</span></button>
        </div>
        <blockquote class="prompt-body">Read <code>DESIGN.md</code> at the project root before writing any UI. Treat its colors, typography, spacing, radii and component rules as the source of truth. Do not invent tokens or fonts. Build the pricing page, and keep the layout restrained and consistent with the system.</blockquote>
        <div class="prompt-foot"><span>Works with Claude Code, Codex, Cursor, Copilot, Windsurf — anything that can read a file.</span></div>
      </div>
    </div>
  </section>

  <section class="anatomy">
    <div class="container anatomy-grid">
      <div class="anatomy-copy">
        <p class="eyebrow">Inside the file</p>
        <h2>More than a <em>palette.</em></h2>
        <p>Each DESIGN.md captures the decisions that make a product feel like itself: the exact hex values, the type ramp, the spacing rhythm, the shape language, and the rules for putting them together.</p>
        <a class="text-link" href="/design/stripe/">See a complete example ${icon("arrow")}</a>
      </div>
      <div class="anatomy-doc">
        <div class="anatomy-doc-head">
          <span class="doc-dots"><i></i><i></i><i></i></span>
          <span>stripe / DESIGN.md</span>
          <a href="/design/stripe/DESIGN.md">raw ${icon("file")}</a>
        </div>
        <div class="anatomy-section">
          <span class="anatomy-num">01</span>
          <div><b>Color palette &amp; roles</b><p>20 tokens · canvas, ink, primary, semantic, hairlines</p></div>
          <span class="anatomy-swatches"><i style="background:#533afd"></i><i style="background:#0d253d"></i><i style="background:#f6f9fc"></i><i style="background:#ea2261"></i></span>
        </div>
        <div class="anatomy-section">
          <span class="anatomy-num">02</span>
          <div><b>Typography</b><p>15 styles · display to micro, with weights and tracking</p></div>
          <span class="anatomy-aa">Aa</span>
        </div>
        <div class="anatomy-section">
          <span class="anatomy-num">03</span>
          <div><b>Spacing &amp; radii</b><p>A 4px base rhythm, card surfaces, pill and tight-radius buttons</p></div>
          <span class="anatomy-radius"></span>
        </div>
        <div class="anatomy-section">
          <span class="anatomy-num">04</span>
          <div><b>Components &amp; motion</b><p>Buttons, inputs, cards, navigation, elevation and interaction notes</p></div>
          <span class="anatomy-tag">rules</span>
        </div>
        <div class="anatomy-doc-foot"><span>Everything an agent needs. Nothing it doesn't.</span><span>→</span></div>
      </div>
    </div>
  </section>

  <section class="category-band">
    <div class="container">
      <div class="category-band-head">
        <p class="eyebrow">Browse by category</p>
        <a class="text-link" href="/categories/">All categories ${icon("arrow")}</a>
      </div>
      <div class="category-links">
        ${ctx.categories
          .map(
            (category) =>
              `<a href="${categoryPath(category)}"><b>${esc(category.name)}</b><span>${category.count}</span></a>`,
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="cta">
    <div class="container cta-inner">
      <p class="eyebrow">Ready when you are</p>
      <h2>Pick a system.<br><em>Make it yours.</em></h2>
      <div class="cta-actions">
        <a class="button button-primary" href="#collection">Browse all ${ctx.systems.length} ${icon("arrow")}</a>
        <a class="button button-ghost" href="/about/">About the index</a>
      </div>
    </div>
  </section>`;

  return page(ctx, {
    title: `design-md.online · ${ctx.systems.length} Design Systems in DESIGN.md`,
    description:
      `Browse ${ctx.systems.length} real-world design systems as DESIGN.md files: colors, typography, spacing and component rules for AI coding agents. Copy or download free.`,
    pathname: "/",
    content,
    active: "library",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${ctx.baseUrl}/#website`,
          name: SITE.name,
          url: `${ctx.baseUrl}/`,
          description: SITE.tagline,
          inLanguage: "en",
          publisher: { "@id": `${ctx.baseUrl}/#organization` },
          potentialAction: {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: `${ctx.baseUrl}/?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
          },
        },
        {
          "@type": "Organization",
          "@id": `${ctx.baseUrl}/#organization`,
          name: SITE.name,
          url: `${ctx.baseUrl}/`,
          logo: {
            "@type": "ImageObject",
            url: `${ctx.baseUrl}/assets/favicon.svg`,
          },
        },
        {
          "@type": "CollectionPage",
          "@id": `${ctx.baseUrl}/#collectionpage`,
          name: `${ctx.systems.length} design systems as DESIGN.md files`,
          url: `${ctx.baseUrl}/`,
          isPartOf: { "@id": `${ctx.baseUrl}/#website` },
          mainEntity: { "@id": `${ctx.baseUrl}/#systems` },
        },
        {
          "@type": "ItemList",
          "@id": `${ctx.baseUrl}/#systems`,
          name: "Design systems in the library",
          numberOfItems: ctx.systems.length,
          itemListElement: ctx.systems.map((system, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: system.name,
            url: `${ctx.baseUrl}${system.pagePath}`,
          })),
        },
      ],
    },
  });
}

/* -------------------------------------------------------------------------- */
/* Detail                                                                     */
/* -------------------------------------------------------------------------- */

function docPrompt(system) {
  return `Read DESIGN.md at the project root before writing any UI.

Design system: ${system.name} (${system.category}, ${system.theme.mode.toLowerCase()} theme).
Treat the file as the source of truth for:
- colors and their roles
- typography: families, sizes, weights, line heights and tracking
- spacing, radii and elevation
- component states, motion and voice

Do not invent tokens, fonts or spacing values outside the file. If a rule is ambiguous, choose the most restrained interpretation and note the decision.

Now build the screen I describe below.`;
}

export function detailPage(ctx, system) {
  const colorMap = Object.fromEntries(
    system.colors.filter((color) => color.key).map((color) => [color.key, color.hex]),
  );
  const rendered = renderMarkdown(system.body, { colors: colorMap });
  const related = ctx.systems
    .filter(
      (entry) =>
        entry.category === system.category && entry.slug !== system.slug,
    )
    .slice(0, 6);
  const categoryMeta = ctx.categories.find(
    (category) => category.slug === system.categorySlug,
  );
  const fontLink = allFontsLink(system.googleFonts);
  const prompt = docPrompt(system);
  const base = sentence(system.tagline);
  const extra = ` ${system.colorCount} color tokens, ${system.typeStyleCount} type styles. Copy or download the DESIGN.md.`;
  const description =
    base.length + extra.length <= 158
      ? base + extra
      : base.length <= 158
        ? base
        : clampText(base, 158);

  const content = `
  <div class="detail container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Index</a><span>/</span>
      <a href="/category/${esc(system.categorySlug)}/">${esc(system.category)}</a><span>/</span>
      <span aria-current="page">${esc(system.name)}</span>
    </nav>

    <header class="detail-head">
      <div class="detail-kicker">
        <a class="kicker-category" href="/category/${esc(system.categorySlug)}/">${esc(system.category)}</a>
        <span class="kicker-dot"></span>
        <span>${esc(system.theme.mode)} theme</span>
        <span class="kicker-dot"></span>
        <span>No. ${String(system.position).padStart(3, "0")} / ${ctx.systems.length}</span>
      </div>
      <div class="detail-head-grid">
        <div class="detail-title">
          <h1>${esc(system.name)}</h1>
          <p class="detail-tagline">${esc(system.tagline)}</p>
          <div class="detail-badges">
            <span class="badge"><i class="badge-swatch" style="background:${esc(system.theme.canvas)};border-color:${esc(system.theme.line)}"></i>${esc(system.theme.canvas)}</span>
            <span class="badge"><i class="badge-swatch" style="background:${esc(system.theme.primary)};border-color:transparent"></i>${esc(system.theme.primary)}</span>
            <span class="badge">${esc(system.colorCount)} colors</span>
            <span class="badge">${esc(system.typeStyleCount)} type styles</span>
            <span class="badge">${esc(system.theme.radius)}px radius</span>
          </div>
        </div>
        <aside class="use-card">
          <p class="aside-label">Use this system</p>
          <div class="action-list">
            <button class="action-btn action-btn-primary" type="button" data-copy-url="${esc(system.rawPath)}">${icon("copy")} Copy DESIGN.md</button>
            <a class="action-btn" href="${esc(system.rawPath)}" download="${esc(system.slug)}-DESIGN.md">${icon("download")} Download file</a>
            <a class="action-btn" href="#document">${icon("file")} Read the document</a>
          </div>
          <p class="action-note">Drop it in your project root, then tell your agent to read it before writing UI.</p>
        </aside>
      </div>
    </header>

    <nav class="identity-nav" aria-label="Jump to tokens">
      <a href="#palette"><span>Palette</span><b>${system.colorCount} colors</b></a>
      <a href="#typography"><span>Typography</span><b>${system.typeStyleCount} styles</b></a>
      <a href="#shape"><span>Shape &amp; space</span><b>${esc(system.theme.radius)}px radius</b></a>
      <a href="#document"><span>DESIGN.md</span><b>Copy · Download</b></a>
    </nav>

    <section class="specimen-section" aria-label="Live specimen">
      ${specimenStage(system)}
    </section>

    <section class="token-section" id="palette">
      ${sectionHead({
        index: "01",
        eyebrow: "Color",
        title: "Palette <em>&amp; roles.</em>",
        lead: `${countLabel(system.colorCount, "token")} extracted from the file. Ratios shown against the ${system.theme.mode.toLowerCase()} canvas.`,
      })}
      ${colorTokens(system)}
    </section>

    <section class="token-section" id="typography">
      ${sectionHead({
        index: "02",
        eyebrow: "Typography",
        title: "The type <em>ramp.</em>",
        lead: "Families, sizes, weights and tracking exactly as specified. Local faces fall back to the closest system stack.",
      })}
      ${typeTokens(system)}
    </section>

    <section class="token-section" id="shape">
      ${sectionHead({
        index: "03",
        eyebrow: "Shape &amp; space",
        title: "Radii <em>&amp; rhythm.</em>",
        lead: "The geometry and spacing scale that give the system its physical feel.",
      })}
      <div class="shape-grid">
        <div class="shape-block">
          <h3 class="mini-heading">Corner radii</h3>
          ${radiusTokens(system)}
        </div>
        <div class="shape-block">
          <h3 class="mini-heading">Spacing scale</h3>
          ${spacingTokens(system)}
        </div>
      </div>
    </section>

    <section class="doc-block" id="document">
      ${sectionHead({
        index: "04",
        eyebrow: "The source",
        title: "Read the <em>file.</em>",
        lead: `The complete DESIGN.md behind ${system.name}, rendered for reading — or copy the raw Markdown for your agent.`,
      })}
      <div class="doc-toolbar">
        <div class="doc-tabs" role="tablist" aria-label="Document view">
          <button type="button" class="doc-tab is-active" role="tab" aria-selected="true" data-doc-tab="preview">Rendered</button>
          <button type="button" class="doc-tab" role="tab" aria-selected="false" data-doc-tab="raw">Raw Markdown</button>
          <button type="button" class="doc-tab" role="tab" aria-selected="false" data-doc-tab="prompt">Agent prompt</button>
        </div>
        <div class="doc-toolbar-actions">
          <button class="copy-btn" type="button" data-copy-url="${esc(system.rawPath)}">${icon("copy")}<span>Copy file</span></button>
          <a class="copy-btn" href="${esc(system.rawPath)}" download="${esc(system.slug)}-DESIGN.md">${icon("download")}<span>Download</span></a>
        </div>
      </div>
      <div class="doc-layout">
        ${docToc(rendered.toc)}
        <div class="doc-main">
          <div class="doc-pane is-active" data-doc-pane="preview">
            <article class="prose">${rendered.html}</article>
          </div>
          <div class="doc-pane" data-doc-pane="raw" hidden>
            <pre class="doc-raw" data-doc-raw data-raw-url="${esc(system.rawPath)}">Loading DESIGN.md…</pre>
          </div>
          <div class="doc-pane" data-doc-pane="prompt" hidden>
            <div class="prompt-pane">
              <p class="prompt-pane-lead">Paste this into your coding agent after dropping the file into your project.</p>
              <pre data-prompt-text>${esc(prompt)}</pre>
              <button class="button button-primary button-sm" type="button" data-copy-target="[data-prompt-text]">${icon("copy")} Copy prompt</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <nav class="prevnext" aria-label="Browse systems">
      ${system.prev ? `<a class="prevnext-link prevnext-prev" href="${esc(system.prev.pagePath)}"><span>${icon("arrowLeft")} Previous</span><b>${esc(system.prev.name)}</b><em>${esc(system.prev.category)}</em></a>` : `<span class="prevnext-empty"></span>`}
      ${system.next ? `<a class="prevnext-link prevnext-next" href="${esc(system.next.pagePath)}"><span>Next ${icon("arrowRight")}</span><b>${esc(system.next.name)}</b><em>${esc(system.next.category)}</em></a>` : `<span class="prevnext-empty"></span>`}
    </nav>

    ${related.length ? `
    <section class="related">
      <div class="section-heading related-head">
        <div class="section-heading-top">
          <p class="eyebrow">More in ${esc(system.category)}</p>
          <a class="text-link" href="/category/${esc(system.categorySlug)}/">All ${esc(categoryMeta ? countLabel(categoryMeta.count, "system") : "systems")} ${icon("arrow")}</a>
        </div>
        <h2>Keep <em>looking.</em></h2>
      </div>
      <div class="card-grid card-grid-related">
        ${related.map((entry, index) => systemCard(entry, index)).join("")}
      </div>
    </section>` : ""}
  </div>`;

  return page(ctx, {
    title: `${system.name} · ${system.category} DESIGN.md`,
    description,
    pathname: system.pagePath,
    content,
    type: "article",
    extraFonts: fontLink ? [fontLink] : [],
    bodyClass: "is-detail",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareSourceCode",
          "@id": `${ctx.baseUrl}${system.pagePath}#design-md`,
          name: `${system.name} DESIGN.md`,
          description: system.tagline,
          url: `${ctx.baseUrl}${system.pagePath}`,
          codeSampleType: "text/markdown",
          programmingLanguage: "Markdown",
          about: { "@type": "Thing", name: system.category },
          isPartOf: { "@id": `${ctx.baseUrl}/#website` },
          publisher: {
            "@type": "Organization",
            name: SITE.name,
            url: `${ctx.baseUrl}/`,
          },
          encoding: {
            "@type": "MediaObject",
            contentUrl: `${ctx.baseUrl}${system.rawPath}`,
            encodingFormat: "text/markdown",
          },
          keywords: [
            system.name,
            "design system",
            "DESIGN.md",
            system.category,
            system.fonts.display?.family,
            system.fonts.body?.family,
          ]
            .filter(Boolean)
            .join(", "),
        },
        breadcrumbJsonLd(ctx, [
          { name: "Index", path: "/" },
          { name: system.category, path: `/category/${system.categorySlug}/` },
          { name: system.name, path: system.pagePath },
        ]),
      ],
    },
  });
}

/* -------------------------------------------------------------------------- */
/* About                                                                      */
/* -------------------------------------------------------------------------- */

export function aboutPage(ctx) {
  const content = `
  <div class="about container">
    <header class="about-hero">
      <p class="eyebrow eyebrow-pulse"><i></i> About the index</p>
      <h1>A library,<br><em>not a manifesto.</em></h1>
      <p class="about-lede">${ctx.systems.length} design systems from the awesome-design-md collection, made browsable. Each entry is a plain-text <code>DESIGN.md</code> — a compact, human-readable description of how a product looks and feels.</p>
    </header>

    <section class="about-section about-two-col">
      <div>
        <p class="eyebrow">The premise</p>
        <h2>Context is the <em>missing input.</em></h2>
      </div>
      <div class="about-prose">
        <p>Ask an agent for a landing page without constraints and you get a competent average: system font, violet gradient, rounded-2xl card, generic shadow. The output is not wrong so much as <em>unplaced</em>. It has no point of view.</p>
        <p>A design system solves this by making taste explicit. Not a component library, not a theme file — a short document that says: these are the colors, this is the type ramp, this is the spacing rhythm, this is how buttons behave. Written down, it becomes reusable context.</p>
        <p><code>DESIGN.md</code> is that document. The collection reverse-engineers the visual language of real products into a format that both people and models can read without tooling.</p>
      </div>
    </section>

    <section class="about-section">
      <p class="eyebrow">What's inside each file</p>
      <div class="about-grid">
        <article class="about-card"><span class="about-num">01</span><h3>Color</h3><p>Named tokens with roles: canvas, ink, primary, surfaces, hairlines, semantic states. Exact hex values, no mood-board ambiguity.</p></article>
        <article class="about-card"><span class="about-num">02</span><h3>Typography</h3><p>A full ramp from display to micro, with families, sizes, weights, line heights and letter spacing.</p></article>
        <article class="about-card"><span class="about-num">03</span><h3>Space &amp; shape</h3><p>Spacing steps, corner radii, borders and elevation rules that define the physical feel of the interface.</p></article>
        <article class="about-card"><span class="about-num">04</span><h3>Components &amp; voice</h3><p>Buttons, inputs, cards, navigation, states, motion guidance and the tone of the copy around them.</p></article>
      </div>
    </section>

    <section class="about-section about-two-col">
      <div>
        <p class="eyebrow">Using the index</p>
        <h2>Copy. Read. <em>Build.</em></h2>
      </div>
      <div class="about-prose">
        <ol class="about-list">
          <li><b>Open a system.</b> Inspect the specimen, palette and type ramp. Check the mode — a dark system will produce a very different page from a warm, paper-toned one.</li>
          <li><b>Copy the file.</b> Use the copy button or download <code>DESIGN.md</code> and put it at the root of your project.</li>
          <li><b>Set the constraint.</b> Tell your agent to read the file first and treat it as the source of truth. Be explicit that new colors and fonts are out of bounds.</li>
          <li><b>Build one screen.</b> Small, scoped requests produce better adherence than “build the whole app”. Iterate from there.</li>
        </ol>
      </div>
    </section>

    <section class="about-section">
      <p class="eyebrow">Prompt recipes</p>
      <div class="recipe-grid">
        <article class="recipe">
          <span class="recipe-tag">Marketing site</span>
          <p>“Read DESIGN.md. Build a single landing page for a project-management tool. Use only the system's palette and type ramp. Keep the hero restrained, with one primary action.”</p>
        </article>
        <article class="recipe">
          <span class="recipe-tag">Product UI</span>
          <p>“Read DESIGN.md. Build a settings screen with a sidebar, a form and a destructive action. Match the file's spacing, radii and component states. Do not introduce new tokens.”</p>
        </article>
        <article class="recipe">
          <span class="recipe-tag">Design critique</span>
          <p>“Read DESIGN.md, then review this screenshot against it. List every place the UI deviates from the system's color roles, type scale or spacing rhythm. Be specific and terse.”</p>
        </article>
      </div>
    </section>

    <section class="about-section about-two-col">
      <div>
        <p class="eyebrow">Good to know</p>
        <h2>Questions, <em>answered.</em></h2>
      </div>
      <div class="faq">
        <details>
          <summary>Are these official design systems?<span>+</span></summary>
          <p>No. Each file is an independent study of a public product's visual language, created for the awesome-design-md collection. Brand names and design languages belong to their owners. The files are references for learning and prototyping, not licensed brand kits.</p>
        </details>
        <details>
          <summary>Why Markdown instead of JSON or CSS?<span>+</span></summary>
          <p>Markdown is readable by humans, diffable in Git, and trivially consumable by language models. It can hold prose and tables side by side — which is exactly what a design system needs.</p>
        </details>
        <details>
          <summary>Will an agent follow it exactly?<span>+</span></summary>
          <p>Usually better than with no context, but not perfectly. Adherence improves when you ask for one screen at a time, reference specific sections, and review the output against the file. The prompt recipes above are a good starting point.</p>
        </details>
        <details>
          <summary>Can I contribute a system?<span>+</span></summary>
          <p>Yes — the collection is maintained as plain Markdown alongside this index. Add a <code>DESIGN.md</code> under <code>design-md/</code>, describe it in the catalog, and rebuild. This index reads those source files.</p>
        </details>
        <details>
          <summary>How is this site built?<span>+</span></summary>
          <p>A zero-dependency Node script reads the Markdown, extracts tokens and renders static HTML. No framework, no client-side data fetching, no tracking. It deploys to Cloudflare Pages.</p>
        </details>
      </div>
    </section>

    <section class="about-cta">
      <h2>Start with a <em>feeling.</em></h2>
      <p>Pick the system that looks like the thing you are trying to make.</p>
      <a class="button button-primary" href="/#collection">Browse the library ${icon("arrow")}</a>
    </section>
  </div>`;

  return page(ctx, {
    title: "About the index",
    description:
      `How the design-md.online index turns ${ctx.systems.length} real-world design systems into plain-text DESIGN.md files for AI-assisted UI work.`,
    pathname: "/about/",
    content,
    active: "about",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: `About ${SITE.name}`,
      url: `${ctx.baseUrl}/about/`,
      isPartOf: { "@type": "WebSite", name: SITE.name, url: ctx.baseUrl },
    },
  });
}

/* -------------------------------------------------------------------------- */
/* 404                                                                        */
/* -------------------------------------------------------------------------- */

export function notFoundPage(ctx) {
  const content = `
  <div class="notfound container">
    <p class="eyebrow">Error 404</p>
    <h1>This page hasn't been<br><em>designed yet.</em></h1>
    <p>The link is broken, or the system moved. The library is still right where you left it.</p>
    <div class="notfound-actions">
      <a class="button button-primary" href="/#collection">Browse the library ${icon("arrow")}</a>
      <a class="button button-ghost" href="/">Back to the index</a>
    </div>
    <div class="notfound-token" style="${systemVars(ctx.systems[0])}">
      <span>404</span><span>DESIGN.md not found</span><i></i>
    </div>
  </div>`;
  return page(ctx, {
    title: "Page not found",
    description:
      "That page does not exist. Browse the design system library or head back to the index to find a DESIGN.md.",
    pathname: "/404.html",
    content,
    noindex: true,
  });
}

/* -------------------------------------------------------------------------- */
/* Categories                                                                 */
/* -------------------------------------------------------------------------- */

export function categoriesPage(ctx) {
  const content = `
  <div class="category-page container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Index</a><span>/</span>
      <span aria-current="page">Categories</span>
    </nav>
    <header class="category-hero">
      <p class="eyebrow eyebrow-pulse"><i></i> ${ctx.categories.length} categories · ${ctx.systems.length} systems</p>
      <h1>Every design language,<br><em>sorted.</em></h1>
      <p class="category-lede">The library is grouped into ${ctx.categories.length} categories. Each category page lists its systems with a full DESIGN.md, a token summary and copyable prompts for AI agents.</p>
    </header>
    <div class="category-links category-links-large">
      ${ctx.categories
        .map(
          (category) =>
            `<a href="${categoryPath(category)}"><b>${esc(category.name)}</b><span>${countLabel(category.count, "system")}</span></a>`,
        )
        .join("")}
    </div>
    <p class="category-back"><a class="text-link" href="/#collection">Back to the full library ${icon("arrow")}</a></p>
  </div>`;

  return page(ctx, {
    title: `design-md.online · Design System Categories (${ctx.categories.length})`,
    description: clampText(
      `Browse ${ctx.systems.length} design systems by category: AI, developer tools, SaaS, fintech, commerce, media, automotive and more. Every entry includes a copyable DESIGN.md.`,
    ),
    pathname: "/categories/",
    content,
    active: "library",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${ctx.baseUrl}/categories/#collectionpage`,
          name: "Design system categories",
          url: `${ctx.baseUrl}/categories/`,
          isPartOf: { "@id": `${ctx.baseUrl}/#website` },
          mainEntity: { "@id": `${ctx.baseUrl}/categories/#categories` },
        },
        {
          "@type": "ItemList",
          "@id": `${ctx.baseUrl}/categories/#categories`,
          numberOfItems: ctx.categories.length,
          itemListElement: ctx.categories.map((category, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: category.name,
            url: `${ctx.baseUrl}${categoryPath(category)}`,
          })),
        },
        breadcrumbJsonLd(ctx, [
          { name: "Index", path: "/" },
          { name: "Categories", path: "/categories/" },
        ]),
      ],
    },
  });
}

export function categoryPage(ctx, category) {
  const members = ctx.systems
    .filter((system) => system.category === category.name)
    .sort((a, b) => a.name.localeCompare(b.name));
  const index = ctx.categories.findIndex((entry) => entry.slug === category.slug);
  const prev = ctx.categories[index - 1];
  const next = ctx.categories[index + 1];

  const content = `
  <div class="category-page container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Index</a><span>/</span>
      <a href="/categories/">Categories</a><span>/</span>
      <span aria-current="page">${esc(category.name)}</span>
    </nav>
    <header class="category-hero">
      <p class="eyebrow eyebrow-pulse"><i></i> Category · ${countLabel(category.count, "system")}</p>
      <h1>${esc(category.name)}<br><em>design systems.</em></h1>
      <p class="category-lede">Every entry is a complete DESIGN.md with color tokens, a type ramp, spacing, radii and component rules - ready to copy into a project or hand to an AI agent.</p>
    </header>
    <h2 class="category-grid-title">All ${members.length} systems</h2>
    <div class="card-grid">
      ${members.map((system, itemIndex) => systemCard(system, itemIndex)).join("")}
    </div>
    <nav class="prevnext category-pager" aria-label="Browse categories">
      ${prev ? `<a class="prevnext-link prevnext-prev" href="${categoryPath(prev)}"><span>${icon("arrowLeft")} Previous category</span><b>${esc(prev.name)}</b><em>${countLabel(prev.count, "system")}</em></a>` : `<span class="prevnext-empty"></span>`}
      ${next ? `<a class="prevnext-link prevnext-next" href="${categoryPath(next)}"><span>Next category ${icon("arrowRight")}</span><b>${esc(next.name)}</b><em>${countLabel(next.count, "system")}</em></a>` : `<span class="prevnext-empty"></span>`}
    </nav>
    <p class="category-back"><a class="text-link" href="/categories/">All ${ctx.categories.length} categories ${icon("arrow")}</a></p>
  </div>`;

  return page(ctx, {
    title: `design-md.online · ${category.name} (${countLabel(category.count, "system")})`,
    description: clampText(
      `Explore ${category.count} ${category.name} design systems as DESIGN.md files: exact colors, typography, spacing and component rules you can copy into a project or prompt an AI agent with.`,
    ),
    pathname: categoryPath(category),
    content,
    active: "library",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${ctx.baseUrl}${categoryPath(category)}#collectionpage`,
          name: `${category.name} design systems`,
          url: `${ctx.baseUrl}${categoryPath(category)}`,
          isPartOf: { "@id": `${ctx.baseUrl}/#website` },
          mainEntity: { "@id": `${ctx.baseUrl}${categoryPath(category)}#systems` },
        },
        {
          "@type": "ItemList",
          "@id": `${ctx.baseUrl}${categoryPath(category)}#systems`,
          name: `${category.name} design systems`,
          numberOfItems: members.length,
          itemListElement: members.map((system, itemIndex) => ({
            "@type": "ListItem",
            position: itemIndex + 1,
            name: system.name,
            url: `${ctx.baseUrl}${system.pagePath}`,
          })),
        },
        breadcrumbJsonLd(ctx, [
          { name: "Index", path: "/" },
          { name: "Categories", path: "/categories/" },
          { name: category.name, path: categoryPath(category) },
        ]),
      ],
    },
  });
}
