function DashboardContent({ user }) {
  try {
    return (
      <div className="space-y-6" data-name="dashboard-content" data-file="components/DashboardContent.js">
        <div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
            Bienvenida, {user.name}
          </h2>
          <p className="text-[var(--text-secondary)]">Aquí está tu resumen del día</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard 
            icon="users" 
            title="Usuarios Totales" 
            value="248" 
            change="+12%" 
            color="from-pink-400 to-rose-400"
          />
          <StatsCard 
            icon="chart-line" 
            title="Crecimiento" 
            value="32%" 
            change="+5%" 
            color="from-purple-400 to-pink-400"
          />
          <StatsCard 
            icon="activity" 
            title="Actividad" 
            value="1,842" 
            change="+18%" 
            color="from-rose-400 to-pink-400"
          />
          <StatsCard 
            icon="star" 
            title="Calificación" 
            value="4.8" 
            change="+0.2" 
            color="from-pink-500 to-rose-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Chart />
          </div>
          <div>
            <Calendar />
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('DashboardContent component error:', error);
    return null;
  }
}