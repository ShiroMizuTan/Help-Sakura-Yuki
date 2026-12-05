---
home: true
title: 首页
heroText: Namachokoretomusu
tagline: QQ 群聊机器人
actions:
  - text: 开始使用
    link: /guide/checkin
    type: primary
  - text: 常用指令
    link: /guide/help
    type: secondary
features:
  - title: 网页端
    details: 私聊 .网页码 登录网站，金币、等级、背包和签到记录与群里是同一份
  - title: AI 对话
    details: 和雪希自由聊天，支持图片识别，能长期记住你的偏好
  - title: 签到与账号
    details: 每日签到获取奖励，管理个人信息，跨平台账号绑定
  - title: 跨平台群绑定
    details: OneBot 群号与官方 Bot 的 openid 归并成一个逻辑群，配置与榜单共用一份
  - title: 街机厅
    details: 查询街机厅人数，上报和追踪人流变化
  - title: 舞萌 DX
    details: 搜索歌曲、查看成绩、Best50、定数表和牌子进度
  - title: 中二节奏
    details: 搜索中二歌曲、查看谱面、Best30、Selection 和全部成绩
  - title: Holodori
    details: 查询 hololive 偶像资料、卡牌、歌曲和剧情
  - title: 社交互动
    details: 情侣关系、群语录收录与点赞、随机图片
  - title: 金币与游戏
    details: 商店购买与背包、转账赠送与金币榜、猜大小押注、刮刮乐抽奖
---

## 快速开始

- 大多数指令以 `.` 开头，参数之间用空格分隔，含空格的参数可用中文引号包裹。
- 指令别名以 `appsettings.json` 当前配置为准；本地部署可通过 `appsettings.local.json` 覆盖。
- `帮助` / `雪希` 支持无前缀触发；@ 机器人且不附带文本时也会触发呼叫回复。
- 需要 @ 用户的指令必须使用 QQ 群中的实际艾特消息。
- 群数据类功能（地点别名、人数上报、语录、每日老婆和 NTR 统计）会按群隔离；语录功能仅限群聊。
- 机器人同时挂在 OneBot 与 QQ 官方 Bot 两个渠道，两边标识不同：账号用 `.绑定` 合并，群用 `/群绑定码` + `.群绑` 合并，见 [跨平台群绑定](/guide/group)。
- AI 对话也可无前缀触发：直接发送 `雪希 内容` 即可。
- 网页端（https://www.shiromizu.top）：私聊 `.网页码` 换取登录码，数据与群里共用，见 [网页端](/guide/web)。

::: tip
各功能页面有更详细的指令说明和示例。
:::
