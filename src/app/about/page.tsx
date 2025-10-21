import Header from "@/components/common/header";
import AboutSection from "@/components/sections/about";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="pt-24">
        <AboutSection />
      </main>
    </div>
  );
}
