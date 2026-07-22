# Project

## Purpose

晴雨天气是一个以天气查询为入口的公开 Web 工具，帮助普通用户快速获得可执行的天气信息，同时让开发者发现并试用 APIZero 天气 API。

## Architecture

- `src/App.tsx`: 页面结构、查询状态和用户交互
- `src/weather.ts`: API 请求、天气枚举和格式化工具
- `src/types.ts`: API 响应类型
- `src/styles.css`: 设计令牌、响应式布局和主题
- `public/`: robots.txt 与 sitemap.xml
- `.github/workflows/deploy.yml`: GitHub Pages 持续部署

生产环境为纯静态站点。浏览器调用 `https://v1.apizero.cn/api/weather`，不需要项目后端。开发环境通过 Vite 代理同一接口，避免本地浏览器环境差异影响调试。

## Dependencies

- Node.js 22+
- React 19
- TypeScript 5
- Vite 7
- APIZero 彩云天气 API

## Operating assumptions

- 匿名 API 额度适合公开工具的初期验证。
- 生产接口继续允许 GitHub Pages 来源的跨域 GET 请求。
- 仓库名称和 GitHub Pages 路径为 `weather-now`。
