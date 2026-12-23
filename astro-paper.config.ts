import { defineAstroPaperConfig } from "./src/types/config";

// Alexipedia site settings. Replace YOUR-DOMAIN and alexipedia
// once you have them (see SETUP.md).
export default defineAstroPaperConfig({
  site: {
    url: "https://YOUR-DOMAIN/",
    title: "Alexipedia",
    description: "Articles by Alexander Alexis.",
    author: "Alexander Alexis",
    profile: "https://YOUR-DOMAIN/en/about/",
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
    { name: "youtube", url: "https://www.youtube.com/@YOUR-CHANNEL" },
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
