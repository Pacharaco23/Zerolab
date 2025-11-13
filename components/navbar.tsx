import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Shield } from "lucide-react"

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-primary" />
          <span className="font-mono text-xl font-bold text-foreground">ZeroLab</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="#inicio" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Inicio
          </Link>
          <Link
            href="/ruta-aprendizaje"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Ruta de Aprendizaje
          </Link>
          <Link
            href="#caracteristicas"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Características
          </Link>
          <Link href="#planes" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Planes
          </Link>
          <Link href="#contacto" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Contacto
          </Link>
        </div>

        <Button size="sm" className="font-mono">
          Comienza Gratis
        </Button>
      </div>
    </nav>
  )
}
