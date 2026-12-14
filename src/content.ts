/**
 * 站点所有文案都集中在这个文件里。
 * 想改内容只改这里，不用碰组件和样式。
 */

export type SocialLink = {
  label: string
  href: string
}

export type Project = {
  title: string
  description: string
  tags: string[]
  href?: string
  year: string
}

export type SkillGroup = {
  group: string
  items: string[]
}

export const site = {
  /** 站点标题里显示的名字，也是 Logo 文字 */
  name: 'GJCSJ',

  /** 一句话身份，写在名字下面 */
  role: '独立开发者 · 把想法做成能用的东西',

  /** 首屏大标题下面那句介绍 */
  tagline:
    '我喜欢从零到一把东西做出来：先想清楚它解决什么问题，再决定用什么技术。写代码、做设计、调细节，都算在里面。',

  /** 关于我，每段一个字符串 */
  about: [
    '你好，我是 GJCSJ。目前主要做 Web 应用和工具类产品，从需求梳理、界面设计到部署上线全程自己来。',
    '比起堆功能，我更在意「用起来顺不顺手」——一个按钮的位置、一次加载的等待，都值得反复推敲。',
    '这个站点会放我做过的东西和正在折腾的实验。如果你对其中某个感兴趣，欢迎直接找我聊。',
  ],

  /** 首屏下方的数字条 */
  stats: [
    { value: '5+', label: '年经验' },
    { value: '20+', label: '完成项目' },
    { value: '∞', label: '杯咖啡' },
  ],

  /** 作品集，建议放 2~4 个 */
  projects: [
    {
      title: '项目一',
      description:
        '一句话说清这个项目做什么、解决了谁的什么问题，以及你在里面负责了哪部分。占位文案，记得换掉。',
      tags: ['React', 'TypeScript', 'Vite'],
      year: '2026',
      href: '#',
    },
    {
      title: '项目二',
      description:
        '如果是团队项目，写清楚你的角色；如果是个人项目，写清楚最难的那个技术点是怎么绕过去的。',
      tags: ['Node.js', 'SQLite', 'MCP'],
      year: '2025',
      href: '#',
    },
    {
      title: '项目三',
      description:
        '也可以放一些偏体验的东西：一个小工具、一段动画、一个自己每天都用的脚本。',
      tags: ['CSS', 'Canvas'],
      year: '2025',
      href: '#',
    },
  ] as Project[],

  /** 技能分组 */
  skills: [
    { group: '前端', items: ['TypeScript', 'React', 'Vue', 'Vite', 'CSS'] },
    { group: '后端', items: ['Node.js', 'SQLite', 'REST', 'Python'] },
    { group: '工具', items: ['Git', 'Docker', 'Figma', 'Linux'] },
  ] as SkillGroup[],

  /** 联系方式 */
  email: 'hello@gjcsj.work',

  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'X', href: 'https://x.com/' },
    { label: '博客', href: '#' },
  ] as SocialLink[],

  /** 版权年份 */
  year: new Date().getFullYear(),
}

/** 顶部导航项，id 对应各 section 的 id */
export const navItems = [
  { id: 'about', label: '关于' },
  { id: 'projects', label: '作品' },
  { id: 'skills', label: '技能' },
  { id: 'contact', label: '联系' },
]
