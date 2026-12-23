// Alexipedia: the "call to support" at the end of each article.
//
// Each article can set its own line in its front matter:
//   support: "The dragons won't slay themselves."
// The site shows that line, then a link to the Support page.
export const support = {
  // The Support page's address. Keep it the same forever: articles,
  // videos and descriptions all point to it.
  path: "support",
  // The link shown after the line.
  linkText: "Patronize me",
  // Used when an article has no `support:` line.
  defaultLine: "You've paid attention. If that didn't feel generous enough:",
};
