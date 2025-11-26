function Sidebar({ isOpen }) {
  try {
    const [expandedItem, setExpandedItem] = React.useState(null);

    const menuItems = [
      { id: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard', active: true },
      { 
        id: 'users', 
        icon: 'users', 
        label: 'Usuarios',
        submenu: ['Lista de Usuarios', 'Nuevo Usuario', 'Roles']
      },
      { 
        id: 'reports', 
        icon: 'chart-bar', 
        label: 'Reportes',
        submenu: ['Estadísticas', 'Análisis', 'Exportar']
      },
      { 
        id: 'settings', 
        icon: 'settings', 
        label: 'Configuración',
        submenu: ['General', 'Seguridad', 'Notificaciones']
      },
      { id: 'help', icon: 'help-circle', label: 'Ayuda' }
    ];

    const toggleSubmenu = (itemId) => {
      setExpandedItem(expandedItem === itemId ? null : itemId);
    };

    return (
      <div 
        className={`bg-white border-r-2 border-[var(--border-color)] transition-all duration-300 ${isOpen ? 'w-64' : 'w-0 overflow-hidden'}`}
        data-name="sidebar" 
        data-file="components/Sidebar.js"
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] flex items-center justify-center">
              <div className="icon-sparkles text-xl text-white"></div>
            </div>
            <div>
              <h2 className="font-bold text-[var(--text-primary)]">Mi Sistema</h2>
              <p className="text-xs text-[var(--text-secondary)]">v1.0</p>
            </div>
          </div>

          <nav className="space-y-2">
            {menuItems.map(item => (
              <div key={item.id}>
                <div 
                  className={`sidebar-item ${item.active ? 'active' : ''}`}
                  onClick={() => item.submenu && toggleSubmenu(item.id)}
                >
                  <div className={`icon-${item.icon} text-lg`}></div>
                  <span className="flex-1">{item.label}</span>
                  {item.submenu && (
                    <div className={`icon-chevron-down text-sm transition-transform ${expandedItem === item.id ? 'rotate-180' : ''}`}></div>
                  )}
                </div>
                
                {item.submenu && expandedItem === item.id && (
                  <div className="ml-10 mt-2 space-y-1 animate-fadeIn">
                    {item.submenu.map((subitem, idx) => (
                      <div key={idx} className="px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-color)] cursor-pointer transition-colors">
                        {subitem}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Sidebar component error:', error);
    return null;
  }
}