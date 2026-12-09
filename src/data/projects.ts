import projectsData from './projects.json'

export type ProjectCategory = '主力项目' | '学习与记录' | '工具与实验'

export interface ProjectLink {
  type: 'github' | 'site' | 'doc' | 'release'
  href: string
}

export interface ProjectItem {
  name: string
  description: string
  techStack?: string[]
  category: ProjectCategory
  featured?: boolean
  /** Optional cover filename inside src/assets/projects/ for homepage cards */
  coverImage?: string
  links?: ProjectLink[]
}

export const projectCategories: { key: ProjectCategory; slug: string; subtitle: string }[] = [
  { key: '主力项目', slug: 'featured', subtitle: '持续开发与维护的核心项目' },
  { key: '学习与记录', slug: 'learning', subtitle: '计算机课程与技术学习沉淀' },
  { key: '工具与实验', slug: 'tools', subtitle: '日常效率工具与技术实验' }
]

export const projects: ProjectItem[] = projectsData as ProjectItem[]

export const featuredProjects = projects.filter((p) => p.featured)
