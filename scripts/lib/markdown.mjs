/**
 * Small, dependency-free Markdown renderer tuned for DESIGN.md documents.
 * Handles headings, paragraphs, lists, tables, code fences, blockquotes,
 * horizontal rules, inline styles, links and {colors.token} chips.
 */

const HTML_ESCAPES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]);
}

export function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, "")
    .replace(/&amp;/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "section";
}

function stripMarkdown(value) {
  return String(value)
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .replace(/&amp;/g, "&")
    .trim();
}

function isTableStart(lines, index) {
  if (!lines[index] || !lines[index].includes("|")) return false;
  const next = lines[index + 1] || "";
  return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(next);
}

function splitRow(row) {
  let value = row.trim();
  if (value.startsWith("|")) value = value.slice(1);
  if (value.endsWith("|")) value = value.slice(0, -1);

  const cells = [];
  let buffer = "";
  let inCode = false;
  for (let i = 0; i < value.length; i++) {
    const char = value[i];
    if (char === "`") inCode = !inCode;
    if (char === "|" && !inCode) {
      cells.push(buffer.trim());
      buffer = "";
    } else {
      buffer += char;
    }
  }
  cells.push(buffer.trim());
  return cells;
}

function renderInline(text, colors) {
  let source = escapeHtml(text);

  const codeSpans = [];
  source = source.replace(/`([^`]+)`/g, (_match, code) => {
    codeSpans.push(code);
    return `\u0000CODE${codeSpans.length - 1}\u0000`;
  });

  source = source.replace(
    /\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g,
    (_match, label, href) => {
      let url = href;
      const local = url.match(/^design-md\/([^/]+)\/DESIGN\.md$/);
      if (local) url = `/design/${local[1]}/`;
      const external =
        /^https?:\/\//i.test(url) ||
        /^\/\//.test(url) ||
        /^mailto:/i.test(url);
      if (external) return `<span>${label}</span>`;
      return `<a href="${url}">${label}</a>`;
    },
  );

  source = source.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  source = source.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:!?]|$)/g, "$1<em>$2</em>");

  if (colors && Object.keys(colors).length) {
    source = source.replace(/\{colors\.([A-Za-z0-9_-]+)\}/g, (match, key) => {
      const hex = colors[key];
      if (!hex) return `<code>${match}</code>`;
      return `<span class="tok-inline"><span class="tok-inline-dot" style="background:${escapeHtml(hex)}"></span><code>${match}</code></span>`;
    });
  }

  source = source.replace(/\u0000CODE(\d+)\u0000/g, (_match, index) => {
    const code = codeSpans[Number(index)];
    const token = code.match(/^\{colors\.([A-Za-z0-9_-]+)\}$/);
    if (token && colors && colors[token[1]]) {
      return `<span class="tok-inline"><span class="tok-inline-dot" style="background:${escapeHtml(colors[token[1]])}"></span><code>${code}</code></span>`;
    }
    return `<code>${code}</code>`;
  });

  return source;
}

function parseList(lines, start, colors) {
  const first = lines[start].match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
  const baseIndent = first[1].replace(/\t/g, "  ").length;
  const ordered = /^\d/.test(first[2]);
  const startNumber = ordered ? Number.parseInt(first[2], 10) : 1;
  const items = [];
  let index = start;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) break;

    const match = line.match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
    const indent = match ? match[1].replace(/\t/g, "  ").length : 0;

    if (match && indent === baseIndent) {
      items.push({ text: match[3], children: [] });
      index++;
      continue;
    }

    if (match && indent > baseIndent) {
      const nested = parseList(lines, index, colors);
      if (items.length) items[items.length - 1].children.push(nested.html);
      index = nested.next;
      continue;
    }

    if (match && indent < baseIndent) break;

    if (items.length && /^\s+/.test(line)) {
      items[items.length - 1].text += ` ${line.trim()}`;
      index++;
      continue;
    }

    break;
  }

  const tag = ordered ? "ol" : "ul";
  const startAttr = ordered && startNumber !== 1 ? ` start="${startNumber}"` : "";
  const html =
    `<${tag}${startAttr}>` +
    items
      .map(
        (item) =>
          `<li>${renderInline(item.text, colors)}${item.children.join("")}</li>`,
      )
      .join("") +
    `</${tag}>`;

  return { html, next: index };
}

function parseTable(lines, start, colors) {
  const header = splitRow(lines[start]);
  const separator = splitRow(lines[start + 1]);
  const aligns = separator.map((cell) => {
    if (/^:-+:$/.test(cell)) return "center";
    if (/^-+:$/.test(cell)) return "right";
    return "left";
  });

  const rows = [];
  let index = start + 2;
  while (index < lines.length && lines[index].includes("|") && lines[index].trim()) {
    rows.push(splitRow(lines[index]));
    index++;
  }

  const renderCell = (cell, cellIndex, tag) => {
    const align = aligns[cellIndex] || "left";
    return `<${tag} style="text-align:${align}">${renderInline(cell, colors)}</${tag}>`;
  };

  const html = [
    '<div class="table-scroll"><table>',
    "<thead><tr>",
    header.map((cell, i) => renderCell(cell, i, "th")).join(""),
    "</tr></thead>",
    "<tbody>",
    rows
      .map(
        (row) =>
          "<tr>" +
          header.map((_, i) => renderCell(row[i] ?? "", i, "td")).join("") +
          "</tr>",
      )
      .join(""),
    "</tbody></table></div>",
  ].join("");

  return { html, next: index };
}

function isBlockStart(lines, index) {
  const line = lines[index];
  if (!line || !line.trim()) return true;
  if (/^#{1,6}\s+/.test(line)) return true;
  if (/^\s*(```|~~~)/.test(line)) return true;
  if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) return true;
  if (/^\s*([-*+]|\d+\.)\s+/.test(line)) return true;
  if (/^\s*>/.test(line)) return true;
  if (isTableStart(lines, index)) return true;
  return false;
}

