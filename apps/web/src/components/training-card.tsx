import { Card } from "@/components/ui/card"
import { CheckCircle2, Circle, Clock, Route, Zap } from "lucide-react"

interface TrainingCardProps {
  day: string
  date: string
  title: string
  distance: string
  pace: string
  completed: boolean
  isToday?: boolean
}

export function TrainingCard({ day, date, title, distance, pace, completed, isToday = false }: TrainingCardProps) {
  return (
    <Card className={`hover-lift ${completed ? "border-secondary/50 energy-glow-green" : "border-white/10"}`}>
      <div className="flex items-start gap-4">
        <div
          className={`h-16 w-16 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            completed ? "gradient-secondary energy-glow-green" : "sport-glass border-2 border-dashed border-white/20"
          }`}
        >
          {completed ? (
            <CheckCircle2 className="h-8 w-8 text-black" />
          ) : (
            <Circle className="h-8 w-8 text-muted-foreground" />
          )}
        </div>

        <div className="flex-1 space-y-3">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-bold text-white">{day}</h3>
              {isToday && (
                <span className="px-3 py-1 gradient-accent text-white text-xs rounded-full font-bold energy-glow-orange">
                  Hoy
                </span>
              )}
            </div>
            <p className="text-sm font-semibold text-accent">{date}</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Route className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Distancia:</span>
              <span className="font-bold text-primary">{title}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-secondary" />
              <span className="text-sm text-muted-foreground">Ritmo:</span>
              <span className="font-bold text-secondary">{distance}</span>
            </div>
          </div>

          {completed && (
            <div className="pt-2 flex items-center gap-2">
              <Zap className="h-4 w-4 text-secondary" />
              <span className="text-sm font-semibold text-secondary">{pace}</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
