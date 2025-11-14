import type {
  ContainerStyle,
  FormStyle,
  FormGroupStyle,
  LabelStyle,
  InputStyle,
  ButtonStyle,
  TableStyle,
  TableHeaderStyle,
  TableCellStyle,
  HeadingStyle,
  TextStyle
} from './interfaces'
import type { CSSProperties } from 'react'

export const appContainerStyle: ContainerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: 20,
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
}

export const formContainerStyle: FormStyle = {
  background: '#f8f9fa',
  padding: 25,
  borderRadius: '8px',
  marginBottom: 30,
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
}

export const formGroupStyle: FormGroupStyle = {
  marginBottom: 20
}

export const labelStyle: LabelStyle = {
  display: 'block',
  marginBottom: 8,
  fontWeight: 600,
  color: '#555'
}

export const inputStyle: InputStyle = {
  width: '100%',
  padding: 10,
  border: '1px solid #ddd',
  borderRadius: '4px',
  fontSize: 16,
  transition: 'border-color 0.3s',
  boxSizing: 'border-box'
}

export const inputFocusStyle: InputStyle = {
  ...inputStyle,
  border: '1px solid #4CAF50',
  boxShadow: '0 0 0 2px rgba(76, 175, 80, 0.2)',
  outline: 'none'
}

export const formActionsStyle: CSSProperties = {
  display: 'flex',
  gap: 10,
  marginTop: 25
}

export const submitButtonStyle: ButtonStyle = {
  padding: '12px 24px',
  border: 'none',
  borderRadius: '4px',
  fontSize: 16,
  fontWeight: 600,
  cursor: 'pointer',
  transition: 'all 0.3s',
  backgroundColor: '#4CAF50',
  color: 'white'
}

export const cancelButtonStyle: ButtonStyle = {
  ...submitButtonStyle,
  backgroundColor: '#f44336'
}

export const tableContainerStyle: ContainerStyle = {
  background: '#fff',
  padding: 25,
  borderRadius: '8px',
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  overflowX: 'auto'
}

export const noDataStyle: TextStyle = {
  textAlign: 'center',
  color: '#888',
  padding: 40,
  fontSize: 18
}

export const tableStyle: TableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginTop: 10
}

export const tableHeaderStyle: TableHeaderStyle = {
  backgroundColor: '#4CAF50',
  color: 'white',
  padding: 12,
  textAlign: 'left',
  fontWeight: 600,
  borderBottom: '2px solid #45a049'
}

export const sortableHeaderStyle: TableHeaderStyle = {
  ...tableHeaderStyle,
  cursor: 'pointer',
  userSelect: 'none',
  position: 'relative'
}

export const tableCellStyle: TableCellStyle = {
  padding: 12,
  color: '#333',
  borderBottom: '1px solid #eee',
  transition: 'background-color 0.2s'
}

export const tableRowHoverStyle: TableCellStyle = {
  backgroundColor: '#f5f5f5'
}

export const editButtonStyle: ButtonStyle = {
  padding: '6px 12px',
  margin: '0 4px',
  border: 'none',
  borderRadius: '4px',
  fontSize: 14,
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'all 0.3s',
  backgroundColor: '#2196F3',
  color: 'white'
}

export const deleteButtonStyle: ButtonStyle = {
  ...editButtonStyle,
  backgroundColor: '#f44336'
}

export const h1Style: HeadingStyle = {
  textAlign: 'center',
  color: '#333',
  marginBottom: 30,
  fontSize: '2.5em'
}

export const h2Style: HeadingStyle = {
  color: '#444',
  marginBottom: 20,
  fontSize: '1.5em'
}

export const sortIndicatorStyle: TextStyle = {
  marginLeft: 5,
  fontWeight: 'bold'
}

