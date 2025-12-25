import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, BookOpen, Award } from "lucide-react"

export function Education() {
  return (
    <section id="education" className="px-4 py-32 border-b border-border">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance bg-gradient-to-r from-primary via-accent to-chart-2 bg-clip-text text-transparent">
              Education
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">Academic background and achievements.</p>
          </div>

          <Card className="border-border bg-gradient-to-br from-card via-card to-muted/30 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-accent shadow-md">
                    <GraduationCap className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="text-2xl font-semibold">Integrated M.Tech</h3>
                    <p className="text-lg text-muted-foreground">VIT Bhopal</p>
                    <p className="text-base text-muted-foreground">
                      Pursuing advanced studies in Computer Science with specialization in Software Engineering and Data
                      Science.
                    </p>
                  </div>
                </div>

                <div className="pl-16 pt-6 border-t border-border">
                  <div className="flex items-start gap-3 mb-4">
                    <Award className="w-5 h-5 text-accent mt-0.5" />
                    <h4 className="text-lg font-medium">Academic Performance</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-8">
                    <div className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 border border-border">
                      <p className="text-sm text-muted-foreground mb-1">CGPA</p>
                      <p className="text-2xl font-bold text-primary">8.76</p>
                    </div>
                    <div className="p-4 rounded-lg bg-gradient-to-br from-accent/10 to-chart-2/10 border border-border">
                      <p className="text-sm text-muted-foreground mb-1">12th Grade</p>
                      <p className="text-2xl font-bold text-accent">94%</p>
                    </div>
                    <div className="p-4 rounded-lg bg-gradient-to-br from-chart-2/10 to-primary/10 border border-border">
                      <p className="text-sm text-muted-foreground mb-1">10th Grade</p>
                      <p className="text-2xl font-bold text-chart-2">97%</p>
                    </div>
                  </div>
                </div>

                <div className="pl-16 pt-6 border-t border-border">
                  <div className="flex items-start gap-3 mb-4">
                    <BookOpen className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <h4 className="text-lg font-medium">Relevant Coursework</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-8">
                    {[
                      "Data Structures & Algorithms",
                      "Database Management Systems",
                      "Python Programming",
                      "Data Analytics & Visualization",
                      "Web Technologies",
                      "Software Engineering",
                    ].map((course) => (
                      <div key={course} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-accent" />
                        <span className="text-base text-foreground/80">{course}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
