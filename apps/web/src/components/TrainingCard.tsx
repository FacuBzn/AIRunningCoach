interface TrainingCardProps {
  day: string;
  type: string;
  distance: string;
  pace?: string;
  completed: boolean;
  onComplete?: () => void;
}

export default function TrainingCard({
  day,
  type,
  distance,
  pace,
  completed,
  onComplete,
}: TrainingCardProps) {
  return (
    <div
      className={`card-dark border-2 transition ${
        completed
          ? 'border-accent bg-gradient-to-br from-accent/10 to-accent/5'
          : 'border-dark-lighter hover:border-primary'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-display font-bold text-text-primary mb-1">
            {day}
          </h3>
          <p className="text-secondary font-semibold text-body">{type}</p>
        </div>
        {completed && (
          <span className="text-3xl">✅</span>
        )}
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="text-primary text-xl">📏</span>
          <span className="text-text-primary font-semibold">{distance}</span>
        </div>
        {pace && (
          <div className="flex items-center gap-2">
            <span className="text-accent text-xl">⏱️</span>
            <span className="text-text-primary font-semibold">{pace}</span>
          </div>
        )}
      </div>

      {!completed && onComplete && (
        <button
          onClick={onComplete}
          className="w-full bg-primary hover:bg-primary-light text-white py-2 px-4 rounded-lg font-display font-semibold transition"
        >
          Marcar como completada
        </button>
      )}

      {completed && (
        <div className="text-center text-accent font-semibold text-body-sm">
          ¡Completada! 🎉
        </div>
      )}
    </div>
  );
}
