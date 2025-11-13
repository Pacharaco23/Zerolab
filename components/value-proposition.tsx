import { FlaskConical, Brain, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function ValueProposition() {
  const features = [
    {
      icon: FlaskConical,
      title: "Laboratorios realistas",
      description:
        "Practica en entornos virtuales que simulan infraestructuras reales. Aprende haciendo, no solo leyendo.",
    },
    {
      icon: Brain,
      title: "Aprendizaje adaptativo",
      description:
        "Rutas personalizadas según tu nivel y objetivos. Avanza a tu ritmo con contenido que se ajusta a ti.",
    },
    {
      icon: Award,
      title: "Certificaciones verificables",
      description:
        "Obtén credenciales reconocidas por la industria. Demuestra tus habilidades con certificados verificables.",
    },
  ]

  return (
    <section id="caracteristicas" className="border-t border-border bg-card/30 px-4 py-20 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-sans text-4xl font-bold text-foreground md:text-5xl">Propuesta de Valor</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Todo lo que necesitas para convertirte en un experto en ciberseguridad
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="border-border bg-card transition-all hover:border-primary/50">
              <CardContent className="p-8">
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-3 font-sans text-xl font-bold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
