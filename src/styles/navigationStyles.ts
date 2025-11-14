import type { CSSProperties } from 'react'

export const navContainerStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '15px 20px',
  backgroundColor: '#fff',
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  marginBottom: 20,
  position: 'sticky',
  top: 0,
  zIndex: 100
}

export const buttonStyle: CSSProperties = {
  padding: '10px 20px',
  border: 'none',
  borderRadius: '4px',
  fontSize: 16,
  cursor: 'pointer',
  transition: 'all 0.3s',
  fontWeight: 500
}

