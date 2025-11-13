import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden px-4 pt-32 pb-20 md:pt-40 md:pb-32">
      {/* Background grid effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="container relative mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            Entrena como un hacker, protege como un profesional
          </div>

          <h1 className="mb-6 max-w-4xl font-sans text-5xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl text-balance">
            Aprende, practica y domina la <span className="text-primary">ciberseguridad</span>
          </h1>

          <p className="mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl text-pretty">
            ZeroLab te entrena como un hacker ético en entornos reales y seguros. Laboratorios virtuales, simulaciones
            de ataque y defensa, y rutas de aprendizaje guiadas.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <Button size="lg" className="gap-2 font-mono text-base">
              Comienza Gratis
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2 font-mono text-base bg-transparent">
              <Play className="h-4 w-4" />
              Ver Planes
            </Button>
          </div>

          {/* Tech illustration placeholder */}
          <div className="mt-16 w-full max-w-5xl">
            <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-card shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent" />
              <img
                src="/ciberseguridad.jpg"
                alt="ZeroLab Platform Interface"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
