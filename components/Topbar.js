function Topbar({ user, onToggleSidebar }) {
  try {
    const [showProfile, setShowProfile] = React.useState(false);

    return (
      <div className="bg-white border-b-2 border-[var(--border-color)] px-6 py-4 flex items-center justify-between" data-name="topbar" data-file="components/Topbar.js">
        <div className="flex items-center gap-4">
          <button onClick={onToggleSidebar} className="text-[var(--text-primary)] hover:text-[var(--accent-color)]">
            <div className="icon-menu text-xl"></div>
          </button>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">Sistema de Gestión</h1>
        </div>

        <div className="flex items-center gap-6">
          <button className="relative text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors">
            <div className="icon-bell text-lg"></div>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--accent-color)] text-white text-xs rounded-full flex items-center justify-center">3</span>
          </button>
          
          <button className="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors">
            <div className="icon-mail text-lg"></div>
          </button>
          
          <button className="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors">
            <div className="icon-settings text-lg"></div>
          </button>
          
          <button className="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors">
            <div className="icon-help-circle text-lg"></div>
          </button>

          <div className="relative">
            <button 
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-[var(--secondary-color)] transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] flex items-center justify-center text-white font-bold">
                {user.name.charAt(0)}
              </div>
              <div className="text-left">
                <div className="text-sm font-medium text-[var(--text-primary)]">{user.name}</div>
                <div className="text-xs text-[var(--text-secondary)]">{user.role}</div>
              </div>
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-[var(--border-color)] py-2">
                <button onClick={logoutUser} className="w-full px-4 py-2 text-left text-[var(--text-secondary)] hover:bg-[var(--secondary-color)] flex items-center gap-2">
                  <div className="icon-log-out text-sm"></div>
                  Cerrar Sesión
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Topbar component error:', error);
    return null;
  }
}