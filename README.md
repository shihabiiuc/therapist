# Therapist: a free Astro theme for therapists & counselors

A calm, warm and SEO-ready Astro theme for therapists, counselors, psychologists and coaches. It ships with a services
archive that grows with you, a Netlify-ready consult form, a Calendly embed and gentle, accessible animations.

![Therapist theme preview](screenshots/cover.png)

**[Live demo →](https://therapist-astro.netlify.app/)**

## Features

- **Pages:** Home, About, Services (archive), a detail page per service, Blog (paginated archive + posts), Book Free
  Consult, Thank You and 404.
- **Blog:** Markdown posts with featured images, a paginated masonry archive (1 to 4 columns depending on screen size),
  reading time, previous/next links, `BlogPosting` structured data and an RSS feed at `/rss.xml`.
- **Services that manage themselves:** each service is one Markdown file. The Services page, the header dropdown, the
  footer and the detail pages all update automatically. No pagination, so 3 services show 3 cards and 7 show 7.
- **Masonry layout** on the Services page that keeps left-to-right reading order, and falls back to a tidy grid without
  JavaScript.
- **Netlify Forms** consult form with spam honeypot and a thank-you page.
- **Calendly embed**: paste your embed code into one config file.
- **SEO ready:** per-page titles and descriptions, canonical URLs, Open Graph and Twitter cards, JSON-LD structured data
  (practice, services, breadcrumbs), automatic sitemap and `robots.txt`.
- **Fast:** static HTML, optimized responsive images (WebP), self-hosted fonts, almost no JavaScript.
- **Accessible:** semantic HTML, skip link, keyboard-friendly navigation, visible focus styles, good color contrast.
- **Meaningful motion:** a slow "breathing" shape in the hero, soft scroll reveals and smooth page transitions. All of it
  turns off for visitors who prefer reduced motion.
- **App-like navigation** with Astro's `<ClientRouter />`: the header and footer stay in place while only the page
  content changes.
- **SCSS:** one partial per page plus header, footer and shared base styles. Colors are CSS variables, so re-theming
  takes a minute.

## Quick start

Requires Node.js `>=22.23.4` (see `.nvmrc`).

Create a new project from this theme:

```sh
npm create astro@latest -- --template shihabiiuc/therapist
```

Or clone the repository and install the dependencies yourself:

```sh
git clone https://github.com/shihabiiuc/therapist.git my-practice
cd my-practice
npm install
npm run dev
```

Open http://localhost:4321.

| Command           | Action                                 |
| :---------------- | :------------------------------------- |
| `npm run dev`     | Start the local dev server             |
| `npm run build`   | Build the production site to `./dist/` |
| `npm run preview` | Preview the production build locally   |
| `npm run check`   | Type-check all `.astro` and `.ts` files |

## Make it yours

### 1. Site settings: `src/site.config.ts`

Almost everything lives in this one file:

- `url`: your live site URL (important for SEO and the sitemap)
- practice name, tagline, description, therapist name and credentials
- contact details, address, hours and social links (empty values are hidden)
- navigation and the header call-to-action button
- consult form name, thank-you page and service checkboxes
- Calendly embed code
- the crisis note shown in the footer

### 2. Services: `src/content/services/`

Each `.md` file is one service. The file name becomes the URL:
`trauma-and-grief.md` → `/services/trauma-and-grief/`.

```md
---
title: Trauma & Grief
excerpt: One or two sentences for the card and meta description.
image: ../../assets/images/services/trauma-and-grief.jpg
imageAlt: Describe the image for screen readers.
order: 5 # optional: lower numbers come first
seoTitle: Trauma & Grief Therapy # optional
seoDescription: Custom meta description # optional
format: 50-minute sessions · In person & online # optional
helpsWith: # optional sidebar list
  - Flashbacks and nightmares
  - Grief that feels stuck
draft: false # optional: true hides the service
---

Your service description in Markdown.
```

To add a service, create a new file. To remove one, delete the file (or set `draft: true`).

### 3. Blog: `src/content/blog/`

Each `.md` file is one post, published at `/blog/<file-name>/`. Posts are listed newest first, 9 per page
(change `blog.postsPerPage` in `src/site.config.ts`). The archive card excerpt is the first 40 words of the post
(`blog.excerptWords`).

```md
---
title: Coping With Anxiety
description: Meta description for search engines and social sharing.
pubDate: 2026-09-16
updatedDate: 2026-10-01 # optional
image: ../../assets/images/blog/umbrella-in-rain.jpg
imageAlt: Describe the featured image.
author: Dr. Maya Ellison # optional, defaults to the therapist name
tags: [Anxiety, Self-Care] # optional
draft: false # optional
---

Your article in Markdown. Add images anywhere:

![Alt text](../../assets/images/blog/night-street.jpg)
```

### 4. Pages

Page copy lives in `src/pages/` (`index.astro`, `about.astro`, `book-free-consult.astro`). Replace the demo text and
credentials with your own.

### 5. Images

Theme images are in `src/assets/images/`. Replace them with your own, keeping the same file names, or update the
imports. Astro optimizes them automatically at build time. Replace `public/og-image.jpg` (1200 × 630) with your own
social sharing image, and `public/favicon.svg` / `favicon.ico` with your logo.

### 6. Colors and fonts

- Colors: `src/styles/_variables.scss` (CSS custom properties at the top).
- Fonts: `astro.config.mjs` (`fonts`). The theme uses Fraunces and DM Sans, self-hosted via the Astro Fonts API.

### Styles

```
src/styles/
├── main.scss        # imports everything below
├── _variables.scss  # colors, breakpoints, mixins
├── _base.scss       # reset, typography, buttons, shared components, animations
├── _header.scss
├── _footer.scss
├── _home.scss
├── _about.scss
├── _services.scss   # services archive
├── _service.scss    # single service page
├── _book.scss       # Book Free Consult page
├── _blog.scss       # blog archive + pagination
└── _post.scss       # single blog post
```

## Consult form (Netlify Forms)

The form on `/book-free-consult/` works out of the box when the site is deployed to [Netlify](https://www.netlify.com/):
Netlify detects it at deploy time and lists submissions under **Forms** in your dashboard. Turn on email notifications
there to get each request in your inbox.

Hosting somewhere else? Change the form's `action` to a service such as Formspree, or remove the `netlify`
attributes and connect your own handler.

> **Privacy note:** Netlify Forms is not a HIPAA-compliant service. The form asks visitors not to include detailed
> health information. If you need HIPAA compliance, use a compliant intake tool instead.

## Calendly

In `src/site.config.ts`, paste your Calendly **Inline Embed** code (Calendly → Share → Add to website → Inline Embed)
into `calendlyEmbed`. To hide the scheduling section, set it to an empty string.

## Deploy

The theme builds to static files and runs on any static host. For Netlify:

1. Push the project to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and pick the repository.
3. Netlify detects Astro automatically (build command `npm run build`, publish directory `dist`).
4. **Turn on form detection:** in Netlify go to **Site configuration → Forms** and click **Enable form detection**,
   then redeploy (**Deploys → Trigger deploy → Deploy site**). Without this step the consult form returns a 404.
5. Set `url` in `src/site.config.ts` to your final domain.

## Screenshots

| Services | Blog | Book Free Consult |
| :---: | :---: | :---: |
| ![Services page](screenshots/services.png) | ![Blog archive](screenshots/blog.png) | ![Book Free Consult page](screenshots/book.png) |

## Image credits

Demo photos are from [Pexels](https://www.pexels.com/), [Unsplash](https://unsplash.com/) and
[Pixabay](https://pixabay.com/), used under their free licenses. Some images are AI-generated. Replace them with your own
photos before launch.

## License

[MIT](LICENSE)
