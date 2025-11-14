import { appContainerStyle, h1Style } from '../styles/styles'

function HomePage() {
  return (
    <div style={appContainerStyle}>
      <h1 style={h1Style}>Welcome to Employee Management System</h1>
      <div style={{ padding: 20, textAlign: 'center' }}>
        <p style={{ fontSize: 18, color: '#666', marginBottom: 20 }}>
          Manage your employees efficiently with our comprehensive CRUD system.
        </p>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 15, 
          maxWidth: 500, 
          margin: '0 auto' 
        }}>
          <div style={{ 
            padding: 20, 
            backgroundColor: '#f8f9fa', 
            borderRadius: 8,
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>
            <h3 style={{ color: '#333', marginBottom: 10 }}>Features</h3>
            <ul style={{ textAlign: 'left', color: '#555', lineHeight: 1.8 }}>
              <li>Add new employees</li>
              <li>Edit existing employee information</li>
              <li>Delete employees</li>
              <li>Sort by Name or Address</li>
              <li>Search and filter capabilities</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage

