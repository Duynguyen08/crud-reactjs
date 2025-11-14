import type { Employee } from './employee.types'
import type { SortField, SortDirection } from './employee.types'

export interface EmployeeFormProps {
  formData: Employee
  editingId: number | null
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
  onSubmit: (e: React.FormEvent) => void
  onCancel: () => void
}

export interface EmployeeTableProps {
  employees: Employee[]
  sortField: SortField
  sortDirection: SortDirection
  onSort: (field: 'name' | 'address') => void
  onEdit: (employee: Employee) => void
  onDelete: (id: number) => void
}

