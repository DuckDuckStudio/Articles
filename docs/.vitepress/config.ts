import { defineConfig } from "vitepress";
import {
  groupIconMdPlugin,
  groupIconVitePlugin,
} from "vitepress-plugin-group-icons";
import {
  markdown as zhCnMarkdown,
  themeConfigTranslations as zhCnThemeConfigTranslations,
} from "../zh-CN/config.ts";

export default defineConfig({
  title: "鸭鸭「カモ」的文章",

  rewrites: {
    "zh-CN/:rest*": ":rest*",
  },

  lastUpdated: true,
  cleanUrls: false,
  base: "/Articles/",

  sitemap: {
    hostname: "http://duckduckstudio.github.io/Articles/",
  },

  head: [
    [
      "link",
      {
        rel: "icon",
        type: "image/png",
        href: "https://duckduckstudio.github.io/yazicbs.github.io/icos/articlesxico.png",
      },
    ],
    [
      "meta",
      { name: "msvalidate.01", content: "612C029331B82A36203E6463CCE158FF" },
    ],
  ],

  themeConfig: {
    ...zhCnThemeConfigTranslations,

    outline: {
      level: "deep",
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/DuckDuckStudio/Articles" },
      { icon: "bilibili", link: "https://space.bilibili.com/2054654702" },
    ],

    search: {
      provider: "local",
      ...zhCnThemeConfigTranslations.search,
    },
  },

  locales: {
    root: { label: "简体中文", markdown: zhCnMarkdown },
  },

  markdown: {
    config(md) {
      md.use(groupIconMdPlugin);
    },
    languageAlias: {
      conf: "ini",
      gitignore: "git-commit",
    },
    theme: {
      light: "catppuccin-latte",
      dark: "catppuccin-mocha",
    },
  },

  vite: {
    plugins: [groupIconVitePlugin()],
  },
});
