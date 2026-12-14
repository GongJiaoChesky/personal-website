# 个人主页

用 Vite + React + TypeScript 搭的个人网站骨架，深色系、响应式、无额外 UI 库。

线上域名：**gjcsj.work**

## 命令

```bash
npm install        # 装依赖（首次）
npm run dev        # 本地开发，http://localhost:5173
npm run build      # 产出 dist/，部署用
npm run preview    # 本地预览构建结果
npm run typecheck  # TypeScript 类型检查
```

改代码保存后浏览器会自动热更新，不用手动刷新。

## 改内容只改一个文件

**所有文案都在 [src/content.ts](src/content.ts)**，包括名字、简介、经历、作品、技能、邮箱和社交链接。
组件里没有任何硬编码文字，改这一个文件整站就更新了。

需要替换的占位内容：

| 字段 | 现在是什么 | 换成什么 |
|---|---|---|
| `name` | `GJCSJ` | 你的名字或品牌名 |
| `role` | 独立开发者 · … | 你的身份 |
| `tagline` | 一段介绍 | 你想要的第一印象 |
| `about` | 三段占位 | 你的真实经历 |
| `stats` | 5+ 年 / 20+ 项目 | 真实数字，或者删掉这块 |
| `projects` | 项目一/二/三 | 你的作品，建议 2~4 个 |
| `skills` | 示例分组 | 你实际会的 |
| `email` | `hello@gjcsj.work` | 你会收信的邮箱 |
| `socials` | GitHub / X / 博客 | 你的主页链接 |

## 目录结构

```
index.html              入口 HTML，标题和 SEO 在这里
vite.config.ts           构建配置
src/
  main.tsx               React 挂载
  App.tsx                页面组装
  content.ts            ← 所有文案
  styles.css            全部样式（设计变量在 :root）
  hooks/useRevealAll.ts 滚动入场动画
  components/           Nav / Hero / About / Projects / Skills / Contact / Footer
public/favicon.svg       站点图标
dsh-plugins/             接阿里云域名 MCP 用的插件源码，和网站无关
```

## 设计变量

想换配色改 [src/styles.css](src/styles.css) 顶部的 `:root`：

```css
--bg: #08080c;        /* 页面底色 */
--accent: #6ee7ff;    /* 主强调色（青） */
--accent-2: #a78bfa;  /* 次强调色（紫） */
```

`--gradient` 就是这两个色拼的渐变，改上面两个它会跟着变。

## 部署

产物是纯静态文件（`dist/`），可以放任何静态托管：

- **Vercel / Cloudflare Pages / Netlify**：连仓库或直接拖 `dist/`，自动 HTTPS
- **阿里云 OSS**：需要先完成 ICP 备案，再绑自定义域名
- **自己的服务器**：`dist/` 丢给 nginx，配个 A 记录

注意 `.vercelignore` 已经排除了 `dsh-plugins/`，避免插件源码被一起上传。
