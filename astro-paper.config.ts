import { defineAstroPaperConfig } from "./src/types/config";

// Alexipedia site settings (see SETUP.md).
export default defineAstroPaperConfig({
  site: {
    url: "https://alexipedia.com/",
    title: "Alexipedia",
    description: "Articles by Alexander Alexis.",
    author: "Alexander Alexis",
    profile: "https://alexipedia.com/en/about/",
    lang: "en",
    timezone: "Asia/Nicosia",
    dir: "ltr",
  },
  posts: {
    perPage: 10,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    // Each article links to its public edit history on GitHub.
    editPost: {
      enabled: true,
      url: "https://github.com/alexipedia/alexipedia/commits/main/",
    },
    search: "pagefind",
    toc: false,
  },
  socials: [
    { name: "youtube", url: "https://www.youtube.com/@AlexipediaOfficial" },
    {
      name: "x",
      url: "https://x.com/alexxipedia",
      linkTitle: "Alexander Alexis on X",
    },
    { name: "github", url: "https://github.com/alexipedia/alexipedia" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20article&body=" },
  ],
});
