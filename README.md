# Zymir

A static Astro blog. Run `pnpm install`, then `pnpm exec astro dev --background`. Build with `pnpm build`.

Add Markdown files under `src/content/posts/` with frontmatter like this.

```yaml
---
title: A short note
date: 2026-12-13
draft: true
---
```

Remove the draft flag to publish. The homepage shows a bio and a monthly archive. Each post also gets a permanent URL under `/thoughts/`. Dates use UTC. Set SITE_URL and BASE_PATH for deployment.
