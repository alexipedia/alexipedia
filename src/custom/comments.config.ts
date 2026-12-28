// Alexipedia comments (Giscus: comments are stored as GitHub Discussions in
// your site's repository, and commenters sign in with GitHub).
//
// Fill in the four values from https://giscus.app (see SETUP.md, section 5).
// While repoId or categoryId is empty, articles show no comment box.
export const comments = {
  // Your site's repository, e.g. "alexander-alexis/alexipedia"
  repo: "alexipedia/alexipedia",
  repoId: "R_kgDOWelxsw",
  // The Discussions category that holds the comments
  category: "Comments",
  categoryId: "DIC_kwDOWelxs84DOlM9",
};

// Each article's comment thread is named after its slug, never after the
// page's real address, so comments stay attached even if addresses change.
// Don't change this once the site has comments.
export function commentThreadId(slug: string, lang = "en"): string {
  return `/${lang}/articles/${slug}`;
}
