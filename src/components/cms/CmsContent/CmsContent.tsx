import { createElement, type ReactNode } from "react";
import styles from "./CmsContent.module.scss";

const tags = new Set(["p", "h2", "h3", "h4", "h5", "ul", "ol", "li", "strong", "b", "em", "i", "blockquote", "a", "br"]);
type Node = { tag: string; href?: string; children: Array<Node | string> };

function decode(value: string) {
  const named: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
  return value.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (whole, entity: string) => {
    if (entity[0] !== "#") return named[entity.toLowerCase()] ?? whole;
    const n = entity[1]?.toLowerCase() === "x" ? parseInt(entity.slice(2), 16) : Number(entity.slice(1));
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : whole;
  });
}

function safeHref(value?: string) {
  if (!value) return undefined;
  const href = decode(value).trim();
  if (/[\\\u0000-\u001f]/.test(href)) return undefined;
  return /^(https?:\/\/|mailto:|tel:)/i.test(href) || /^\/(?!\/)/.test(href) ? href : undefined;
}

/** Render the CMS formatting subset as React elements without executing CMS HTML. */
export default function CmsContent({ html }: { html: string }) {
  const root: Node = { tag: "div", children: [] };
  const stack = [root];
  const source = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
  for (const token of source.match(/<[^>]*>|[^<]+|</g) ?? []) {
    const match = token.match(/^<\s*(\/?)\s*([a-z\d]+)\b[^>]*>/i);
    if (!match) { if (!token.startsWith("<!")) stack[stack.length - 1].children.push(decode(token)); continue; }
    const tag = match[2].toLowerCase();
    if (!tags.has(tag)) continue;
    if (match[1]) {
      const index = stack.map(node => node.tag).lastIndexOf(tag);
      if (index > 0) stack.length = index;
      continue;
    }
    const href = tag === "a" ? token.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i) : null;
    const node: Node = { tag, href: safeHref(href?.[1] || href?.[2] || href?.[3]), children: [] };
    stack[stack.length - 1].children.push(node);
    if (tag !== "br" && !token.endsWith("/>")) stack.push(node);
  }
  function render(node: Node | string, key: number): ReactNode {
    if (typeof node === "string") return node;
    if (node.tag === "br") return createElement("br", { key });
    return createElement(node.tag, { key, ...(node.tag === "a" ? { href: node.href } : {}) }, node.children.map(render));
  }
  return <div className={styles.content}>{root.children.map(render)}</div>;
}
