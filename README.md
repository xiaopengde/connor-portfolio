# Connor Pax Portfolio

彭安玺（Connor Pax）的公开个人作品集，定位为：

> ToB AI 产品经理｜模型评测 · Agent Harness · 企业级 AI 落地

网站使用原生 HTML、CSS 和 JavaScript 构建，不依赖包管理器或构建步骤，可直接通过 GitHub Pages 发布。

## 本地预览

在仓库根目录运行：

```bash
python3 -m http.server 8000
```

然后访问：

```text
http://localhost:8000
```

不要直接使用 `file://` 打开页面，以免浏览器对剪贴板等能力施加额外限制。

## 内容结构

- `index.html`：语义化页面内容与 SEO 信息
- `styles.css`：视觉系统、响应式布局与减少动效设置
- `script.js`：移动导航、复制微信号与导航状态
- `assets/experiments/`：早期产品探索的截图和 GIF
- `assets/archive/`：不再用于核心叙事的旧文章封面
- `assets/contact/`：联系信息相关素材
- `assets/social/`：社交分享图与 favicon

## GitHub Pages

生产站点：

<https://xiaopengde.github.io/connor-portfolio/>

发布方式为 GitHub Pages 从 `main` 分支仓库根目录直接提供静态文件。资源使用相对路径，兼容项目子路径 `/connor-portfolio/`。

合并到 `main` 后，GitHub Pages 会根据仓库当前 Pages 设置发布。修改部署设置前，请先在仓库的 **Settings → Pages** 中确认 Source 仍为 `main` / root。

## 内容维护原则

- 只公开已经确认可以披露的经历、数据和项目状态。
- 对飞书相关工作明确区分“已完成”“MVP”“内部使用”和“探索中”。
- 不提交原始简历、网申材料、手机号、内部截图、客户信息或内部代码。
- 新增文章前核对标题与真实 URL；未发布内容标记为 `Writing in progress`。
- 更新 GitHub 仓库数据时，同步更新页面中的核对日期。
