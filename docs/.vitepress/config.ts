import { defineConfig } from "vitepress";

export default defineConfig({
  title: "亲戚计算器",
  description: "中国亲戚关系计算器 TypeScript 版本",
  lang: "zh-CN",

  // 构建输出目录
  outDir: "../docs-dist",
  head: [
    ["link", { rel: "icon", href: "/favicon.ico" }],
    [
      "meta",
      {
        name: "keywords",
        content: "relationship,typescript,亲戚,关系,计算器,kinship,chinese",
      },
    ],
    [
      "meta",
      {
        name: "description",
        content:
          "中国亲戚关系计算器 TypeScript 版本，完整类型支持、高性能、零依赖",
      },
    ],
    ['script', {}, `var _hmt = _hmt || [];(function() {var hm = document.createElement("script");hm.src = "https://hm.baidu.com/hm.js?83dbcafb23a13d79be26a5902c3d7d10";var s = document.getElementsByTagName("script")[0];s.parentNode.insertBefore(hm, s);})();`],
  ],

  themeConfig: {
    // 导航栏
    nav: [
      { text: "首页", link: "/" },
      { text: "在线演示", link: "https://example.qinyimo.cn" },
      { text: "指南", link: "/guide/getting-started" },
      { text: "API", link: "/api/relationship" },
      {
        text: "更多",
        items: [
          { text: "性能对比", link: "/guide/performance" },
          { text: "贡献指南", link: "/guide/contributing" },
          {
            text: "GitHub",
            link: "https://github.com/ExploringTheCodeWorld/relationship-ts",
          },
        ],
      },
    ],

    // 侧边栏
    sidebar: {
      "/guide/": [
        {
          text: "关于项目",
          items: [{ text: "项目简介", link: "/guide/intro" }],
        },
        {
          text: "开始使用",
          items: [
            { text: "快速开始", link: "/guide/getting-started" },
            { text: "安装指南", link: "/guide/installation" },
          ],
        },
        {
          text: "使用指南",
          items: [
            { text: "基础用法", link: "/guide/basic-usage" },
            { text: "高级用法", link: "/guide/advanced-usage" },
            { text: "方言支持", link: "/guide/dialects" },
            { text: "React Native", link: "/guide/react-native" },
          ],
        },
        {
          text: "深入理解",
          items: [
            { text: "关系链语法", link: "/guide/chain-syntax" },
            { text: "性能对比", link: "/guide/performance" },
            { text: "测试", link: "/guide/testing" },
          ],
        },
      ],
      "/api/": [
        {
          text: "API 文档",
          items: [
            { text: "relationship()", link: "/api/relationship" },
            { text: "setMode()", link: "/api/set-mode" },
            { text: "类型定义", link: "/api/types" },
          ],
        },
      ],
    },

    // 社交链接
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/ExploringTheCodeWorld/relationship-ts",
      },
    ],

    // 页脚
    footer: {
      message: "基于 MIT 许可发布",
      copyright: "Copyright © 2024-Present relationship-ts",
    },

    // 编辑链接
    editLink: {
      pattern:
        "https://github.com/ExploringTheCodeWorld/relationship-ts/edit/main/docs/:path",
      text: "在 GitHub 上编辑此页",
    },

    // 最后更新时间
    lastUpdated: {
      text: "最后更新",
      formatOptions: {
        dateStyle: "short",
        timeStyle: "short",
      },
    },

    // 搜索
    search: {
      provider: "local",
    },
  },
});
