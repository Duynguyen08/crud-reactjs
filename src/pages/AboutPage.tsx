import { appContainerStyle, h1Style } from '../styles/styles'

function AboutPage() {
  return (
    <div style={appContainerStyle}>
      <h1 style={h1Style}>About Employee Management System</h1>
      <div style={{ padding: 20, maxWidth: 800, margin: '0 auto' }}>
        <div style={{ 
          backgroundColor: '#f8f9fa', 
          padding: 30, 
          borderRadius: 8,
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          marginBottom: 20
        }}>
          <h2 style={{ color: '#333', marginBottom: 15 }}>Project Overview</h2>
          <p style={{ color: '#555', lineHeight: 1.8, marginBottom: 15 }}>
            This is a comprehensive Employee Management System built with React and TypeScript.
            The application provides full CRUD (Create, Read, Update, Delete) functionality
            for managing employee information.
          </p>
          <p style={{ color: '#555', lineHeight: 1.8 }}>
            The system is designed with a modern, component-based architecture using inline
            styles and TypeScript interfaces for type safety.
          </p>
        </div>

        <div style={{ 
          backgroundColor: '#f8f9fa', 
          padding: 30, 
          borderRadius: 8,
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          marginBottom: 20
        }}>
          <h2 style={{ color: '#333', marginBottom: 15 }}>Technologies Used</h2>
          <ul style={{ color: '#555', lineHeight: 2 }}>
            <li>React 19.2.0</li>
            <li>TypeScript 5.9.3</li>
            <li>Vite 7.2.2</li>
            <li>CSS-in-JS (Inline Styles)</li>
          </ul>
        </div>

        <div style={{ 
          backgroundColor: '#f8f9fa', 
          padding: 30, 
          borderRadius: 8,
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{ color: '#333', marginBottom: 15 }}>Features</h2>
          <ul style={{ color: '#555', lineHeight: 2 }}>
            <li>Add, Edit, and Delete employees</li>
            <li>Sort employees by Name or Address</li>
            <li>Form validation</li>
            <li>Responsive design</li>
            <li>Type-safe with TypeScript</li>
            <li>Component-based architecture</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default AboutPage

