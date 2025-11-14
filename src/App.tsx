import { useState } from 'react'
import type { Employee, SortField, SortDirection } from './types'
import EmployeeForm from './components/EmployeeForm'
import EmployeeTable from './components/EmployeeTable'
import { getSortedEmployees, getNextEmployeeId, createEmptyEmployee } from './utils/employeeUtils'
import { appContainerStyle, h1Style } from './styles/styles'

function App() {
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: 1,
      name: 'John Doe',
      dateOfBirth: '1990-01-15',
      gender: 'Male',
      email: 'john.doe@example.com',
      address: '123 Main St, New York'
    },
    {
      id: 2,
      name: 'Jane Smith',
      dateOfBirth: '1985-05-20',
      gender: 'Female',
      email: 'jane.smith@example.com',
      address: '456 Oak Ave, Los Angeles'
    }
  ])

  const [formData, setFormData] = useState<Employee>(() => createEmptyEmployee())
  const [editingId, setEditingId] = useState<number | null>(null)
  const [sortField, setSortField] = useState<SortField>(null)
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (editingId) {
      setEmployees(employees.map(emp => 
        emp.id === editingId ? { ...formData, id: editingId } : emp
      ))
      setEditingId(null)
    } else {
      const newId = getNextEmployeeId(employees)
      setEmployees([...employees, { ...formData, id: newId }])
    }

    setFormData(createEmptyEmployee())
  }

  const handleEdit = (employee: Employee) => {
    setFormData(employee)
    setEditingId(employee.id)
  }

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(emp => emp.id !== id))
      if (editingId === id) {
        setEditingId(null)
        setFormData(createEmptyEmployee())
      }
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setFormData(createEmptyEmployee())
  }

  const handleSort = (field: 'name' | 'address') => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const sortedEmployees = getSortedEmployees(employees, sortField, sortDirection)

  return (
    <div style={appContainerStyle}>
      <h1 style={h1Style}>Employee Management System</h1>
      
      <EmployeeForm
        formData={formData}
        editingId={editingId}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />

      <EmployeeTable
        employees={sortedEmployees}
        sortField={sortField}
        sortDirection={sortDirection}
        onSort={handleSort}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default App
