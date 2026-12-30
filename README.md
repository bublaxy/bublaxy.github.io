# 云朵泡泡 BUBLAXY
GitHub Pages 使用 main 分支 docs 目录。Luna 由独立仓库构建，运行 sh sync-luna.sh 同步发布文件，提交后发布。

## BUBLAXY Pop
The standalone source snapshot is in pop-source. Run (cd pop-source && npm test && node site.mjs ../docs).
The lobby, guides, analytics allowlist, sitemap, privacy pages and localized cards ship with Home.
After regenerating shared pages, verify that both Pop links and sitemap entries remain.
Run python3 pop-test.py with Playwright and Chrome. Use --cards to regenerate 1200×630 social previews.
Run web-minigame check_release.py docs --game pop --strict and check_browser.py docs --game pop.
Local ad tests only: serve docs on localhost, open /pop/?ads=test before a round. Omit the query for free play.
No production ad switch. For rollback revert the Pop release commit and deploy main/docs. Preserve browser saves.
