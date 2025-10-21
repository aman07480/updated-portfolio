import Image from "next/image";
import { about } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-image');

  return (
    <section id="about" className="flex min-h-screen w-full items-center justify-center bg-secondary/30 py-24 px-4">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="space-y-6 animate-fade-in-up">
          <h2 className="text-4xl font-bold text-primary">About Me</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {about.paragraph}
          </p>
        </div>
        <div className="flex justify-center animate-fade-in">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={600}
                height={400}
                className="rounded-lg shadow-2xl transition-transform duration-300 hover:scale-105"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
        </div>
      </div>
    </section>
  );
}
