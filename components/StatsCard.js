function StatsCard({ icon, title, value, change, color }) {
  try {
    return (
      <div className="bg-white rounded-xl p-6 border-2 border-[var(--border-color)] hover:shadow-lg transition-shadow" data-name="stats-card" data-file="components/StatsCard.js">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center`}>
            <div className={`icon-${icon} text-xl text-white`}></div>
          </div>
          <span className="text-green-500 text-sm font-medium bg-green-50 px-2 py-1 rounded">{change}</span>
        </div>
        <h3 className="text-[var(--text-secondary)] text-sm mb-1">{title}</h3>
        <p className="text-3xl font-bold text-[var(--text-primary)]">{value}</p>
      </div>
    );
  } catch (error) {
    console.error('StatsCard component error:', error);
    return null;
  }
}