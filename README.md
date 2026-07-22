# 晴雨天气

一个面向中文用户的免费天气预报查询 Web 工具。输入城市或地区，即可查看实时天气、未来 24 小时降雨、7 天天气趋势、空气质量、生活指数和气象预警。

在线使用：[https://magegojo.github.io/weather-now/](https://magegojo.github.io/weather-now/)

## 功能

- 城市、区县名称查询
- 浏览器定位查询
- 实时温度、体感温度、湿度、风力、能见度和 AQI
- 未来 24 小时温度与降雨概率
- 未来 7 天高低温、天气现象和日出时间
- 气象预警与生活指数
- 可分享的城市查询链接
- 响应式布局与深浅色模式
- 搜索引擎元数据、结构化数据、站点地图和 robots.txt

天气数据由 [APIZero 彩云天气 API](https://apizero.cn/aidocs/weather) 提供。公开页面使用匿名额度，不包含或暴露任何 API Key。

## 本地开发

需要 Node.js 22 或更新版本。

```bash
npm install
npm run dev
```

常用命令：

```bash
npm test
npm run build
npm run preview
```

## 技术栈

- React 19
- TypeScript
- Vite
- Phosphor Icons
- GitHub Actions 与 GitHub Pages

项目为纯静态前端。开发服务器通过 Vite 代理天气请求，生产构建由浏览器直接访问 APIZero 的跨域接口。

## 部署

推送到 `main` 分支后，`.github/workflows/deploy.yml` 会执行测试、构建并发布到 GitHub Pages。首次发布时需要在仓库 Settings > Pages 中将 Source 设为 GitHub Actions。

## 隐私

定位仅在用户主动点击“定位”后由浏览器请求，并只用于当次天气查询。项目不包含分析脚本，不保存城市搜索、定位信息或个人数据。

## License

[MIT](LICENSE)
