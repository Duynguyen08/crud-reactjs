export interface Employee {
  id: number
  name: string
  dateOfBirth: string
  gender: string
  email: string
  address: string
}

export type SortField = 'name' | 'address' | null
export type SortDirection = 'asc' | 'desc'

