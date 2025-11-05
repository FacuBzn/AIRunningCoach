"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DashboardNav } from "@/components/dashboard-nav"
import { User, Settings, LogOut, Save } from "lucide-react"
import { authService } from "@/services/auth.service"

interface UserProfile {
  id: string
  email: string
  goal?: string
  level?: string
  createdAt: string
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    goal: '10K',
    level: 'beginner',
  })

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await authService.getProfile()
        setUser(profile)
        setFormData({
          goal: profile.goal || '10K',
          level: profile.level || 'beginner',
        })
      } catch (error) {
        router.push('/login')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [router])

  const handleSave = async () => {
    setSaving(true)
    // Simulate save (replace with actual API call in Phase 1B)
    setTimeout(() => {
      setSaving(false)
      alert('Perfil actualizado (funcionalidad completa en Fase 1B)')
    }, 1000)
  }

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen running-bg">
        <DashboardNav />
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent mx-auto energy-glow"></div>
            <p className="mt-6 text-gray-300">Cargando perfil...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen running-bg">
      <DashboardNav />

      <main className="container mx-auto px-6 py-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl font-black font-display">
              <span className="gradient-text">Mi Perfil</span> 👤
            </h1>
            <p className="text-xl text-gray-300">
              Gestiona tu información y preferencias
            </p>
          </div>

          <div className="space-y-8">
            {/* Account Info Card */}
            <Card className="sport-glass p-8">
              <div className="flex items-start gap-6 mb-8">
                <div className="h-24 w-24 rounded-2xl gradient-primary flex items-center justify-center energy-glow">
                  <User className="h-12 w-12 text-white" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Información de Cuenta
                  </h2>
                  <p className="text-gray-400">
                    Miembro desde {new Date(user?.createdAt || '').toLocaleDateString('es-ES')}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">
                    Email
                  </Label>
                  <Input
                    type="email"
                    value={user?.email}
                    disabled
                    className="sport-input cursor-not-allowed"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold">
                    ID de Usuario
                  </Label>
                  <Input
                    type="text"
                    value={user?.id}
                    disabled
                    className="sport-input cursor-not-allowed font-mono text-sm"
                  />
                </div>
              </div>
            </Card>

            {/* Training Preferences Card */}
            <Card className="sport-glass p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-12 w-12 rounded-xl gradient-secondary flex items-center justify-center energy-glow-green">
                  <Settings className="h-6 w-6 text-black" />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Preferencias de Entrenamiento
                </h2>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">
                    Objetivo de Carrera 🎯
                  </Label>
                  <select
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    className="sport-input w-full"
                  >
                    <option value="5K">5 Kilómetros</option>
                    <option value="10K">10 Kilómetros</option>
                    <option value="21K">Media Maratón (21K)</option>
                    <option value="42K">Maratón (42K)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold">
                    Nivel de Experiencia 📈
                  </Label>
                  <select
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    className="sport-input w-full"
                  >
                    <option value="beginner">Principiante</option>
                    <option value="intermediate">Intermedio</option>
                    <option value="advanced">Avanzado</option>
                  </select>
                </div>
              </div>

              <Button
                onClick={handleSave}
                disabled={saving}
                className="mt-8 w-full gradient-primary text-white font-bold py-4 disabled:opacity-50 energy-glow"
              >
                <Save className="h-5 w-5 mr-2" />
                {saving ? 'Guardando...' : 'Guardar Cambios'}
              </Button>
            </Card>

            {/* Danger Zone */}
            <Card className="sport-glass p-8 border-destructive/30">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-12 w-12 rounded-xl bg-destructive/20 flex items-center justify-center">
                  <LogOut className="h-6 w-6 text-destructive" />
                </div>
                <h2 className="text-2xl font-bold text-destructive">
                  Zona de Peligro
                </h2>
              </div>
              <p className="text-gray-300 mb-6">
                Cerrar sesión en este dispositivo
              </p>
              <Button
                onClick={handleLogout}
                variant="destructive"
                className="w-full md:w-auto"
              >
                <LogOut className="h-5 w-5 mr-2" />
                Cerrar Sesión
              </Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}