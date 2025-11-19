import './Sidebar.css'

interface SidebarProps {
  currentView: string
  onViewChange: (view: 'record' | 'clone' | 'projects' | 'settings') => void
}

function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: 'record', label: 'Record', icon: '🎙️' },
    { id: 'clone', label: 'Voice Clone', icon: '🎭' },
    { id: 'projects', label: 'Projects', icon: '📁' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ]

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-item ${currentView === item.id ? 'active' : ''}`}
            onClick={() => onViewChange(item.id as any)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
