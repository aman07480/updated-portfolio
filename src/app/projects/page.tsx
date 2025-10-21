import Header from "@/components/common/header";
import ProjectsSection from "@/components/sections/projects";

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="pt-24">
        <ProjectsSection />
      </main>
    </div>
  );
}
