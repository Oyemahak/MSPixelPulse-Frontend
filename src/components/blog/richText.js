// Inline rich text shared by the React article renderer and the static SEO
// snapshot. Article copy stays plain data; only two inline marks are supported:
//   [link label](/internal-path or https://external)   and   **strong text**
// Anything else is rendered as literal text, so copy can never inject markup.

// A link may be wrapped in strong marks: **[label](/path)**
const inlinePattern = /\*\*\[([^\]]+)\]\(([^)\s]+)\)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

export function parseInline(text = "") {
  const source = String(text);
  const tokens = [];
  let cursor = 0;

  for (const match of source.matchAll(inlinePattern)) {
    if (match.index > cursor) tokens.push({ type: "text", value: source.slice(cursor, match.index) });
    if (match[1]) tokens.push({ type: "link", label: match[1], href: match[2], strong: true });
    else if (match[3]) tokens.push({ type: "link", label: match[3], href: match[4] });
    else tokens.push({ type: "strong", value: match[5] });
    cursor = match.index + match[0].length;
  }

  if (cursor < source.length) tokens.push({ type: "text", value: source.slice(cursor) });
  return tokens;
}

export function isExternalHref(href = "") {
  return /^https?:\/\//i.test(href);
}

export function inlineToPlain(text = "") {
  return parseInline(text)
    .map((token) => (token.type === "link" ? token.label : token.value))
    .join("");
}

export function inlineToHtml(text = "", escapeHtml = (value) => value) {
  return parseInline(text)
    .map((token) => {
      if (token.type === "strong") return `<strong>${escapeHtml(token.value)}</strong>`;
      if (token.type === "link") {
        const rel = isExternalHref(token.href) ? ' rel="noopener noreferrer"' : "";
        const link = `<a href="${escapeHtml(token.href)}"${rel}>${escapeHtml(token.label)}</a>`;
        return token.strong ? `<strong>${link}</strong>` : link;
      }
      return escapeHtml(token.value);
    })
    .join("");
}

// Every piece of reader-facing copy inside a block, for word counts and search.
export function blockText(block) {
  if (typeof block === "string") return inlineToPlain(block);
  if (!block) return "";
  const parts = [block.text, block.title, block.caption, block.note, block.alt];
  if (Array.isArray(block.items)) {
    for (const item of block.items) {
      if (typeof item === "string") parts.push(item);
      else parts.push(item.title, item.body, item.label);
    }
  }
  if (Array.isArray(block.columns)) parts.push(...block.columns);
  if (Array.isArray(block.rows)) parts.push(...block.rows.flat());
  return parts.filter(Boolean).map(inlineToPlain).join(" ");
}

export function postWordCount(post = {}) {
  const parts = [post.excerpt, post.shortAnswer?.text, ...(post.shortAnswer?.points || [])];
  for (const section of post.sections || []) {
    parts.push(section.heading, section.body, ...(section.paragraphs || []), ...(section.bullets || []));
    for (const step of section.steps || []) parts.push(step.title, step.body);
    for (const block of section.blocks || []) parts.push(blockText(block));
  }
  for (const item of post.faq || []) parts.push(item.question, item.answer);
  return parts.filter(Boolean).map(inlineToPlain).join(" ").split(/\s+/).filter(Boolean).length;
}