export function renderMarkdown(markdown, options = {}) {
  const colors = options.colors || {};
  const lines = String(markdown).replace(/\r\n?/g, "\n").split("\n");
  const html = [];
  const toc = [];
  const usedIds = new Map();
  let index = 0;

  const uniqueId = (text) => {
    const base = slugify(text);
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  while (index < lines.length) {
    const line = lines[index];

    if (!line.trim()) {
      index++;
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (heading) {
      const level = heading[1].length;
      const rawText = heading[2];
      const plain = stripMarkdown(rawText);
      const id = uniqueId(plain);
      const tag = `h${level}`;
      html.push(
        `<${tag} id="${id}">${renderInline(rawText, colors)}<a class="heading-anchor" href="#${id}" aria-label="Link to ${escapeHtml(plain)}">#</a></${tag}>`,
      );
      if (level === 2 || level === 3) {
        toc.push({ depth: level, text: plain, id });
      }
      index++;
      continue;
    }

    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      html.push("<hr>");
      index++;
      continue;
    }

    if (/^\s*(```|~~~)/.test(line)) {
      const fence = line.trim().slice(0, 3);
      const language = line.trim().slice(3).trim();
      const code = [];
      index++;
      while (index < lines.length && !lines[index].trim().startsWith(fence)) {
        code.push(lines[index]);
        index++;
      }
      index++;
      html.push(
        `<pre><code${language ? ` class="language-${escapeHtml(language)}"` : ""}>${escapeHtml(code.join("\n"))}</code></pre>`,
      );
      continue;
    }

    if (isTableStart(lines, index)) {
      const table = parseTable(lines, index, colors);
      html.push(table.html);
      index = table.next;
      continue;
    }

    if (/^\s*>/.test(line)) {
      const quote = [];
      while (index < lines.length && /^\s*>/.test(lines[index])) {
        quote.push(lines[index].replace(/^\s*>\s?/, ""));
        index++;
      }
      html.push(`<blockquote>${renderInline(quote.join(" "), colors)}</blockquote>`);
      continue;
    }

    if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
      const list = parseList(lines, index, colors);
      html.push(list.html);
      index = list.next;
      continue;
    }

    const paragraph = [line.trim()];
    index++;
    while (index < lines.length && !isBlockStart(lines, index)) {
      paragraph.push(lines[index].trim());
      index++;
    }
    html.push(`<p>${renderInline(paragraph.join(" "), colors)}</p>`);
  }

  return { html: html.join("\n"), toc };
}
