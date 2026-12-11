---
layout: home
hero:
  name: humanFilter
  text: 浏览器原生的算力人机验证
  tagline: 极致轻量、无需后端 API 的 PoW bot-defense 库
  image:
    src: /logo.svg
    alt: humanFilter
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/quick-start
    - theme: alt
      text: 查看源码
      link: https://github.com/BOOMDEE/humanFilter
features:
  - title: 无需后端
    details: 在浏览器 Worker 中执行验证，不依赖后端 API。
  - title: ES Modules
    details: 下载一个 humanFilter.js 文件即可接入现有页面。
  - title: 透明执行
    details: 通过后台算力任务评估执行耗时，验证结果以 Promise 返回。
---

## 它解决什么问题？

humanFilter 是一个浏览器原生的轻量人机验证库。它在 Web Worker 中分配浮点数组并执行计算任务，再根据任务执行时间是否超过阈值返回结果，用于辅助识别执行过快的自动化脚本。

::: warning 重要边界
这是客户端算力检查，不是不可绕过的安全边界。验证逻辑、阈值和脚本都交付给浏览器；请将它作为一层辅助防护，并在服务端保留真正的鉴权、限流和风控措施。
:::

## 三步接入

1. 下载仓库中的 `humanFilter.js`。
2. 使用 `new HumanFilter(thresholdMs)` 创建实例。
3. `await hfr.verify()`，按布尔结果处理通过或失败分支。

[阅读快速开始 →](/guide/quick-start)
