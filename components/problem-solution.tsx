import { XCircle, CheckCircle2 } from "lucide-react"

export function ProblemSolution() {
  return (
    <section className="border-t border-border px-4 py-20 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Problem */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-1 text-sm text-destructive">
              <XCircle className="h-4 w-4" />
              El Problema
            </div>
            <h2 className="font-sans text-3xl font-bold text-foreground md:text-4xl">
              Aprendizaje tradicional limitado
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <XCircle className="mt-1 h-5 w-5 flex-shrink-0 text-destructive" />
                <span className="text-muted-foreground">Cursos teóricos sin práctica real</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="mt-1 h-5 w-5 flex-shrink-0 text-destructive" />
                <span className="text-muted-foreground">Altos costos de certificaciones</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="mt-1 h-5 w-5 flex-shrink-0 text-destructive" />
                <span className="text-muted-foreground">Falta de entornos seguros para practicar</span>
              </li>
            </ul>
          </div>

          {/* Solution */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">
              <CheckCircle2 className="h-4 w-4" />
              La Solución
            </div>
            <h2 className="font-sans text-3xl font-bold text-foreground md:text-4xl">
              ZeroLab: Práctica real, accesible
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span className="text-muted-foreground">Laboratorios virtuales con escenarios reales</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span className="text-muted-foreground">Rutas de aprendizaje guiadas y adaptativas</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span className="text-muted-foreground">Certificaciones verificables y accesibles</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
