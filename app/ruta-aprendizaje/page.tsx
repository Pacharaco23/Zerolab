import type React from "react"
import { Shield, Target, Sword, Cloud, Award, CheckCircle2, Terminal, Code, Database } from "lucide-react"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function RutaAprendizaje() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b border-border">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Ruta de Aprendizaje en <span className="text-primary">Ciberseguridad</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Un camino estructurado desde principiante hasta experto. Aprende practicando en entornos reales y seguros.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" />
                <span>5 Niveles Progresivos</span>
              </div>
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-primary" />
                <span>Laboratorios Prácticos</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                <span>Certificación ZeroLab</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="space-y-12">
            {/* Level 1 */}
            <LevelCard
              level={1}
              title="Fundamentos de Ciberseguridad"
              description="Construye una base sólida en conceptos esenciales de seguridad informática"
              icon={<Shield className="w-8 h-8" />}
              color="cyan"
              modules={[
                {
                  name: "Introducción a la Ciberseguridad",
                  description: "Conceptos básicos, tipos de amenazas, CIA triad, y panorama actual de la seguridad",
                },
                {
                  name: "Redes y Protocolos",
                  description: "TCP/IP, DNS, HTTP/HTTPS, modelo OSI y fundamentos de networking",
                },
                {
                  name: "Sistemas Operativos",
                  description: "Linux, Windows, línea de comandos, permisos y gestión de usuarios",
                },
                {
                  name: "Criptografía Básica",
                  description: "Cifrado simétrico/asimétrico, hashing, certificados digitales",
                },
              ]}
              objectives={[
                "Comprender los principios fundamentales de la seguridad informática",
                "Dominar la línea de comandos en Linux y Windows",
                "Identificar tipos de amenazas y vectores de ataque comunes",
                "Aplicar buenas prácticas de seguridad básica",
              ]}
              labs={[
                "Configuración de entorno Linux para pentesting",
                "Análisis de tráfico de red con Wireshark",
                "Implementación de cifrado básico",
                "Hardening de sistemas operativos",
              ]}
              tools={["Kali Linux", "Wireshark", "VirtualBox", "OpenSSL", "Nmap"]}
              certification="Certificado: Fundamentos ZeroLab"
            />

            {/* Level 2 */}
            <LevelCard
              level={2}
              title="Ciberseguridad Defensiva (Blue Team)"
              description="Aprende a proteger, detectar y responder ante amenazas de seguridad"
              icon={<Shield className="w-8 h-8" />}
              color="blue"
              modules={[
                {
                  name: "Monitoreo y Análisis de Logs",
                  description: "SIEM, correlación de eventos, detección de anomalías",
                },
                {
                  name: "Análisis Forense Digital",
                  description: "Recolección de evidencia, análisis de memoria, forense de disco",
                },
                {
                  name: "Detección de Intrusos (IDS/IPS)",
                  description: "Snort, Suricata, reglas de detección, análisis de alertas",
                },
                {
                  name: "Gestión de Incidentes",
                  description: "Respuesta a incidentes, contención, erradicación y recuperación",
                },
              ]}
              objectives={[
                "Implementar sistemas de monitoreo y detección efectivos",
                "Realizar análisis forense de sistemas comprometidos",
                "Responder adecuadamente ante incidentes de seguridad",
                "Crear y mantener un SOC (Security Operations Center)",
              ]}
              labs={[
                "Configuración de SIEM con Splunk/ELK",
                "Análisis forense de malware",
                "Simulación de respuesta a incidentes",
                "Implementación de IDS/IPS",
              ]}
              tools={["Splunk", "ELK Stack", "Snort", "Autopsy", "Volatility", "TheHive"]}
              certification="Certificado: Blue Team Defender"
            />

            {/* Level 3 */}
            <LevelCard
              level={3}
              title="Ciberseguridad Ofensiva (Red Team)"
              description="Domina técnicas de ethical hacking y pentesting profesional"
              icon={<Sword className="w-8 h-8" />}
              color="red"
              modules={[
                {
                  name: "Reconocimiento y Enumeración",
                  description: "OSINT, escaneo de redes, enumeración de servicios",
                },
                {
                  name: "Explotación de Vulnerabilidades",
                  description: "Metasploit, exploits, buffer overflow, inyecciones SQL",
                },
                {
                  name: "Post-Explotación",
                  description: "Escalada de privilegios, persistencia, movimiento lateral",
                },
                {
                  name: "Seguridad en Aplicaciones Web",
                  description: "OWASP Top 10, XSS, CSRF, inyecciones, autenticación",
                },
              ]}
              objectives={[
                "Realizar pentesting completo de infraestructuras",
                "Explotar vulnerabilidades de forma ética y controlada",
                "Documentar hallazgos y crear reportes profesionales",
                "Comprender la mentalidad del atacante para mejor defensa",
              ]}
              labs={[
                "Pentesting de red corporativa simulada",
                "Explotación de aplicaciones web vulnerables",
                "Escalada de privilegios en Windows/Linux",
                "Desarrollo de exploits personalizados",
              ]}
              tools={["Metasploit", "Burp Suite", "Nmap", "SQLmap", "Cobalt Strike", "BloodHound"]}
              certification="Certificado: Ethical Hacker ZeroLab"
            />

            {/* Level 4 */}
            <LevelCard
              level={4}
              title="Seguridad Avanzada y DevSecOps"
              description="Integra seguridad en el ciclo de desarrollo y operaciones"
              icon={<Cloud className="w-8 h-8" />}
              color="purple"
              modules={[
                {
                  name: "Seguridad en la Nube",
                  description: "AWS/Azure/GCP security, IAM, configuración segura, compliance",
                },
                {
                  name: "DevSecOps y CI/CD Security",
                  description: "Integración de seguridad en pipelines, SAST, DAST, SCA",
                },
                {
                  name: "Seguridad en Contenedores",
                  description: "Docker, Kubernetes, seguridad de imágenes, runtime protection",
                },
                {
                  name: "Automatización de Seguridad",
                  description: "Scripts de seguridad, IaC security, automatización de respuesta",
                },
              ]}
              objectives={[
                "Implementar seguridad en arquitecturas cloud-native",
                "Automatizar pruebas de seguridad en CI/CD",
                "Asegurar contenedores y orquestadores",
                "Desarrollar herramientas de seguridad personalizadas",
              ]}
              labs={[
                "Auditoría de seguridad en AWS/Azure",
                "Implementación de pipeline DevSecOps",
                "Hardening de clusters Kubernetes",
                "Desarrollo de herramientas de automatización",
              ]}
              tools={["Terraform", "Ansible", "Docker", "Kubernetes", "SonarQube", "Trivy", "Falco"]}
              certification="Certificado: DevSecOps Engineer"
            />

            {/* Level 5 */}
            <LevelCard
              level={5}
              title="Especialización y Certificación ZeroLab"
              description="Proyecto final integrador y simulación Red vs Blue Team"
              icon={<Award className="w-8 h-8" />}
              color="gold"
              modules={[
                {
                  name: "Proyecto Final Integrador",
                  description: "Diseño e implementación de infraestructura segura completa",
                },
                {
                  name: "Simulación Red vs Blue Team",
                  description: "Ejercicio práctico de ataque y defensa en tiempo real",
                },
                {
                  name: "Threat Hunting Avanzado",
                  description: "Búsqueda proactiva de amenazas, análisis de TTPs",
                },
                {
                  name: "Liderazgo en Ciberseguridad",
                  description: "Gestión de equipos, comunicación con stakeholders, estrategia",
                },
              ]}
              objectives={[
                "Demostrar dominio completo de habilidades ofensivas y defensivas",
                "Liderar proyectos de seguridad complejos",
                "Tomar decisiones estratégicas de seguridad",
                "Obtener la certificación profesional ZeroLab",
              ]}
              labs={[
                "Proyecto final: Infraestructura empresarial completa",
                "Simulación Red Team vs Blue Team (48 horas)",
                "Threat hunting en entorno comprometido",
                "Presentación ejecutiva de estrategia de seguridad",
              ]}
              tools={["Todas las herramientas anteriores", "MITRE ATT&CK", "Threat Intelligence Platforms"]}
              certification="Certificación Profesional ZeroLab Master"
            />
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <Card className="p-12 bg-primary/5 border-primary/20">
              <h2 className="text-3xl font-bold mb-4">¿Listo para comenzar tu viaje?</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Únete a ZeroLab y comienza a desarrollar las habilidades que las empresas buscan. Aprende haciendo,
                certifícate y destaca en el mundo de la ciberseguridad.
              </p>
              <div className="flex gap-4 justify-center">
                <Link
                  href="/"
                  className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Comenzar Ahora
                </Link>
                <Link
                  href="/"
                  className="px-8 py-3 border border-border rounded-lg font-semibold hover:bg-accent transition-colors"
                >
                  Ver Planes
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

