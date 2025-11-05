"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DashboardNav } from "@/components/dashboard-nav"
import { Send, Zap, Bot, User, MessageCircle } from "lucide-react"
import { useRouter } from 'next/navigation'

interface Message {
  role: "user" | "assistant"
  content: string
  timestamp: string
}

export default function AssistantPage() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "¡Hola! Soy tu AI Running Coach. ¿En qué puedo ayudarte hoy? Puedo responder dudas sobre entrenamiento, nutrición, técnica de carrera o motivación.",
      timestamp: "23:30",
    },
  ])
  const [input, setInput] = useState("")

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('accessToken')
    if (!token) {
      router.push('/login')
    }
  }, [router])

  const handleSend = () => {
    if (!input.trim()) return

    const now = new Date()
    const timestamp = `${now.getHours()}:${now.getMinutes().toString().padStart(2, "0")}`

    setMessages([...messages, { role: "user", content: input, timestamp }])
    setInput("")

    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "¡Hola! Como corredor de 5K principiante, la nutrición pre-carrera es clave para tener energía y rendir bien. Antes de una carrera larga, como un entrenamiento de mayor distancia, enfócate en consumir carbohidratos complejos unas 2-3 horas antes. Estos te darán energía sostenida.\n\nAlgunas opciones ideales son: avena con frutas, tostadas integrales con aguacate y un poco de proteína (como huevo o tofu), o arroz integral con pollo a la plancha. Evita alimentos altos en grasas y fibra en exceso, ya que pueden causar molestias gastrointestinales durante la carrera. Considera también una pequeña porción de fruta (plátano o manzana) unos 30-60 minutos antes para un impulso extra.\n\nRecuerda hidratarte bien durante los días previos y el día de la carrera. ¡Disfruta tu entrenamiento y sigue adelante con tu plan!",
          timestamp: "23:30",
        },
      ])
    }, 1000)
  }

  const quickQuestions = [
    "¿Cómo mejorar mi ritmo?",
    "¿Qué comer antes de correr?",
    "¿Cómo prevenir lesiones?",
    "📊 Analiza mi progreso",
  ]

  return (
    <div className="min-h-screen running-bg">
      <DashboardNav />

      <main className="container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <Card className="sport-glass p-8 space-y-4 energy-glow">
            <div className="flex items-center gap-6">
              <div className="h-20 w-20 rounded-2xl gradient-secondary flex items-center justify-center energy-glow-green">
                <Bot className="h-10 w-10 text-black" />
              </div>
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-white font-display">Asistente IA Coach</h1>
                <p className="text-gray-300 flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-secondary animate-pulse energy-glow-green"></span>
                  Powered by Gemini AI - Tu entrenador personal 24/7
                </p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 sport-glass rounded-lg energy-glow-green">
                <Zap className="h-4 w-4 text-secondary" />
                <span className="text-sm font-semibold text-secondary">Conversación activa</span>
              </div>
            </div>
          </Card>

          <Card className="sport-glass p-8 min-h-[700px] flex flex-col energy-glow">
            <div className="flex-1 space-y-8 overflow-y-auto mb-8 pr-2">
              {messages.map((message, i) => (
                <div key={i} className={`flex gap-6 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div
                    className={`h-14 w-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      message.role === "assistant" ? "gradient-secondary energy-glow-green" : "gradient-primary energy-glow"
                    }`}
                  >
                    {message.role === "assistant" ? (
                      <Bot className="h-7 w-7 text-black" />
                    ) : (
                      <User className="h-7 w-7 text-white" />
                    )}
                  </div>
                  <div className={`flex-1 space-y-3 ${message.role === "user" ? "text-right" : ""}`}>
                    <div
                      className={`inline-block p-6 rounded-2xl max-w-[85%] ${
                        message.role === "assistant" ? "sport-glass text-white" : "gradient-primary text-white"
                      }`}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                    </div>
                    <p className="text-xs text-gray-400 px-2">{message.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex gap-3">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Escribe tu pregunta aquí..."
                  className="flex-1 sport-input"
                />
                <Button onClick={handleSend} size="icon" className="gradient-primary text-white h-12 w-12 energy-glow">
                  <Send className="h-5 w-5" />
                </Button>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-400">
                <MessageCircle className="h-4 w-4" />
                <span className="font-semibold">Presiona Enter para enviar • Shift + Enter para nueva línea</span>
              </div>

              <div className="flex flex-wrap gap-3">
                <span className="text-xs font-semibold text-gray-400">Preguntas sugeridas:</span>
                {quickQuestions.map((question, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    className="sport-glass text-xs hover-lift bg-transparent"
                    onClick={() => setInput(question)}
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}