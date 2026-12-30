# Google H5 测试广告验收

在此目录执行 `python3 -m http.server 5196 --bind 127.0.0.1 --directory docs`。
打开 http://127.0.0.1:5196/?ads=test ，进入人生重启局，开始新人生，在选天赋前点 Google 测试广告，倒计时结束后关闭示例广告。

- 正式站 https://bublaxy.github.io/?ads=test 只开放官方测试广告。仅本地单个游戏加 `?ads=test&mock=1` 使用离线模拟器。默认、production、重复 ads 参数、嵌入预览均不加载 Google 广告。
- 官方测试使用示例 publisher 和 data-adbreak-test=on、data-adtest=on。该构建没有正式加载器。审核通过后仍需独立设置正式发布商、同意状态和真实新玩家保护。
- 预览按回访玩家演示，频控保存在当前标签页。游戏存档按端口隔离。
- docs/metrics.js 负责入口，docs/game-ads.js 负责 SDK，docs/preview-ads.js 负责游戏奖励与频控，docs/strategies.mjs 是策略快照。抓娃娃、人生重启、泡泡的源码改动分别位于同级工作树 ../ad-claw、../ad-life、../ad-pop。
- 用安装了 Playwright 的 Python 运行 verify_google.py 验证六款游戏，check_break.py 验证插屏，verify_off.py 验证关闭和拦截，modes_preview.py 验证离线模式。仅在本地测试模式运行。
