# Decisions

## Static frontend deployment

选择纯静态 React 应用和 GitHub Pages。天气接口支持跨域匿名调用，当前阶段不需要维护后端，发布与回滚成本更低。

## No embedded API Key

公开站点只使用匿名额度。任何 API Key 放入客户端都会被访问者读取，因此仓库和构建产物均不包含密钥。高额度用户通过 APIZero 的 Key 页面完成转化。

## Query URLs

城市查询写入 `?city=` 参数，使结果可复制、分享和直接打开。经纬度定位不写入 URL，避免无意分享精确位置。

## Design direction

采用气象编辑部风格、冷色中性背景和单一青绿色强调色。界面以真实天气数据为主视觉，不使用装饰性库存图或模拟产品截图。

## SEO boundary

单页应用包含完整的基础元数据、结构化数据和站点地图。城市级长尾搜索需要后续引入静态生成或服务端渲染，不能仅依靠客户端动态标题。
