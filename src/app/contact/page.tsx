import Header from "@/components/common/header";
import ContactSection from "@/components/sections/contact";

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="pt-24">
        <ContactSection />
      </main>
    </div>
  );
}
