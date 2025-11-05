"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Activity, ArrowLeft, Zap, Eye, EyeOff } from "lucide-react"
import { useRouter } from 'next/navigation'
import { authService } from '@/services/auth.service'

export default function LoginPage() {
  const router = useRouter()
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await authService.login(formData.email, formData.password)
      
      // Store tokens
      localStorage.setItem('accessToken', response.accessToken)
      localStorage.setItem('refreshToken', response.refreshToken)
      
      // Redirect to dashboard
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen running-bg flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-3 mb-8 group">
            <div className="h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform energy-glow">
              <Activity className="h-8 w-8 text-white" />
            </div>
            <span className="text-3xl font-bold font-display gradient-text">AI Running Coach</span>
          </Link>
        </div>

        <Card className="sport-glass p-8 space-y-6 energy-glow">
          <div className="space-y-2 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Zap className="h-6 w-6 text-secondary" />
              <h1 className="text-3xl font-bold text-white">{isLogin ? "Iniciar Sesión" : "Crear Cuenta"}</h1>
            </div>
            <p className="text-gray-300">
              {isLogin ? "Continúa tu entrenamiento" : "Comienza tu viaje en el running"}
            </p>
          </div>

          {error && (
            <div className="bg-destructive/20 border border-destructive text-destructive p-4 rounded-xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-semibold">
                  Nombre completo
                </Label>
                <Input
                  id="name"
                  placeholder="Juan Pérez"
                  className="sport-input"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="runner@example.com"
                className="sport-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="sport-input pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {!isLogin && (
                <p className="text-xs text-gray-400">Debe contener mayúsculas, minúsculas y números</p>
              )}
            </div>

            {!isLogin && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="goal" className="text-sm font-semibold">
                    ¿Cuál es tu objetivo? 🎯
                  </Label>
                  <select
                    id="goal"
                    className="sport-input w-full"
                  >
                    <option value="5k">5 Kilómetros</option>
                    <option value="10k">10 Kilómetros</option>
                    <option value="21k">21 Kilómetros</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="level" className="text-sm font-semibold">
                    ¿Cuál es tu nivel? 🏃
                  </Label>
                  <select
                    id="level"
                    className="sport-input w-full"
                  >
                    <option value="beginner">Principiante</option>
                    <option value="intermediate">Intermedio</option>
                    <option value="advanced">Avanzado</option>
                  </select>
                </div>
              </>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full gradient-primary text-white font-bold text-lg py-4 energy-glow hover:opacity-90 transition-opacity"
              size="lg"
            >
              {loading ? 'Procesando...' : (isLogin ? "Iniciar Sesión" : "Crear Cuenta")}
            </Button>
          </form>

          <div className="text-center text-sm">
            <span className="text-gray-400">{isLogin ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"} </span>
            <button onClick={() => setIsLogin(!isLogin)} className="text-secondary font-semibold hover:underline">
              {isLogin ? "Regístrate aquí" : "Inicia sesión"}
            </button>
          </div>
        </Card>

        <Link
          href="/"
          className="flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>
      </div>
    </div>
  )
}