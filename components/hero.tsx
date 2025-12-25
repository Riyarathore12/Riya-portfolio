import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 border-b border-border relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-chart-2/5 pointer-events-none" />
      <div className="absolute top-20 right-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-primary/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl w-full relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Profile Photo */}
          <div className="flex-shrink-0">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 ring-4 ring-primary/20">
              <Image src="/profile.png" alt="Riya Rathore" fill className="object-cover" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 flex-1">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance bg-gradient-to-r from-primary via-accent to-chart-2 bg-clip-text text-transparent">
                Riya Rathore
              </h1>
              <p className="text-xl md:text-2xl font-medium bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                Integrated M.Tech Student
              </p>
            </div>

            <div className="space-y-6 max-w-2xl">
              <p className="text-lg md:text-xl leading-relaxed text-foreground/90">
                Hi, I'm Riya Rathore, an Integrated M.Tech student at VIT Bhopal specializing in Data Structures, SQL,
                and Python-based projects.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                I build accessible, data-driven solutions that combine thoughtful design with robust engineering. My
                work focuses on creating meaningful experiences through web development, data analytics, and intelligent
                systems.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30"
              >
                <Link href="#projects">View Projects</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
              >
                <Link href="#contact">Get in Touch</Link>
              </Button>
            </div>

            <div className="flex gap-4 pt-4">
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-lg"
              >
                <Github className="w-6 h-6" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors p-2 hover:bg-accent/10 rounded-lg"
              >
                <Linkedin className="w-6 h-6" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link
                href="mailto:riya@example.com"
                className="text-muted-foreground hover:text-chart-2 transition-colors p-2 hover:bg-chart-2/10 rounded-lg"
              >
                <Mail className="w-6 h-6" />
                <span className="sr-only">Email</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
