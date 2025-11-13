import { Users, Trophy, GraduationCap, Building2 } from "lucide-react"

export function CommunitySection() {
  const stats = [
    {
      icon: Users,
      value: "10,000+",
      label: "Estudiantes activos",
    },
    {
      icon: Trophy,
      value: "500+",
      label: "Torneos realizados",
    },
    {
      icon: GraduationCap,
      value: "50+",
      label: "Universidades aliadas",
    },
    {
      icon: Building2,
      value: "100+",
      label: "Empresas confían en nosotros",
    },
  ]

  return (
    <section className="border-t border-border bg-card/30 px-4 py-20 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-sans text-4xl font-bold text-foreground md:text-5xl">Comunidad y Crecimiento</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Únete a una comunidad global de profesionales en ciberseguridad
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-lg bg-primary/10 p-4">
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
              <div className="mb-2 font-mono text-3xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-8">
            <h3 className="mb-4 font-sans text-2xl font-bold text-foreground">Foros y Colaboración</h3>
            <p className="text-muted-foreground">
              Conecta con otros estudiantes, comparte conocimientos y resuelve desafíos juntos. Nuestra comunidad está
              siempre lista para ayudar.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-8">
            <h3 className="mb-4 font-sans text-2xl font-bold text-foreground">Alianzas Educativas</h3>
            <p className="text-muted-foreground">
              Trabajamos con universidades y empresas líderes para ofrecer contenido actualizado y oportunidades de
              carrera.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
