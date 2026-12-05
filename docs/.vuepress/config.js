import { defineUserConfig } from 'vuepress'
import { defaultTheme } from '@vuepress/theme-default'
import { viteBundler } from '@vuepress/bundler-vite'

export default defineUserConfig({
  bundler: viteBundler(),
  lang: 'zh-CN',
  title: 'Namachokoretomusu 指令文档',
  description: 'Namachokoretomusu QQ 机器人指令表',
  theme: defaultTheme({
    logo: null,
    navbar: [
      { text: '首页', link: '/' },
      {
        text: '指令指南',
        children: [
          { text: '帮助与呼叫', link: '/guide/help' },
          { text: 'AI 对话', link: '/guide/ai' },
          { text: '签到与账号', link: '/guide/checkin' },
          { text: '跨平台群绑定', link: '/guide/group' },
          { text: '资料与头像', link: '/guide/profile' },
          { text: '消息管理', link: '/guide/message' },
          { text: '街机厅', link: '/guide/arcade' },
          { text: '舞萌 DX', link: '/guide/maimai' },
          { text: '中二节奏', link: '/guide/chu2' },
          { text: 'Holodori', link: '/guide/holodori' },
          { text: '情侣与关系', link: '/guide/relationship' },
          { text: '群语录', link: '/guide/quotes' },
          { text: '图片', link: '/guide/image' },
          { text: '随机色图', link: '/guide/setu' },
          { text: '搜图', link: '/guide/sauce' },
          { text: '商店与背包', link: '/guide/shop' },
          { text: '经济流转', link: '/guide/economy' },
          { text: '猜大小', link: '/guide/guessgame' },
          { text: '问候语管理', link: '/guide/greetings' },
          { text: '反馈', link: '/guide/feedback' },
          { text: '更新日志', link: '/guide/changelog' },
        ],
      },
      { text: '网页端', link: '/guide/web' },
    ],
    sidebar: [
      { text: '介绍', link: '/' },
      {
        text: '网页端',
        children: [
          '/guide/web',
        ],
      },
      {
        text: '基础功能',
        children: [
          '/guide/help',
          '/guide/ai',
          '/guide/checkin',
          '/guide/group',
          '/guide/profile',
        ],
      },
      {
        text: '游戏查询',
        children: [
          '/guide/arcade',
          '/guide/maimai',
          '/guide/chu2',
          '/guide/holodori',
        ],
      },
      {
        text: '社交互动',
        children: [
          '/guide/relationship',
          '/guide/quotes',
          '/guide/image',
          '/guide/setu',
          '/guide/sauce',
          '/guide/message',
        ],
      },
      {
        text: '金币与游戏',
        children: [
          '/guide/shop',
          '/guide/economy',
          '/guide/guessgame',
        ],
      },
      {
        text: '其他功能',
        children: [
          '/guide/greetings',
          '/guide/feedback',
          '/guide/changelog',
        ],
      },
    ],
  }),
})
