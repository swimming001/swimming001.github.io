export type ProjectCategory = '主力项目' | '学习与记录' | '工具与实验'

export interface ProjectLink {
  type: 'github' | 'site' | 'doc' | 'release'
  href: string
}

export interface ProjectItem {
  name: string
  description: string
  techStack: string[]
  category: ProjectCategory
  featured?: boolean
  /** Optional cover filename inside src/assets/projects/ for homepage cards */
  coverImage?: string
  links: ProjectLink[]
}

export const projectCategories: { key: ProjectCategory; slug: string; subtitle: string }[] = [
  { key: '主力项目', slug: 'featured', subtitle: '持续开发与维护的核心项目' },
  { key: '学习与记录', slug: 'learning', subtitle: '计算机课程与技术学习沉淀' },
  { key: '工具与实验', slug: 'tools', subtitle: '日常效率工具与技术实验' }
]

export const projects: ProjectItem[] = [
  {
    name: 'Compositor Windows',
    description:
      '免费的 Windows 图层图像编辑器（MIT 独立移植），支持图层蒙版、GPU 混合合成、离线 U²-Net 主体分割、RAW 16 位导出与可编辑 PSD 工作流。',
    techStack: ['Python', 'DirectML / GPU', 'U²-Net', 'LibRaw / PSD'],
    category: '主力项目',
    featured: true,
    coverImage: '1.avif',
    links: [
      { type: 'github', href: 'https://github.com/swimming001/Compositor-Windows' },
      { type: 'release', href: 'https://github.com/swimming001/Compositor-Windows/releases/latest' }
    ]
  },
  {
    name: "Swimming's Space",
    description:
      '基于 Astro Theme Pure 打造的个人主页，聚合原创思考、好文书架与项目展示，支持 Pagefind 全文搜索与 KaTeX 数学公式。',
    techStack: ['Astro', 'TypeScript', 'UnoCSS', 'Pagefind'],
    category: '主力项目',
    featured: true,
    coverImage: '2.avif',
    links: [
      { type: 'github', href: 'https://github.com/swimming001/swimming001.github.io' },
      { type: 'site', href: 'https://swimming001.github.io' }
    ]
  },
  {
    name: 'cs-journey',
    description: '记录大学计算机课程学习过程、专业课笔记与个人思考的公开仓库。',
    techStack: ['CS Notes', 'HTML'],
    category: '学习与记录',
    featured: true,
    coverImage: '3.avif',
    links: [{ type: 'github', href: 'https://github.com/swimming001/cs-journey' }]
  }
]

export const featuredProjects = projects.filter((p) => p.featured)
