import { getRelativeLocaleUrl } from "astro:i18n";
import config from "@/config";

function getIdSlug(id: string): string {
  const postId = id.split("/");
  return postId.length > 0 ? String(postId[postId.length - 1]) : id;
}

// Alexipedia: an article's address is always /en/articles/<slug>, whatever
// folder its file sits in, so files can be reorganized without breaking
// links or detaching comments.
function getPostSlugPath(id: string, _filePath: string | undefined): string {
  return String(getIdSlug(id));
}

/**
 * Returns the slug-only path for use as a route param in `getStaticPaths`.
 * No base prefix, no locale — Astro handles those at a higher level.
 * e.g. `/examples/my-post`
 */
export function getPostSlug(id: string, filePath: string | undefined): string {
  return `/${getPostSlugPath(id, filePath)}`;
}

/**
 * Returns a fully navigable URL for use in `<a href>` and RSS links.
 * Applies both locale routing and the configured Astro base via
 * `getRelativeLocaleUrl`.
 * e.g. `/articles/my-article` or `/en/articles/my-article`
 */
export function getPostUrl(
  id: string,
  filePath: string | undefined,
  locale: string | undefined = config.site.lang
): string {
  return getRelativeLocaleUrl(
    locale,
    `articles/${getPostSlugPath(id, filePath)}`
  );
}
