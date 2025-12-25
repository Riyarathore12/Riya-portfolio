import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, BarChart, Globe } from "lucide-react"

const skillCategories = [
  {
    title: "Python Development",
    icon: Code,
    skills: ["Python", "Django", "Flask"],
    gradient: "from-chart-1 to-chart-1/70",
    bgColor: "bg-chart-1/10",
  },
  {
    title: "Database & Queries",
    icon: Database,
    skills: ["SQL", "Query Optimization", "Data Modeling"],
    gradient: "from-primary to-primary/70",
    bgColor: "bg-primary/10",
  },
  {
    title: "Data Analytics",
    icon: BarChart,
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
    gradient: "from-chart-2 to-chart-2/70",
    bgColor: "bg-chart-2/10",
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    gradient: "from-chart-3 to-chart-3/70",
    bgColor: "bg-chart-3/10",
  },
]

export function Skills() {
  return (
    <section id="skills" className="px-4 py-32 border-b border-border relative overflow-hidden">
      <div className="absolute top-40 right-10 w-96 h-96 bg-chart-1/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-chart-2/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">Skills & Technologies</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A comprehensive toolkit for building data-driven applications and analytical solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category) => {
              const Icon = category.icon
              return (
                <Card
                  key={category.title}
                  className="border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-xl ${category.bgColor} shadow-lg`}>
                          <Icon
                            className={`w-6 h-6 bg-gradient-to-br ${category.gradient} bg-clip-text text-transparent`}
                            style={{ WebkitTextFillColor: "transparent" }}
                          />
                        </div>
                        <h3 className="text-xl font-semibold">{category.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className={`px-3 py-1.5 text-sm font-medium ${category.bgColor} bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent rounded-lg border border-current/20`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="pt-8">
            <h3 className="text-lg font-medium mb-4">Additional Skills</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { skill: "Data Structures & Algorithms", color: "border-chart-4 text-chart-4 hover:bg-chart-4/10" },
                { skill: "Problem Solving", color: "border-primary text-primary hover:bg-primary/10" },
                { skill: "System Design", color: "border-accent text-accent hover:bg-accent/10" },
                { skill: "Technical Writing", color: "border-chart-5 text-chart-5 hover:bg-chart-5/10" },
              ].map(({ skill, color }) => (
                <span
                  key={skill}
                  className={`px-3 py-1.5 text-sm font-medium border-2 rounded-lg ${color} transition-colors`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
