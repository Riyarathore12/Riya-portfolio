import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const projects = [
  {
    title: "Universal Data Analytics Dashboard",
    description:
      "A Universal Data Analytics Dashboard built using Streamlit. Users can upload any CSV dataset and instantly generate insights including EDA summary, cleaning tools, interactive visualizations, and correlations.",
    tech: ["Python", "Streamlit", "Pandas", "Data Visualization"],
    image: "/data-analytics-dashboard.png",
    accentColor: "from-chart-4 to-chart-4/50",
    borderColor: "border-chart-4/30",
  },
  {
    title: "Speech-to-Text Converter",
    description:
      "A simple yet powerful Speech-to-Text Converter built with HTML, CSS, and JavaScript, using the browser's Web Speech API. Speak into your microphone and instantly see your words transcribed in real time.",
    tech: ["HTML", "CSS", "JavaScript", "Web Speech API"],
    image: "/speech-to-text-microphone-interface.jpg",
    accentColor: "from-chart-2 to-chart-2/50",
    borderColor: "border-chart-2/30",
  },
]

export function Projects() {
  return (
    <section id="projects" className="px-4 py-32 border-b border-border relative overflow-hidden">
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A selection of projects demonstrating expertise in Python development, data analytics, and accessible
              design.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <Card
                key={project.title}
                className={`border-2 ${project.borderColor} overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2`}
              >
                <div className="aspect-video overflow-hidden bg-muted relative">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.accentColor} opacity-0 group-hover:opacity-20 transition-opacity duration-300 z-10`}
                  />
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <CardHeader>
                  <CardTitle
                    className="text-xl group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text transition-all duration-300"
                    style={{ backgroundImage: `linear-gradient(to right, var(--color-chart-1), var(--color-primary))` }}
                  >
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={tech}
                        className={`px-3 py-1.5 text-xs font-medium bg-gradient-to-r ${project.accentColor} text-white rounded-lg shadow-sm`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
