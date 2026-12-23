# Setting up Alexipedia

A step-by-step guide, from nothing to a live site with comments. Do the parts in order. Parts 1 to 4 get the site online; part 5 adds comments and can wait.

Wherever you still see `YOUR-CHANNEL` or `YOUR-NAME`, put in your own.

## 0. How the site works

- **Drafts:** keep unfinished articles in `src/content/articles/drafts/`. That folder never goes to GitHub, so nobody can see a draft or its earlier versions. You can still preview a draft on your own computer by setting `publish: true` in it.
- **Publishing:** move the file from `drafts/` up into `src/content/articles/` and commit it. Its public history starts with that commit. After that, don't rename or move the file, because its History link follows the file's name.
- Each article is one Markdown file in `src/content/articles/`. The file name doesn't matter: the address comes from the `slug` in the front matter, so an article is always at `https://alexipedia.com/en/articles/<slug>/`. Every page sits under a language folder (`/en/` now, `/el/` for Greek later), and the bare address `https://alexipedia.com/` sends visitors to `/en/`.
- Only articles with `publish: true` appear on the site. With `publish: false` (or no `publish` line) they stay hidden.
- The front matter you already use works as it is: `title`, `slug`, `author`, `date`, `publish`, `tags`. You can add `description:` with one sentence for search engines and link previews, and `comments: false` to turn the comment box off for one article.
- Every article ends with a line that asks readers to support you, followed by a "Patronize me" link to your Support page (change the link text with `linkText` in `src/custom/support.config.ts`). Give an article its own line with `support: "The dragons won't slay themselves."` in its front matter. Without it, the default line in `src/custom/support.config.ts` is used. Before publishing, replace `YOUR-NAME` in `src/content/pages/support.md` with your Liberapay and Ko-fi names.
- Each article page has a "History" link to its edit history on GitHub.
- Comments are filed under the slug, not the page's address. **Never change an article's slug once it is published**: its address and its comments both depend on it.

## 1. See the site on your own computer (optional, recommended)

1. Install Node.js version 22.23.4 or newer from https://nodejs.org (choose the LTS version).
2. Put the `alexipedia` folder somewhere OneDrive doesn't sync (for example `C:\sites\alexipedia`), open a terminal in it (the folder that contains `package.json` and this `SETUP.md`) and run the commands below. The first install takes a few minutes. Don't run `npm audit fix --force` if npm suggests it.
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:4321 in your browser. While `npm run dev` runs, the page updates whenever you save a file. In this preview mode, articles with `publish: false` are hidden too, so set `publish: true` to see one.
4. Press Ctrl+C in the terminal to stop.

## 2. Put the site on GitHub

1. Create a GitHub account if you don't have one.
2. Create a new **public** repository named `alexipedia`. It must be public so that each article's history is visible.
3. Upload this folder to it (with GitHub Desktop, or `git init`, `git add .`, `git commit`, `git push`).
4. In `astro-paper.config.ts`, replace `YOUR-CHANNEL` with your YouTube handle.

## 3. Buy the domain

1. Create a Cloudflare account at https://dash.cloudflare.com.
2. Go to **Domain Registration → Register Domains** and buy your domain. Cloudflare sells at cost, without markup.
3. Check that **WHOIS privacy / redaction** is on, so your real name and address don't appear in the public domain records.
4. In `astro-paper.config.ts`, put your domain in `url` and `profile` (already done: `alexipedia.com`).

## 4. Publish the site with Cloudflare

1. In Cloudflare, go to **Workers & Pages** → **Create application** → **From Git repository** → **Connect GitHub**, and pick the `alexipedia` repository (give Cloudflare access to that repository only).
2. Settings (Cloudflare usually fills these in itself; check them):
   - Project name: `alexipedia`
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Production branch: `main`
   The rest comes from `wrangler.jsonc` and `.node-version` in the repository.
3. Click **Deploy**. A few minutes later the site is live at an address ending in `.workers.dev`.
4. Later, under the project's **Settings** → **Domains & Routes**, add your domain. Cloudflare sets up the address and HTTPS by itself.

From now on, every time you push a change to GitHub, the site rebuilds by itself.

### Linking a video to a version of the site

When you publish a video, tag the commit it matches:
```
git tag video-01
git push origin video-01
```
The link to put under the video is `https://github.com/alexipedia/alexipedia/tree/video-01`.

## 5. Comments (Giscus)

Comments are stored as GitHub Discussions in your site's repository, one discussion per article. Readers sign in with GitHub to comment. It's free and there's no server to look after.

### 5.1 Turn on Discussions
1. On GitHub, open your `alexipedia` repository → **Settings** → **General** → **Features**, and tick **Discussions**.
2. Open the new **Discussions** tab → the pencil next to **Categories** → **New category**. Name it `Comments`, choose the format **Announcement** (so only you and Giscus can start discussions; anyone signed in can reply), and save.

### 5.2 Install the Giscus app
Go to https://github.com/apps/giscus → **Install** → **Only select repositories** → pick `alexipedia`.

### 5.3 Connect the site
1. Go to https://giscus.app. Under **Repository**, type `alexipedia/alexipedia`; it should say the repository meets all criteria. Under **Discussion Category**, choose `Comments`.
2. Further down, the page shows a script. Copy the values of `data-repo-id` and `data-category-id` into `src/custom/comments.config.ts` (and set `repo` to your repository's name). The other settings on giscus.app don't matter: the site sets them itself.
3. Commit and push. Comment boxes now appear under published articles (not under ones with `comments: false`).

### 5.4 Moderating
- You get a GitHub notification for every comment (choose email or the GitHub app under your GitHub settings → **Notifications**).
- To hide, edit or delete a comment, open it on GitHub (each comment has a link to it): the **…** menu on the comment. You can also **lock** a discussion to stop new comments on one article.
- To block someone from all your repositories: your GitHub settings → **Blocked users**.
- Comments sit in your repository, so you're expected to remove abusive ones.

### 5.5 Backups (automatic)
Every Monday, GitHub saves all comments to `comments-backup/comments.json` in the repository. The first time, run it by hand: **Actions** tab → **Back up comments** → **Run workflow**. Each time you update your own copy of the site, the backup comes with it, so even if GitHub were ever unavailable you'd keep the comments up to that week.

## 6. Changing the look later

- Reading font: `src/styles/theme.css` (`--font-app`) and the two `@fontsource-variable/noto-sans` lines in `src/layouts/Layout.astro`.
- Home page introduction: `src/pages/index.astro`. About page: `src/content/pages/about.md`.
- Menu and button labels: `src/i18n/lang/en.ts`.
- Site name, links and features: `astro-paper.config.ts`.
