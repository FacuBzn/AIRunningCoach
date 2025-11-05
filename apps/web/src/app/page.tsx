import Link from 'next/link';
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Activity, Zap, Calendar, MessageSquare, BarChart3, Play, ArrowRight } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Home() {
  return (
    <div className="min-h-screen running-bg relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-accent/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 sport-glass border-b border-border/50">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center energy-glow">
              <Activity className="h-7 w-7 text-white" />
            </div>
            <span className="text-2xl font-bold font-display gradient-text">AI Running Coach</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="outline" className="nav-link">
                Iniciar Sesión
              </Button>
            </Link>
            <Link href="/register">
              <Button variant="accent" className="energy-glow-orange">
                Comenzar Gratis
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-24">
            <div className="inline-flex items-center gap-2 px-6 py-3 sport-glass rounded-full text-sm font-bold mb-8 energy-glow">
              <Zap className="h-5 w-5 text-secondary" />
              <span className="gradient-text">Entrenamiento Inteligente con IA</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold font-display mb-8 tracking-tight leading-none">
              <span className="gradient-text">AI Running</span>
              <br />
              <span className="text-white">Coach</span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-16">
              Tu entrenador personal de running potenciado por{' '}
              <span className="text-secondary font-bold">Inteligencia Artificial</span>
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-24">
            <Card className="hover-lift group">
              <div className="h-20 w-20 rounded-2xl gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform energy-glow">
                <Calendar className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                Planes Personalizados
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Entrenamientos adaptados a tu objetivo: <span className="text-secondary font-bold">5K, 10K o 21K</span>
              </p>
            </Card>

            <Card className="hover-lift group">
              <div className="h-20 w-20 rounded-2xl gradient-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform energy-glow-green">
                <MessageSquare className="h-10 w-10 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                Coach IA 24/7
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Respuestas instantáneas sobre <span className="text-secondary font-bold">running, nutrición y motivación</span>
              </p>
            </Card>

            <Card className="hover-lift group">
              <div className="h-20 w-20 rounded-2xl gradient-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform energy-glow-orange">
                <BarChart3 className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                Seguimiento Total
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Dashboard completo con <span className="text-accent font-bold">progreso y estadísticas</span>
              </p>
            </Card>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-24">
            <Link href="/register">
              <Button size="lg" variant="accent" className="text-lg px-10 py-4 energy-glow-orange">
                <Play className="h-5 w-5 mr-2" />
                Comenzar Entrenamiento
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-lg px-10 py-4">
                Iniciar Sesión
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-8 text-center">
            <div className="group">
              <div className="stat-number group-hover:scale-110 transition-transform">100+</div>
              <div className="text-gray-400 font-medium">Corredores activos</div>
            </div>
            <div className="group">
              <div className="stat-number group-hover:scale-110 transition-transform">500+</div>
              <div className="text-gray-400 font-medium">Entrenamientos completados</div>
            </div>
            <div className="group">
              <div className="stat-number group-hover:scale-110 transition-transform">24/7</div>
              <div className="text-gray-400 font-medium">Soporte IA disponible</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
              <Activity className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold">AI Running Coach</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2025 Juan Facundo Bazan Alvarez. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}