import { useState } from 'react'
import type { EmployeeFormProps } from '../types'
import {
  formContainerStyle,
  formGroupStyle,
  labelStyle,
  inputStyle,
  inputFocusStyle,
  formActionsStyle,
  submitButtonStyle,
  cancelButtonStyle,
  h2Style
} from '../styles/styles'

function EmployeeForm({ formData, editingId, onInputChange, onSubmit, onCancel }: EmployeeFormProps) {
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const getInputStyle = (fieldName: string) => {
    return focusedField === fieldName ? inputFocusStyle : inputStyle
  }

  return (
    <div style={formContainerStyle}>
      <h2 style={h2Style}>{editingId ? 'Edit Employee' : 'Add New Employee'}</h2>
      <form onSubmit={onSubmit}>
        <div style={formGroupStyle}>
          <label htmlFor="name" style={labelStyle}>Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={onInputChange}
            onFocus={() => setFocusedField('name')}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle('name')}
            required
          />
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="dateOfBirth" style={labelStyle}>Date of Birth:</label>
          <input
            type="date"
            id="dateOfBirth"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={onInputChange}
            onFocus={() => setFocusedField('dateOfBirth')}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle('dateOfBirth')}
            required
          />
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="gender" style={labelStyle}>Gender:</label>
          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={onInputChange}
            onFocus={() => setFocusedField('gender')}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle('gender')}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="email" style={labelStyle}>Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={onInputChange}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle('email')}
            required
          />
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="address" style={labelStyle}>Address:</label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={onInputChange}
            onFocus={() => setFocusedField('address')}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle('address')}
            required
          />
        </div>

        <div style={formActionsStyle}>
          <button type="submit" style={submitButtonStyle}>
            {editingId ? 'Update' : 'Add'} Employee
          </button>
          {editingId && (
            <button type="button" onClick={onCancel} style={cancelButtonStyle}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default EmployeeForm

