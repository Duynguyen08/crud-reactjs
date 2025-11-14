import type { PageType, PageConfig } from '../types'
import { HomePage, EmployeePage, AboutPage } from '../pages'

export const pages: Record<PageType, PageConfig> = {
  home: {
    id: 'home',
    title: 'Home',
    path: '/',
    component: HomePage
  },
  employees: {
    id: 'employees',
    title: 'Employees',
    path: '/employees',
    component: EmployeePage
  },
  about: {
    id: 'about',
    title: 'About',
    path: '/about',
    component: AboutPage
  }
}

export const getPageByType = (pageType: PageType): PageConfig => {
  return pages[pageType]
}

export const getAllPages = (): PageConfig[] => {
  return Object.values(pages)
}

export const getPageByPath = (path: string): PageConfig | undefined => {
  return Object.values(pages).find(page => page.path === path)
}

