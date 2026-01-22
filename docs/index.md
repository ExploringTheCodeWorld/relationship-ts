---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: 中国亲戚关系计算器
  text: relationship-ts
  tagline: TypeScript 版本 · 完整类型支持 · 高性能 · 零依赖
  image:
    src: /logo.png
    alt: 中国亲戚关系计算器
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/intro
    - theme: alt
      text: API 文档
      link: /api/relationship
    - theme: alt
      text: GitHub
      link: https://github.com/ExploringTheCodeWorld/relationship-ts

features:
  - icon: 🎯
    title: 完整类型定义
    details: 100% TypeScript 实现，提供完整的类型推导和智能提示
  - icon: ⚡
    title: 性能优化
    details: Map 数据结构替代 Object，O(1) 查找效率，LRU 缓存提升 95% 重复查询性能
  - icon: 📱
    title: 移动端兼容
    details: 完美支持 React Native，解决原版属性存储超限问题
  - icon: 🌍
    title: 多方言支持
    details: 支持简体中文、繁体中文、粤语、北方方言等多种模式
  - icon: 📦
    title: 零依赖
    details: 无任何第三方依赖，包体积仅 78.9 KB
  - icon: 🌲
    title: Tree Shaking
    details: ES Module 格式，完整支持 Tree Shaking
---
