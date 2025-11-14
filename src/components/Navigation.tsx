import type { PageType } from '../types'
import { getAllPages } from '../utils/pageManager'
import { buttonStyle, navContainerStyle } from '../styles/navigationStyles'

interface NavigationProps {
  currentPage: PageType
  onNavigate: (page: PageType) => void
}

function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const pages = getAllPages()

  return (
    <nav style={navContainerStyle}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <h2 style={{ margin: 0, color: '#333', fontSize: 20 }}>Employee Management</h2>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        {pages.map(page => (
          <button
            key={page.id}
            onClick={() => onNavigate(page.id)}
            style={{
              ...buttonStyle,
              backgroundColor: currentPage === page.id ? '#4CAF50' : '#f0f0f0',
              color: currentPage === page.id ? 'white' : '#333',
              fontWeight: currentPage === page.id ? 600 : 400
            }}
          >
            {page.title}
          </button>
        ))}
      </div>
    </nav>
  )
}

export default Navigation

