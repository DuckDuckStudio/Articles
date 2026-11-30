import {
  defineAdditionalConfig,
  type DefaultTheme,
  type MarkdownLocaleOptions,
} from "vitepress";
import { githubLink } from "../.vitepress/constants.ts";

export const markdown: MarkdownLocaleOptions = {
  container: {
    tipLabel: "提示",
    infoLabel: "信息",
    warningLabel: "警告",
    dangerLabel: "危险",
    detailsLabel: "详细信息",
    noteLabel: "注意",
    importantLabel: "重要",
    cautionLabel: "小心",
  },
  codeCopyButton: {
    tooltipText: "复制代码",
    copiedText: "已复制",
  },
};

// https://vitepress.dev/reference/default-theme-search#local-search-i18n
function searchOptions(): Partial<DefaultTheme.LocalSearchOptions> {
  return {
    translations: {
      button: {
        buttonText: "搜索",
        buttonAriaLabel: "搜索",
      },
      modal: {
        displayDetails: "显示详细列表",
        resetButtonTitle: "重置搜索",
        backButtonTitle: "关闭搜索",
        noResultsText: "没有结果",
        footer: {
          selectText: "选择",
          selectKeyAriaLabel: "输入",
          navigateText: "导航",
          navigateUpKeyAriaLabel: "上箭头",
          navigateDownKeyAriaLabel: "下箭头",
          closeText: "关闭",
          closeKeyAriaLabel: "esc",
        },
      },
    },
  };
}

export const themeConfigTranslations = {
  search: { options: searchOptions() },

  editLink: {
    pattern: `${githubLink}edit/main/docs/:path`,
    text: "在 GitHub 上编辑此页面",
  },

  footer: {
    message:
      '使用 <a href="https://vitepress.dev/zh/">VitePress</a> + <a href="https://github.com/catppuccin/vitepress">Catppuccin</a> (Latte + Mocha) 主题构建 ❤️',
    copyright: "版权所有 © 2024-至今 鸭鸭「カモ」",
  },

  docFooter: {
    prev: "上一页",
    next: "下一页",
  },

  outline: {
    label: "页面导航",
  },

  lastUpdated: {
    text: "最后更新于",
  },

  notFound: {
    title: "页面未找到",
    quote: "这里没有你想要的东西。",
    linkLabel: "前往首页",
    linkText: "带我回首页",
  },

  langMenuLabel: "多语言",
  returnToTopLabel: "回到顶部",
  sidebarMenuLabel: "菜单",
  darkModeSwitchLabel: "主题",
  lightModeSwitchTitle: "切换到浅色模式",
  darkModeSwitchTitle: "切换到深色模式",
  skipToContentLabel: "跳转到内容",
};

export default defineAdditionalConfig({
  lang: "zh-Hans",
  themeConfig: {
    ...themeConfigTranslations,

    sidebar: {
      "/信息速查/Web/VitePress/": {
        base: "/信息速查/Web/VitePress/",
        items: [
          {
            // text: "xxx",
            // collapsed: false,
            items: [
              { text: "添加纯 HTML 页面", link: "html_file" },
              { text: "代码块显示文件图标", link: "code_file_icon" },
              {
                text: "自定义语言高亮",
                link: "https://vitepress.dev/zh/guide/markdown#syntax-highlighting-in-code-blocks",
              },
            ],
          },
        ],
      },
    },

    nav: [
      {
        text: "首页",
        link: "/",
      },
      {
        text: "个人网站",
        link: "https://duckduckstudio.github.io/yazicbs.github.io/zh_cn/index.html",
      },
    ],
  },
});