interface LevelCardProps {
  level: number
  title: string
  description: string
  icon: React.ReactNode
  color: string
  modules: { name: string; description: string }[]
  objectives: string[]
  labs: string[]
  tools: string[]
  certification: string
}

function LevelCard({
  level,
  title,
  description,
  icon,
  color,
  modules,
  objectives,
  labs,
  tools,
  certification,
}: LevelCardProps) {
  const colorClasses = {
    cyan: "border-cyan-500/30 bg-cyan-500/5",
    blue: "border-blue-500/30 bg-blue-500/5",
    red: "border-red-500/30 bg-red-500/5",
    purple: "border-purple-500/30 bg-purple-500/5",
    gold: "border-yellow-500/30 bg-yellow-500/5",
  }

  const iconColorClasses = {
    cyan: "text-cyan-500",
    blue: "text-blue-500",
    red: "text-red-500",
    purple: "text-purple-500",
    gold: "text-yellow-500",
  }

  return (
    <Card className={`p-8 ${colorClasses[color as keyof typeof colorClasses]} border-2`}>
      <div className="flex items-start gap-6 mb-6">
        <div className={`p-4 rounded-xl bg-background/50 ${iconColorClasses[color as keyof typeof iconColorClasses]}`}>
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm font-semibold text-muted-foreground">NIVEL {level}</span>
          </div>
          <h3 className="text-3xl font-bold mb-2">{title}</h3>
          <p className="text-muted-foreground text-lg">{description}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Modules */}
        <div>
          <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Code className="w-5 h-5" />
            Módulos Temáticos
          </h4>
          <div className="space-y-3">
            {modules.map((module, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-background/50 border border-border">
                <div className="font-medium mb-1">{module.name}</div>
                <div className="text-sm text-muted-foreground">{module.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Objectives */}
        <div>
          <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Target className="w-5 h-5" />
            Objetivos de Aprendizaje
          </h4>
          <ul className="space-y-2">
            {objectives.map((objective, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2
                  className={`w-5 h-5 mt-0.5 flex-shrink-0 ${iconColorClasses[color as keyof typeof iconColorClasses]}`}
                />
                <span className="text-sm">{objective}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Labs */}
        <div>
          <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Terminal className="w-5 h-5" />
            Laboratorios Prácticos
          </h4>
          <ul className="space-y-2">
            {labs.map((lab, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <div
                  className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${iconColorClasses[color as keyof typeof iconColorClasses]}`}
                />
                <span className="text-sm">{lab}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tools */}
        <div>
          <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Database className="w-5 h-5" />
            Herramientas
          </h4>
          <div className="flex flex-wrap gap-2 mb-4">
            {tools.map((tool, idx) => (
              <span key={idx} className="px-3 py-1 rounded-full bg-background/50 border border-border text-sm">
                {tool}
              </span>
            ))}
          </div>
          <div
            className={`p-3 rounded-lg bg-background/50 border-2 ${colorClasses[color as keyof typeof colorClasses]} flex items-center gap-2`}
          >
            <Award className={`w-5 h-5 ${iconColorClasses[color as keyof typeof iconColorClasses]}`} />
            <span className="font-semibold text-sm">{certification}</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
