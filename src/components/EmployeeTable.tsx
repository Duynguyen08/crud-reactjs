import { useState } from 'react'
import type { EmployeeTableProps } from '../types'
import {
  tableContainerStyle,
  noDataStyle,
  tableStyle,
  tableHeaderStyle,
  sortableHeaderStyle,
  tableCellStyle,
  tableRowHoverStyle,
  editButtonStyle,
  deleteButtonStyle,
  h2Style,
  sortIndicatorStyle
} from '../styles/styles'

function EmployeeTable({ employees, sortField, sortDirection, onSort, onEdit, onDelete }: EmployeeTableProps) {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null)

  const getHeaderStyle = (field: 'name' | 'address' | null) => {
    return field ? sortableHeaderStyle : tableHeaderStyle
  }

  const getCellStyle = (employeeId: number) => {
    return hoveredRow === employeeId 
      ? { ...tableCellStyle, ...tableRowHoverStyle }
      : tableCellStyle
  }

  return (
    <div style={tableContainerStyle}>
      <h2 style={h2Style}>Employee List</h2>
      {employees.length === 0 ? (
        <p style={noDataStyle}>No employees found. Add your first employee above.</p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={tableHeaderStyle}>ID</th>
              <th 
                style={getHeaderStyle('name')}
                onClick={() => onSort('name')}
              >
                Name
                {sortField === 'name' && (
                  <span style={sortIndicatorStyle}>
                    {sortDirection === 'asc' ? ' ↑' : ' ↓'}
                  </span>
                )}
              </th>
              <th style={tableHeaderStyle}>Date of Birth</th>
              <th style={tableHeaderStyle}>Gender</th>
              <th style={tableHeaderStyle}>Email</th>
              <th 
                style={getHeaderStyle('address')}
                onClick={() => onSort('address')}
              >
                Address
                {sortField === 'address' && (
                  <span style={sortIndicatorStyle}>
                    {sortDirection === 'asc' ? ' ↑' : ' ↓'}
                  </span>
                )}
              </th>
              <th style={tableHeaderStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(employee => (
              <tr 
                key={employee.id}
                onMouseEnter={() => setHoveredRow(employee.id)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                <td style={getCellStyle(employee.id)}>{employee.id}</td>
                <td style={getCellStyle(employee.id)}>{employee.name}</td>
                <td style={getCellStyle(employee.id)}>{employee.dateOfBirth}</td>
                <td style={getCellStyle(employee.id)}>{employee.gender}</td>
                <td style={getCellStyle(employee.id)}>{employee.email}</td>
                <td style={getCellStyle(employee.id)}>{employee.address}</td>
                <td style={getCellStyle(employee.id)}>
                  <button 
                    style={editButtonStyle}
                    onClick={() => onEdit(employee)}
                  >
                    Edit
                  </button>
                  <button 
                    style={deleteButtonStyle}
                    onClick={() => onDelete(employee.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default EmployeeTable

