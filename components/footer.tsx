import Link from "next/link"
import { Shield, Github, Linkedin, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-border bg-card/30 px-4 py-12">
      <div className="container mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-mono text-xl font-bold text-foreground">ZeroLab</span>
            </Link>
            <p className="mb-4 text-sm text-muted-foreground">
              Plataforma SaaS para el aprendizaje práctico de ciberseguridad. Entrena como un hacker, protege como un
              profesional.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://github.com"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link
                href="https://linkedin.com"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="https://twitter.com"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-sans text-sm font-bold text-foreground">Producto</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#caracteristicas"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Características
                </Link>
              </li>
              <li>
                <Link href="#planes" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Precios
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Documentación
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-sans text-sm font-bold text-foreground">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Términos
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ZeroLab. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
