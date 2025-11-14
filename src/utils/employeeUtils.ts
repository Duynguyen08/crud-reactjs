import { type Employee, type SortField, type SortDirection } from '../types'

export const getSortedEmployees = (
  employees: Employee[],
  sortField: SortField,
  sortDirection: SortDirection
): Employee[] => {
  if (!sortField) return employees

  return [...employees].sort((a, b) => {
    const aValue = a[sortField].toLowerCase()
    const bValue = b[sortField].toLowerCase()
    
    if (sortDirection === 'asc') {
      return aValue.localeCompare(bValue)
    } else {
      return bValue.localeCompare(aValue)
    }
  })
}

export const getNextEmployeeId = (employees: Employee[]): number => {
  if (employees.length === 0) return 1
  return Math.max(...employees.map(emp => emp.id)) + 1
}

export const createEmptyEmployee = (): Employee => ({
  id: 0,
  name: '',
  dateOfBirth: '',
  gender: '',
  email: '',
  address: ''
})

