import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Activity, LayoutDashboard, MessageSquare, User } from "lucide-react"

export function DashboardNav() {
  return (
    <header className="sticky top-0 z-50 sport-glass border-b border-white/10">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform energy-glow">
              <Activity className="h-7 w-7 text-white" />
            </div>
            <span className="text-2xl font-bold font-display gradient-text">AI Running Coach</span>
          </Link>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" className="gap-2 nav-link">
                <LayoutDashboard className="h-5 w-5" />
                Dashboard
              </Button>
            </Link>
            <Link href="/assistant">
              <Button variant="ghost" className="gap-2 nav-link">
                <MessageSquare className="h-5 w-5" />
                Asistente IA
              </Button>
            </Link>
            <Link href="/profile">
              <Button variant="ghost" className="gap-2 nav-link">
                <User className="h-5 w-5" />
                Perfil
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 sport-glass rounded-lg">
              <div className="h-2 w-2 rounded-full bg-secondary animate-pulse"></div>
              <span className="text-xs font-semibold text-secondary">En línea</span>
            </div>
            <Link href="/profile">
              <Button size="icon" className="gradient-primary energy-glow">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
