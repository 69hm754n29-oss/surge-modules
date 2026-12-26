# surge-modules

跟随上游自动重建的 Surge 模块。GitHub Actions 每 6 小时运行一次 `build_all.sh`，有变化才提交。

| 模块 | 安装链接 | 上游 |
|---|---|---|
| 哔哩哔哩 · 综合增强 | `bilibili/bilibili.sgmodule` | kokoryh/Sparkle + ClydeTime/BiliBili |
| 哔哩哔哩 · 下载分享 | `bilibili-tools/bili-tools.sgmodule` | 本地，无上游 |
| YouTube 合并版（省内存） | `youtube-merged.sgmodule` | gholts/surge + Maasea/sgmodule |
| 滴滴出行（no-resolve） | `didi-noresolve.sgmodule` | ifflagged/Romeo |
| 百度贴吧去广告（no-resolve） | `tieba-noresolve.sgmodule` | app2smile/rules |
| 航旅纵横去广告 | `umetrip.sgmodule` | xingjiu29/Umetrip（Loon→Surge 自动转换） |
| 弹幕本地优先（Surge 移植，跟随上游） | `danmu.sgmodule` | buyikun/myown 的 Loon 插件 danmu.lpx（Loon→Surge 自动转换） |
| 大麦去广告（跟随上游） | `damai.sgmodule` | xingjiu29/Damai（Loon→Surge 自动转换） |
| 重启记录器 | `restart-logger.sgmodule` | 本地，无上游 |
| 小红书合并版（自动跟随上游） | `xiaohongshu-merged.sgmodule` | fmz200/wool_scripts + Polly-ai/Wynston（墨鱼镜像）+ 本地实况处理 |
| AgentRouter Codex 指纹补全 | `agentrouter/AgentRouter-Codex-FP.sgmodule` | 本地，无上游 |
| AnyRouter 兼容 | `anyrouter/anyrouter.sgmodule` | 本地，无上游 |

本地重建：`sh build_all.sh`（需要 python3 和 node）。
| 黄豆短剧 VIP 解锁（可加自定义域名） | `huangdou.sgmodule` | huangdouduanju.pages.dev 官方模块 |
