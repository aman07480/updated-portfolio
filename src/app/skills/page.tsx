import Header from "@/components/common/header";
import SkillsSection from "@/components/sections/skills";

export default function SkillsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="pt-24">
        <SkillsSection />
      </main>
    </div>
  );
}
