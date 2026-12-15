/**
 * Tiny YAML subset parser — enough for DESIGN.md frontmatter.
 * Supports nested maps with 2-space indentation and scalar values.
 */
export function parseYaml(lines) {
  const root = {};
  const stack = [{ indent: -1, obj: root }];

  for (const raw of lines) {
    if (!raw.trim() || raw.trimStart().startsWith("#")) continue;
    const match = raw.match(/^(\s*)([^:][^:]*?):(?:\s+(.*)|\s*)$/);
    if (!match) continue;

    const indent = match[1].replace(/\t/g, "  ").length;
    const key = match[2].trim();
    const rest = (match[3] ?? "").trim();

    while (stack.length > 1 && stack[stack.length - 1].indent >= indent) {
      stack.pop();
    }

    const parent = stack[stack.length - 1].obj;
    if (rest === "") {
      const child = {};
      parent[key] = child;
      stack.push({ indent, obj: child });
    } else {
      parent[key] = parseScalar(rest);
    }
  }

  return root;
}

function parseScalar(rawValue) {
  let v = rawValue;
  let quote = null;

  // Strip inline comments that sit outside of quotes.
  for (let i = 0; i < v.length; i++) {
    const char = v[i];
    if ((char === '"' || char === "'") && v[i - 1] !== "\\") {
      if (quote === char) quote = null;
      else if (!quote) quote = char;
    }
    if (char === "#" && !quote && (i === 0 || /\s/.test(v[i - 1]))) {
      v = v.slice(0, i);
      break;
    }
  }

  v = v.trim();
  if (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  ) {
    v = v.slice(1, -1);
  }
  return v.trim();
}

export function splitFrontmatter(text) {
  const normalized = text.replace(/\r\n?/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { data: null, body: normalized, hasFrontmatter: false };
  }

  const lines = normalized.split("\n");
  let end = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === "---") {
      end = i;
      break;
    }
  }
  if (end === -1) {
    return { data: null, body: normalized, hasFrontmatter: false };
  }

  return {
    data: parseYaml(lines.slice(1, end)),
    body: lines.slice(end + 1).join("\n").replace(/^\n+/, ""),
    hasFrontmatter: true,
  };
}
