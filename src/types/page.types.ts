export type PageType = 'home' | 'employees' | 'about'

export interface PageConfig {
  id: PageType
  title: string
  path: string
  component: React.ComponentType
}

