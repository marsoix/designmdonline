/**
 * Computes real statistics from the parsed DESIGN.md systems.
 * Everything here runs at build time; the output is plain data for the
 * /insights/ page.
 */

function rgb(hex) {
  const clean = String(hex || "").replace("#", "");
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

function toHex({ r, g, b }) {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
      .join("")
  );
}

function hsl(hex) {
  const { r, g, b } = rgb(hex);
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
  }
  return { h, s, l };
}

const HUE_FAMILIES = [
  { name: "Red", from: 345, to: 15 },
  { name: "Orange", from: 15, to: 40 },
  { name: "Yellow", from: 40, to: 65 },
  { name: "Green", from: 65, to: 160 },
  { name: "Teal", from: 160, to: 195 },
  { name: "Blue", from: 195, to: 250 },
  { name: "Purple", from: 250, to: 290 },
  { name: "Pink", from: 290, to: 345 },
];

function hueFamily(hex) {
  const { h, s, l } = hsl(hex);
  if (s < 0.12 || l < 0.06 || l > 0.94) return "Neutral";
  const found = HUE_FAMILIES.find((family) =>
    family.from <= family.to
      ? h >= family.from && h < family.to
      : h >= family.from || h < family.to,
  );
  return found ? found.name : "Neutral";
}

function topEntries(map, limit) {
  return [...map.entries()]
    .sort((a, b) => b[1].count - a[1].count || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([name, data]) => ({ name, ...data }));
}

function addTo(map, key, system, extra = {}) {
  if (!map.has(key)) map.set(key, { count: 0, systems: [], rgbSum: { r: 0, g: 0, b: 0 }, ...extra });
  const entry = map.get(key);
  entry.count += 1;
  entry.systems.push({ name: system.name, slug: system.slug, pagePath: system.pagePath });
  if (extra.rgb) {
    entry.rgbSum.r += extra.rgb.r;
    entry.rgbSum.g += extra.rgb.g;
    entry.rgbSum.b += extra.rgb.b;
  }
}

export function computeInsights(systems, categories) {
  const total = systems.length;
  const colorTokens = systems.reduce((sum, system) => sum + system.colorCount, 0);
  const typeStyles = systems.reduce((sum, system) => sum + system.typeStyleCount, 0);
  const dark = systems.filter((system) => system.theme.isDark).length;
  const light = total - dark;

  const hueMap = new Map();
  const displayFonts = new Map();
  const bodyFonts = new Map();
  const radii = new Map();

  for (const system of systems) {
    const primary = system.theme.primary || "#888888";
    addTo(hueMap, hueFamily(primary), system, { rgb: rgb(primary) });

    const display = system.fonts.display?.family;
    if (display) addTo(displayFonts, display, system);
    const body = system.fonts.body?.family;
    if (body) addTo(bodyFonts, body, system);

    const radius = Math.round(Number(system.theme.radius) || 0);
    addTo(radii, `${radius}px`, system);
  }

  const hueGroups = topEntries(hueMap, 9).map((group) => ({
    name: group.name,
    count: group.count,
    color: toHex({
      r: group.rgbSum.r / group.count,
      g: group.rgbSum.g / group.count,
      b: group.rgbSum.b / group.count,
    }),
    systems: group.systems.slice(0, 3),
  }));

  const radiiList = [...radii.entries()]
    .map(([value, data]) => ({ value, count: data.count }))
    .sort((a, b) => parseInt(a.value, 10) - parseInt(b.value, 10));

  return {
    totals: {
      systems: total,
      categories: categories.length,
      colorTokens,
      typeStyles,
      avgColors: Math.round((colorTokens / total) * 10) / 10,
      avgTypeStyles: Math.round((typeStyles / total) * 10) / 10,
      dark,
      light,
      darkPct: Math.round((dark / total) * 100),
    },
    hueGroups,
    displayFonts: topEntries(displayFonts, 10).map((entry) => ({
      family: entry.name,
      count: entry.count,
      systems: entry.systems.slice(0, 3),
    })),
    bodyFonts: topEntries(bodyFonts, 8).map((entry) => ({
      family: entry.name,
      count: entry.count,
      systems: entry.systems.slice(0, 3),
    })),
    categories: [...categories].sort((a, b) => b.count - a.count),
    radii: radiiList,
    darkExamples: systems
      .filter((system) => system.theme.isDark)
      .slice(0, 3)
      .map((system) => ({ name: system.name, pagePath: system.pagePath })),
    lightExamples: systems
      .filter((system) => !system.theme.isDark)
      .slice(0, 3)
      .map((system) => ({ name: system.name, pagePath: system.pagePath })),
  };
}
