import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="border-t border-border px-4 py-20 md:py-32">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="mb-6 font-sans text-4xl font-bold text-foreground md:text-5xl lg:text-6xl text-balance">
          Únete a la próxima generación de expertos en <span className="text-primary">ciberseguridad</span>
        </h2>
        <p className="mb-10 text-xl text-muted-foreground md:text-2xl text-pretty">
          Comienza hoy y entrena como un hacker, protege como un profesional.
        </p>
        <Button size="lg" className="gap-2 font-mono text-lg px-8 py-6">
          Empieza Gratis
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    </section>
  )
}
