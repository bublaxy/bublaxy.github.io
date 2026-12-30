# BUBLAXY 分享与渠道验收

在站点根目录完成游戏与双语页构建后执行 `node social.mjs`。脚本根据各页现有标题、摘要和 canonical 生成 Open Graph、X 大图卡片和结构化数据。执行两遍应无差异。更换视觉时先用安装 Playwright 与 Chrome 的 Python 环境运行 `python3 render-cards.py`，审核 docs/social 下的中英文 JPEG，再运行元数据脚本。预览图取自本地资源和无存档的大厅模式，生成过程不访问线上服务。

示例入口为 `https://bublaxy.github.io/en/claw/?utm_source=reddit&utm_medium=social&utm_campaign=launch`。只在外部投放入口使用带参数的 URL，站内导航和复制分享保留干净网址。渠道代码转为小写，来源必填，媒介和活动可选。支持的固定代码和活动命名模板见 docs/metrics.js 中的 channels 和 approved。新增渠道先更新白名单和用例，禁止写入用户输入、邮箱或个人标识。未识别的代码、重复字段和无关参数不传入 GA。此处保留的是标签页内的站内跳转来源，GA 最终会话归因以后台报告为准。

运行 `python3 test-campaign.py` 验证延迟同意、站内导航、刷新、撤回与非白名单字段。测试将官网映射至 docs，拦截所有外部请求，检查 GA4 配置队列而非生产数据。发布后用无脚本请求核对站点地图中每页的 canonical、语言和社交标签，并核对图片 URL 与 MIME。平台缓存、搜索收录和 GA4 报表需分别核验。

好友转发活动可使用 `?utm_source=friend&utm_medium=referral&utm_campaign=launch`。执行 `python3 test-social.py` 校验四个游戏页面的分享标签和 JPEG 规格，发布后加 `--live` 比对公网内容和 MIME。测试依赖 Pillow 和 curl。执行 `python3 test-ga-wire.py` 用真实 Google 标签在隔离浏览器中核对收集请求，所有统计命中均在发送前拦截。设置 VERIFY_LIVE 为部署版本时还会对比公网 metrics.js。浏览器测试使用 Playwright 和 Chrome。
