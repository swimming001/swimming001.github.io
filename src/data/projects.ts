export type ProjectCategory = '主力项目' | '工具与实验' | '开源参与'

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
  /** Image filename inside src/assets/projects/ (optional, used for featured cards) */
  image?: string
  links: ProjectLink[]
}

export const projectCategories: { key: ProjectCategory; slug: string; subtitle: string }[] = [
  { key: '主力项目', slug: 'featured', subtitle: '持续打磨与维护的核心作品' },
  { key: '工具与实验', slug: 'tools', subtitle: '解决日常痛点的小工具与技术实验' },
  { key: '开源参与', slug: 'open-source', subtitle: '开源社区贡献与学习沉淀' }
]

export const projects: ProjectItem[] = [
  {
    name: "Swimming's Space",
    description: '基于 Astro Theme Pure 打造的个人主页，聚合原创思考、好文书架与项目展示，支持 Pagefind 全文搜索与 KaTeX 数学公式。',
    techStack: ['Astro', 'TypeScript', 'UnoCSS', 'Pagefind'],
    category: '主力项目',
    featured: true,
    image: '1.avif',
    links: [
      { type: 'github', href: 'https://github.com/swimming001/swimming001.github.io' },
      { type: 'site', href: 'https://swimming001.github.io' }
    ]
  },
  {
    name: 'Algorithm & DS Notes',
    description: 'OI/ACM 算法与数据结构复盘笔记，涵盖可持久化线段树（主席树）、数论筛法与复杂度推导。',
    techStack: ['C++', 'Algorithms', 'KaTeX'],
    category: '工具与实验',
    featured: true,
    image: '2.avif',
    links: [
      { type: 'site', href: '/blog' },
      { type: 'github', href: 'https://github.com/swimming001' }
    ]
  }
]

export const featuredProjects = projects.filter((p) => p.featured)
