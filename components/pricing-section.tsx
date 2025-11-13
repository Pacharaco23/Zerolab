import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

export function PricingSection() {
  const plans = [
    {
      name: "Explorador",
      price: "Gratis",
      description: "Perfecto para comenzar tu viaje",
      features: [
        "Acceso a laboratorios básicos",
        "Tutoriales introductorios",
        "Comunidad de estudiantes",
        "Certificado de finalización",
      ],
      cta: "Comenzar",
      highlighted: false,
    },
    {
      name: "Profesional",
      price: "$20",
      period: "/mes",
      description: "Para profesionales serios",
      features: [
        "Acceso ilimitado a todos los laboratorios",
        "Rutas de aprendizaje avanzadas",
        "Simulaciones de ataque y defensa",
        "Certificaciones profesionales",
        "Soporte prioritario",
        "Torneos y competencias",
      ],
      cta: "Comenzar",
      highlighted: true,
    },
    {
      name: "Corporativo",
      price: "Personalizado",
      description: "Para equipos y organizaciones",
      features: [
        "Todo lo de Profesional",
        "Licencias para equipos",
        "Dashboard de administración",
        "Reportes de progreso",
        "Integración con LMS",
        "Soporte dedicado",
      ],
      cta: "Solicitar Demo",
      highlighted: false,
    },
  ]

  return (
    <section id="planes" className="border-t border-border px-4 py-20 md:py-32">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-sans text-4xl font-bold text-foreground md:text-5xl">Planes y Precios</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Elige el plan que mejor se adapte a tus necesidades
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative border-border bg-card transition-all ${
                plan.highlighted ? "border-primary shadow-lg shadow-primary/20 md:scale-105" : ""
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                    Más Popular
                  </span>
                </div>
              )}
              <CardHeader className="pb-8 pt-8">
                <CardTitle className="mb-2 text-2xl font-bold text-foreground">{plan.name}</CardTitle>
                <div className="mb-2 break-words">
                  <span
                    className={`font-mono font-bold text-foreground ${plan.price === "Personalizado" ? "text-3xl" : "text-4xl"}`}
                  >
                    {plan.price}
                  </span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="break-words text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full font-mono" variant={plan.highlighted ? "default" : "outline"}>
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
