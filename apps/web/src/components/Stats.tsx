interface StatsProps {
  weeklyKm: number;
  avgPace: string;
  sessionsCompleted: number;
  totalSessions: number;
}

export default function Stats({
  weeklyKm,
  avgPace,
  sessionsCompleted,
  totalSessions,
}: StatsProps) {
  const completionPercentage = (sessionsCompleted / totalSessions) * 100;

  return (
    <div className="card-dark">
      <h3 className="text-xl font-display font-bold text-text-primary mb-6">
        📊 Resumen Semanal
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-dark p-4 rounded-lg border border-primary/20">
          <p className="text-xs text-text-muted mb-1">Kilómetros</p>
          <p className="text-2xl font-display font-bold text-primary">{weeklyKm}</p>
          <p className="text-xs text-text-muted">km esta semana</p>
        </div>

        <div className="bg-dark p-4 rounded-lg border border-secondary/20">
          <p className="text-xs text-text-muted mb-1">Ritmo Promedio</p>
          <p className="text-2xl font-display font-bold text-secondary">{avgPace}</p>
          <p className="text-xs text-text-muted">min/km</p>
        </div>

        <div className="bg-dark p-4 rounded-lg border border-accent/20">
          <p className="text-xs text-text-muted mb-1">Sesiones</p>
          <p className="text-2xl font-display font-bold text-accent">
            {sessionsCompleted}/{totalSessions}
          </p>
          <p className="text-xs text-text-muted">completadas</p>
        </div>

        <div className="bg-dark p-4 rounded-lg border border-dark-light">
          <p className="text-xs text-text-muted mb-1">Progreso</p>
          <p className="text-2xl font-display font-bold text-text-primary">
            {completionPercentage.toFixed(0)}%
          </p>
          <p className="text-xs text-text-muted">de la semana</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative">
        <div className="flex justify-between text-xs text-text-muted mb-2">
          <span>Progreso semanal</span>
          <span>{sessionsCompleted} de {totalSessions} sesiones</span>
        </div>
        <div className="w-full bg-dark-light rounded-full h-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all duration-500"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}

