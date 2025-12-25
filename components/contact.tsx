import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Github, Linkedin, Mail } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="px-4 py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-chart-1/5 pointer-events-none" />
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-chart-2/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance bg-gradient-to-r from-primary via-accent to-chart-1 bg-clip-text text-transparent">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or opportunities to contribute to your vision.
            </p>
          </div>

          <Card className="border-2 border-primary/20 shadow-2xl">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="grid gap-4">
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full justify-start gap-3 h-auto py-5 bg-gradient-to-r from-chart-1/10 to-chart-1/5 border-2 border-chart-1/30 hover:border-chart-1 hover:shadow-lg hover:shadow-chart-1/20 transition-all group"
                  >
                    <a href="https://mail.google.com/">
                      <Mail className="w-6 h-6 text-chart-1 group-hover:scale-110 transition-transform" />
                      <div className="text-left">
                        <div className="font-semibold text-foreground">Email</div>
                        <div className="text-sm text-muted-foreground">riyarathore1825@gmail.com</div>
                      </div>
                    </a>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full justify-start gap-3 h-auto py-5 bg-gradient-to-r from-primary/10 to-primary/5 border-2 border-primary/30 hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all group"
                  >
                    <a href="https://github.com/Riyarathore12" target="_blank" rel="noopener noreferrer">
                      <Github className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                      <div className="text-left">
                        <div className="font-semibold text-foreground">GitHub</div>
                        <div className="text-sm text-muted-foreground">View my repositories</div>
                      </div>
                    </a>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full justify-start gap-3 h-auto py-5 bg-gradient-to-r from-accent/10 to-accent/5 border-2 border-accent/30 hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all group"
                  >
                    <a href="https://www.linkedin.com/in/riya-rathore18/" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-6 h-6 text-accent group-hover:scale-110 transition-transform" />
                      <div className="text-left">
                        <div className="font-semibold text-foreground">LinkedIn</div>
                        <div className="text-sm text-muted-foreground">Connect with me</div>
                      </div>
                    </a>
                  </Button>
                </div>

                <div className="pt-6 border-t border-border text-center">
                  <p className="text-sm text-muted-foreground">Looking forward to hearing from you!</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
