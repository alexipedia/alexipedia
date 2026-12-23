import { support } from "../custom/support.config.ts";

/**
 * Alexipedia: adds the article's "call to support" line where the article's
 * text ends, just before the footnotes: the article's own `support:` line
 * from its front matter (or the default line), then a link to the Support
 * page. Only articles get it, not the About or Support pages.
 */
export const rehypeSupportLine = () => (tree, file) => {
  const path = String(file.path ?? "").replaceAll("\\", "/");
  if (!path.includes("/src/content/articles/")) return;

  // The Support page in the article's language. Articles are English for
  // now; when other languages are added, this reads the language folder.
  const lang = "en";

  const frontmatter = file.data?.astro?.frontmatter ?? {};
  const line =
    typeof frontmatter.support === "string" && frontmatter.support.trim()
      ? frontmatter.support.trim()
      : support.defaultLine;

  const paragraph = {
    type: "element",
    tagName: "p",
    properties: { className: ["support-line"], dataPagefindIgnore: "" },
    children: [
      { type: "text", value: `${line} ` },
      {
        type: "element",
        tagName: "a",
        properties: { href: `/${lang}/${support.path}/` },
        children: [{ type: "text", value: support.linkText }],
      },
    ],
  };

  const footnotes = tree.children.findIndex(
    node =>
      node.type === "element" &&
      node.tagName === "section" &&
      node.properties?.dataFootnotes !== undefined
  );
  if (footnotes === -1) tree.children.push(paragraph);
  else tree.children.splice(footnotes, 0, paragraph);
};
