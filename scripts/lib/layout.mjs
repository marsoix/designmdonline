import { escapeHtml as esc } from "./markdown.mjs";

export { esc };

export const SITE = {
  name: "design-md.online",
  tagline: "A field guide to design systems, written for humans and their agents.",
  repo: "https://github.com/VoltAgent/awesome-design-md",
  getdesign: "https://getdesign.md",
  license: "https://github.com/VoltAgent/awesome-design-md/blob/main/LICENSE",
};

const ICONS = {
  arrow: '<path d="M7 17 17 7M9 7h8v8"/>',
  arrowLeft: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  arrowRight: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  github:
    '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>',
  copy:
    '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 19h16"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/>',
  sun:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  external: '<path d="M14 4h6v6M20 4 10 14M9 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-4"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5"/>',
  spark:
    '<path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1"/>',
  file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8Zm0 0v5h5"/>',
  layers:
    '<path d="m12 3 9 5-9 5-9-5 9-5Zm9 9-9 5-9-5m18 4-9 5-9-5"/>',
};

export function icon(name, className = "") {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
}

export function head(ctx, options) {
  const {
    title,
    description,
    pathname = "/",
    extraFonts = [],
    type = "website",
    jsonLd = null,
    bodyClass = "",
    noindex = false,
  } = options;
  const canonical = `${ctx.baseUrl}${pathname === "/" ? "/" : pathname}`;
  const withBrand = `${title} — ${SITE.name}`;
  const fullTitle =
    title.includes(SITE.name) || withBrand.length > 66 ? title : withBrand;
  const fontHref =
    "https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap";
  const fontLinks = [
    `<link rel="preconnect" href="https://fonts.googleapis.com">`,
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`,
    `<link href="${fontHref}" rel="stylesheet">`,
    ...extraFonts.map(
      (href) => `<link href="${esc(href)}" rel="stylesheet">`,
    ),
  ].join("\n  ");

  return `<!doctype html>
<html lang="en" data-theme="light" class="${esc(bodyClass)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonical)}">
  ${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">'}
  <meta name="theme-color" content="#f4efe4">
  <meta property="og:type" content="${esc(type)}">
  <meta property="og:site_name" content="${esc(SITE.name)}">
  <meta property="og:locale" content="en_US">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${ctx.baseUrl}/assets/og.png">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="design-md.online - a field guide to design systems, written for humans and their agents.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(fullTitle)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${ctx.baseUrl}/assets/og.png">
  <meta name="twitter:image:alt" content="design-md.online - a field guide to design systems, written for humans and their agents.">
  ${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll("<", "\\u003c")}</script>` : ""}
  <link rel="icon" href="/assets/favicon.svg?v=${esc(ctx.assetVersion)}" type="image/svg+xml">
  ${fontLinks}
  <script>
    (function () {
      try {
        var stored = localStorage.getItem("adm-theme");
        var theme = stored || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
        document.documentElement.dataset.theme = theme;
      } catch (error) {}
    })();
  </script>
  <link rel="stylesheet" href="/assets/styles.css?v=${esc(ctx.assetVersion)}">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>`;
}

export function header(ctx, active = "") {
  const links = [
    { href: "/#collection", label: "Library", key: "library" },
    { href: "/insights/", label: "Insights", key: "insights" },
    { href: "/guides/design-md-for-ai-agents/", label: "Guide", key: "guide" },
    { href: "/#how", label: "How it works", key: "how" },
    { href: "/about/", label: "About", key: "about" },
  ];
  return `
  <header class="site-header" data-header>
    <div class="container header-inner">
      <a class="brand" href="/">
        <span class="brand-mark">${icon("spark")}</span>
        <span class="brand-type">design-md<span class="brand-dot">.</span>online</span>
      </a>
      <nav class="site-nav" id="site-nav" aria-label="Primary">
        ${links
          .map(
            (link) =>
              `<a href="${link.href}"${active === link.key ? ' aria-current="page"' : ""}>${link.label}</a>`,
          )
          .join("")}
      </nav>
      <div class="header-tools">
        <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Toggle color theme">
          <span class="theme-sun">${icon("sun")}</span>
          <span class="theme-moon">${icon("moon")}</span>
        </button>
        <button class="icon-btn menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">
          <span class="menu-open">${icon("menu")}</span>
          <span class="menu-close">${icon("close")}</span>
        </button>
      </div>
    </div>
  </header>`;
}

export function footer(ctx, categories = []) {
  const topCategories = categories.slice(0, 6);
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-lead">
        <div class="footer-brand">
          <span class="brand-mark brand-mark-lg">${icon("spark")}</span>
          <p class="footer-wordmark">design-md<span>.</span>online<br><em>index</em></p>
          <p class="footer-blurb">${esc(SITE.tagline)}</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <p class="footer-heading">Library</p>
            <a href="/#collection">All systems</a>
            <a href="/#categories">Categories</a>
            <a href="/insights/">Insights</a>
            <a href="/#how">How it works</a>
            <a href="/about/">About the index</a>
          </div>
          <div class="footer-col">
            <p class="footer-heading">Categories</p>
            ${topCategories
              .map(
                (category) =>
                  `<a href="/category/${esc(category.slug)}/">${esc(category.name)}</a>`,
              )
              .join("")}
          </div>
          <div class="footer-col">
            <p class="footer-heading">For agents</p>
            <a href="/guides/design-md-for-ai-agents/">AI agent guide</a>
            <a href="/llms.txt">llms.txt</a>
            <a href="/data/systems.json">systems.json</a>
            <a href="/sitemap.xml">sitemap.xml</a>
            <a href="/design/stripe/DESIGN.md" download>Example DESIGN.md</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>An independent, open-source index of the awesome-design-md collection.</p>
        <p>Brand names and design languages belong to their owners. Built for study, not imitation.</p>
      </div>
      <div class="footer-legal">
        <a href="/about/">About</a><span>·</span>
        <a href="/contact/">Contact</a><span>·</span>
        <a href="/privacy/">Privacy</a><span>·</span>
        <a href="/legal/">Legal</a>
      </div>
    </div>
  </footer>`;
}

export function page(ctx, options) {
  const { content, ...rest } = options;
  return `${head(ctx, rest)}${header(ctx, rest.active)}<main id="main">${content}</main>${footer(
    ctx,
    ctx.categories,
  )}<div class="toast" role="status" aria-live="polite" data-toast></div><script src="/assets/app.js?v=${esc(ctx.assetVersion)}" defer></script></body></html>`;
}
