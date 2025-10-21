import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { projects } from "@/lib/data";

export default function ProjectsSection() {
  return (
    <section id="projects" className="flex min-h-screen w-full items-center justify-center bg-secondary/30 py-24 px-4">
      <div className="container mx-auto max-w-7xl">
        <h2 className="mb-12 text-center text-4xl font-bold text-primary">Projects</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <Card key={index} className="transform-gpu transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/20">
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription className="pt-2">{project.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
