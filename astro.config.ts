import { unified } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { defineConfig } from "astro/config";
export default defineConfig({
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      remarkRehype: {
        footnoteLabel: "脚注",
        footnoteBackLabel: "返回脚注引用",
      },
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: { theme: "github-light-default", wrap: false },
  },
  devToolbar: { enabled: false },
  site: process.env.SITE_URL || "https://zymir-li.github.io",
  base: process.env.BASE_PATH || "/",
});
