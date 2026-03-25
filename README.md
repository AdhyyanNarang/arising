# Adhyyan's Blog

A minimal, zen-aesthetic personal blog built with [Astro](https://astro.build), featuring interactive React visualizations embedded in MDX posts.

## Design

- **Palette**: Gold (#c9a96e) on black (#0a0a0f) — ink on lacquer
- **Typography**: Palatino / Georgia serif for body, Courier New mono for labels
- **Aesthetic**: Minimal zen — lots of breathing room, slow fades, grain texture overlay
- **Ensō motif**: Hand-drawn circle on the landing page

## Tech Stack

- **Astro** — static site generator, ships zero JS by default
- **MDX** — Markdown with embedded React components
- **React** — interactive visualization islands (only hydrated when visible)
- **Vercel/Netlify** — deploy target (both free tier)

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── layouts/
│   ├── BaseLayout.astro        # Root layout: meta, grain overlay, global CSS
│   ├── PostLayout.astro        # Post wrapper: header, category, prose styling
│   └── styles/
│       └── global.css          # Theme variables, typography, prose styles
│
├── pages/
│   ├── index.astro             # Landing page with ensō + post listing
│   └── posts/
│       ├── nonduality.mdx      # Has <NondualityViz client:visible />
│       ├── accomplish-any-goal.mdx
│       ├── loops.mdx           # Has <LoopsViz client:visible />
│       └── ...                 # Add more .mdx files here
│
├── components/
│   ├── Header.astro            # Site navigation
│   └── viz/                    # Interactive React components
│       ├── NondualityViz.jsx   # 4-phase meditation journey
│       ├── GoalViz.jsx         # 3-phase goal planning with cycle animation
│       └── LoopsViz.jsx        # System dynamics: loops, slack, spirals
│
└── content/
    └── config.ts               # Content collection schema (for future use)
```

## Adding a New Post

1. Create `src/pages/posts/my-new-post.mdx`
2. Add frontmatter:

```mdx
---
layout: ../../layouts/PostLayout.astro
title: "My Post Title"
date: "March 2025"
category: "Philosophy"
---

Your content here. Standard markdown works.

> Blockquotes look like this.

Use `---` for section breaks.
```

3. Add a visualization (optional):

```mdx
import MyViz from '../../components/viz/MyViz.jsx';

Some text before the visualization.

<MyViz client:visible />

Some text after.
```

The `client:visible` directive means the React component only loads JavaScript when the user scrolls it into view.

4. Add the post to the listing in `src/pages/index.astro`

## Adding a New Visualization

1. Create `src/components/viz/MyViz.jsx` as a default-exported React component
2. Use the theme variables in inline styles:
   - Background: `#0a0a0f`
   - Gold: `#c9a96e`
   - Text: `#e8e4dc`
   - Muted: `#999`, `#666`, `#444`
   - Borders: `#1a1a24`
3. Import and use in any `.mdx` file with `client:visible`

## Deployment

### Vercel (recommended)
1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Framework preset: Astro (auto-detected)
4. Deploy — auto-deploys on every push

### Netlify
1. Push to GitHub
2. Import at [app.netlify.com](https://app.netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`

## TODO

- [ ] Migrate remaining posts from Reading Supply (Four Noble Truths through Yin-Yang series)
- [ ] Add content for Holistic Engineering, Free Will, Buddhist Causal Loop posts
- [ ] Set up custom domain
- [ ] Add RSS feed (`@astrojs/rss`)
- [ ] Add Open Graph / social meta tags per post
- [ ] Consider adding a "Research" section linking to papers
- [ ] Self-host Palatino fallback font in /public/fonts/
