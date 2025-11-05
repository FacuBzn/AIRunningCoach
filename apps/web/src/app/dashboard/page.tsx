"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authService } from '@/services/auth.service'
import { trainingService, TrainingPlan, Session } from '@/services/training.service'
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { DashboardNav } from "@/components/dashboard-nav"
import { TrainingCard } from "@/components/training-card"
import { Activity, Calendar, TrendingUp, Sparkles, Target, Trophy } from "lucide-react"

interface User {
  id: string
  email: string
  goal?: string
  level?: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [activePlan, setActivePlan] = useState<TrainingPlan | null>(null)
  const [weekSessions, setWeekSessions] = useState<Session[]>([])
  const [creatingPlan, setCreatingPlan] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        const profile = await authService.getProfile()
        setUser(profile)

        // Load training plans
        const plans = await trainingService.getUserPlans()
        const active = plans.find(p => p.isActive)
        
        if (active) {
          setActivePlan(active)
          // Load current week sessions
          const sessions = await trainingService.getWeekSessions(active.id, active.currentWeek)
          setWeekSessions(sessions)
        }
      } catch (error) {
        router.push('/login')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [router])

  const handleCreatePlan = async () => {
    if (!user?.goal || !user?.level) {
      alert('Por favor completa tu perfil primero')
      router.push('/profile')
      return
    }

    setCreatingPlan(true)
    try {
      const newPlan = await trainingService.createPlan(user.goal, user.level)
      setActivePlan(newPlan)
      
      // Load sessions for new plan
      const sessions = await trainingService.getWeekSessions(newPlan.id, newPlan.currentWeek)
      setWeekSessions(sessions)
    } catch (error) {
      alert('Error al crear el plan de entrenamiento')
    } finally {
      setCreatingPlan(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen running-bg">
        <DashboardNav />
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent mx-auto energy-glow"></div>
            <p className="mt-6 text-gray-300 text-lg">Cargando...</p>
          </div>
        </div>
      </div>
    )
  }

  const completedCount = weekSessions.filter(s => s.completed).length
  const totalSessions = weekSessions.length
  const weeklyKm = weekSessions
    .filter(s => s.completed && s.actualDistanceKm)
    .reduce((sum, s) => sum + (s.actualDistanceKm || 0), 0)

  return (
    <div className="min-h-screen running-bg">
      <DashboardNav />

      <main className="container mx-auto px-6 py-8 space-y-8">
        <div className="space-y-4">
          <h1 className="text-6xl font-black font-display">
            <span className="gradient-text">¡Bienvenido de vuelta!</span> 👋
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-xl text-gray-300">Objetivo:</span>
            <span className="px-4 py-2 sport-glass rounded-full text-sm font-bold text-secondary energy-glow-green">{user?.goal || 'No definido'}</span>
            <span className="text-gray-300">+</span>
            <span className="px-4 py-2 sport-glass rounded-full text-sm font-bold text-accent energy-glow-orange">Nivel: {user?.level || 'No definido'}</span>
          </div>
        </div>

        {/* No Plan - Create CTA */}
        {!activePlan && (
          <Card className="sport-glass p-8 bg-gradient-to-r from-secondary/10 to-primary/10 border-secondary/30 energy-glow-green">
            <div className="flex items-start gap-6">
              <div className="h-20 w-20 rounded-2xl gradient-secondary flex items-center justify-center flex-shrink-0 energy-glow-green">
                <Target className="h-10 w-10 text-black" />
              </div>
              <div className="flex-1 space-y-4">
                <h3 className="text-2xl font-bold text-white">¡Comienza tu plan de entrenamiento!</h3>
                <p className="text-gray-300 leading-relaxed">
                  Genera un plan personalizado basado en tu objetivo ({user?.goal}) y nivel ({user?.level})
                </p>
                <button
                  onClick={handleCreatePlan}
                  disabled={creatingPlan}
                  className="gradient-secondary text-black px-8 py-4 rounded-xl font-bold transition disabled:opacity-50 energy-glow-green hover:scale-105"
                >
                  {creatingPlan ? 'Generando plan...' : 'Generar Plan de Entrenamiento'}
                </button>
              </div>
            </div>
          </Card>
        )}

        {/* Active Plan */}
        {activePlan && (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="sport-card hover-lift group">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-400">Kilómetros</span>
                  <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform energy-glow">
                    <Activity className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="stat-number">{weeklyKm.toFixed(1)}</div>
                <p className="text-xs text-gray-400">km esta semana</p>
              </Card>

              <Card className="sport-card hover-lift group">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-400">Ritmo Promedio</span>
                  <div className="h-12 w-12 rounded-xl gradient-secondary flex items-center justify-center group-hover:scale-110 transition-transform energy-glow-green">
                    <TrendingUp className="h-6 w-6 text-black" />
                  </div>
                </div>
                <div className="stat-number">6:00</div>
                <p className="text-xs text-gray-400">min/km</p>
              </Card>

              <Card className="sport-card hover-lift group">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-400">Sesiones</span>
                  <div className="h-12 w-12 rounded-xl gradient-accent flex items-center justify-center group-hover:scale-110 transition-transform energy-glow-orange">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="stat-number">{completedCount}/{totalSessions}</div>
                <p className="text-xs text-gray-400">completadas</p>
              </Card>

              <Card className="sport-card hover-lift group">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-400">Progreso</span>
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center group-hover:scale-110 transition-transform energy-glow">
                    <Trophy className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="stat-number">{activePlan.completionPercentage.toFixed(0)}%</div>
                <p className="text-xs text-gray-400">de la semana</p>
              </Card>
            </div>

            <Card className="sport-card p-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center energy-glow">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white">Resumen Semanal</h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-6 sport-glass rounded-xl space-y-2">
                  <p className="text-xs text-gray-400 font-semibold">Kilómetros</p>
                  <p className="text-4xl font-black text-primary">{weeklyKm.toFixed(1)}</p>
                  <p className="text-xs text-gray-400">km esta semana</p>
                </div>
                <div className="p-6 sport-glass rounded-xl space-y-2">
                  <p className="text-xs text-gray-400 font-semibold">Ritmo Promedio</p>
                  <p className="text-4xl font-black text-secondary">6:00</p>
                  <p className="text-xs text-gray-400">min/km</p>
                </div>
                <div className="p-6 sport-glass rounded-xl space-y-2">
                  <p className="text-xs text-gray-400 font-semibold">Sesiones</p>
                  <p className="text-4xl font-black text-accent">{completedCount}/{totalSessions}</p>
                  <p className="text-xs text-gray-400">completadas</p>
                </div>
                <div className="p-6 sport-glass rounded-xl space-y-2">
                  <p className="text-xs text-gray-400 font-semibold">Progreso</p>
                  <p className="text-4xl font-black gradient-text">{activePlan.completionPercentage.toFixed(0)}%</p>
                  <p className="text-xs text-gray-400">de la semana</p>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-white">Progreso semanal</span>
                  <span className="text-gray-400">{completedCount} de {totalSessions} sesiones</span>
                </div>
                <div className="progress-bar h-4">
                  <div className="progress-fill" style={{ width: `${(completedCount / totalSessions) * 100}%` }} />
                </div>
              </div>
            </Card>

            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <h2 className="text-4xl font-bold text-white">{activePlan.name}</h2>
                  <p className="text-gray-300">
                    Semana {activePlan.currentWeek} de {activePlan.weeksTotal} • <span className="text-primary font-semibold">{activePlan.completionPercentage.toFixed(0)}% completado</span>
                  </p>
                </div>
              </div>

              <Card className="sport-glass p-6 space-y-4">
                <h3 className="font-bold text-xl text-white">Progreso Total</h3>
                <Progress value={activePlan.completionPercentage} className="h-4" />
                <p className="text-sm text-gray-400">Semana {activePlan.currentWeek} de {activePlan.weeksTotal} • {activePlan.completionPercentage.toFixed(0)}% completado</p>
              </Card>

              <div className="space-y-6">
                <h3 className="text-2xl font-bold flex items-center gap-3 text-white">
                  <Calendar className="h-6 w-6 text-primary" />
                  Semana {activePlan.currentWeek} - Entrenamientos
                </h3>

                <div className="grid gap-6">
                  {weekSessions.length === 0 ? (
                    <Card className="sport-glass p-8 text-center">
                      <p className="text-gray-400">No hay sesiones para esta semana</p>
                    </Card>
                  ) : (
                    weekSessions.map((session) => (
                      <TrainingCard
                        key={session.id}
                        day={session.dayName}
                        date={session.typeDisplay}
                        title={session.distanceKm ? `${session.distanceKm} km` : 'N/A'}
                        distance={session.paceMinPerKm || "N/A"}
                        pace={session.completed ? "¡Completada! 🎉" : "Pendiente"}
                        completed={session.completed}
                      />
                    ))
                  )}
                </div>
              </div>

              <Card className="sport-glass p-8 bg-gradient-to-r from-secondary/10 to-primary/10 border-secondary/30 energy-glow-green">
                <div className="flex items-start gap-6">
                  <div className="h-16 w-16 rounded-2xl gradient-secondary flex items-center justify-center flex-shrink-0 energy-glow-green">
                    <Sparkles className="h-8 w-8 text-black" />
                  </div>
                  <div className="flex-1 space-y-3">
                    <h3 className="text-2xl font-bold text-white">Fase 1B Completada</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Ya puedes crear planes de entrenamiento personalizados y registrar tus sesiones. En la Fase 2
                      agregaremos integración con OpenAI para ajustes inteligentes.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-4">
                      <span className="px-4 py-2 sport-glass rounded-full text-xs font-semibold text-secondary energy-glow-green">
                        ✓ Planes Generados
                      </span>
                      <span className="px-4 py-2 sport-glass rounded-full text-xs font-semibold text-secondary energy-glow-green">
                        ✓ Sesiones Rastreables
                      </span>
                      <span className="px-4 py-2 sport-glass rounded-full text-xs font-semibold text-primary energy-glow">
                        Próximo: IA Coach
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </>
        )}
      </main>
    </div>
  )
}