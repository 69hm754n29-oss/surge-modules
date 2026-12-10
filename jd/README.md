# 京东远程模块：完整跟随上游 + WebView

订阅地址：
https://raw.githubusercontent.com/69hm754n29-oss/surge-modules/main/jd-webview.sgmodule

上游：
https://raw.githubusercontent.com/Hey-sayiwanna/Surge-Modules/main/JDPure.sgmodule

- 独立 GitHub Actions 每6小时检查一次（UTC 00:43/06:43/12:43/18:43），GitHub 调度可能延迟；不依赖 iPhone 或 Minis 保持运行。
- 每次重新下载完整上游模块，保留规则、MITM 域名、匹配表达式、参数和远程 JS 路径，不是一次性复制 v18。
- 仅修改显示名称/描述/版本后缀，以及 Script 中 JDPure 脚本的 `engine=webview`。
- 上游新增规则或把 JS 改成 v19/v20 地址时，都会进入下一次成功构建。
- 模块结构不符合预期、下载失败或测试失败时，不发布新产物，保留最后一份可用模块；Actions 页面会显示失败。
- 同样上游内容生成相同结果，不为每次定时运行制造版本变化。
- Surge 端还须刷新远程模块才能应用更新。云端更新不等于手机已立即应用；遵循 Surge 自身的模块更新机制，必要时点击更新。

安装时只开启这个修复模块，不要同时开启原京东模块，也不要保留重复的本地 JDPure 脚本。
主配置中的两条旧京东接口拒绝规则应继续保持注释，否则会阻止脚本处理对应响应。

这是公开的通用模块，不包含个人 Cookie、账户凭据、MITM 私钥、订阅节点。
