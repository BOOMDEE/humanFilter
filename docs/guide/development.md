# 开发与发布

## 仓库结构

```text
humanFilter.js                 # 库源码
index.html                     # 独立演示页面
README.md                      # 英文说明
Chinese-README.md              # 中文说明
docs/                          # 本 VitePress 文档站
```

## 本地开发文档站

在仓库根目录执行：

```bash
cd docs
npm ci
npm run docs:dev
```

构建静态文件：

```bash
npm run docs:build
```

产物位于 `docs/.vitepress/dist`，可用以下命令预览：

```bash
npm run docs:preview
```

## 修改源码后的检查

库本身是一个可直接导入的 JavaScript 文件，仓库当前没有 npm 构建或测试脚本。修改 `humanFilter.js` 后，应至少在目标浏览器中验证：模块能否导入、Worker 能否创建、验证成功/失败分支和超时行为是否符合预期。

## 文档部署

文档站使用根目录的 `wrangler.docs.jsonc`，只指向 `docs/.vitepress/dist`，并通过独立的 Cloudflare Workers workflow 发布。它不修改或复用项目应用的 Worker 配置。

自动部署需要在仓库 Actions secrets 中配置标准名称 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`。缺少任一 secret 时，workflow 仍会构建文档，但会明确跳过部署。
