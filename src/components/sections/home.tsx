import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function HomeSection() {
  const profileImage = PlaceHolderImages.find(p => p.id === "profile-picture");

  return (
    <section id="home" className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden text-center">
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="select-none text-[12vw] font-black text-gray-100 opacity-50 dark:text-gray-800 md:text-[10vw]">
          Aman Tamboli
        </h1>
      </div>
      <div className="relative z-10 flex flex-col items-center">
        {profileImage && (
          <div className="mb-6 h-48 w-48 overflow-hidden rounded-full shadow-2xl ring-4 ring-accent/50 ring-offset-4 ring-offset-background md:h-64 md:w-64">
            <Image
              src={profileImage.imageUrl}
              alt={profileImage.description}
              width={256}
              height={256}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
              priority
              data-ai-hint={profileImage.imageHint}
            />
          </div>
        )}
        <h2 className="text-4xl font-bold text-primary md:text-6xl">Aman Tamboli</h2>
        <p className="mt-2 text-xl font-medium text-foreground md:text-2xl">Python Developer</p>
        <p className="mt-1 text-md text-muted-foreground md:text-lg">FutureBright IT Solutions Pvt. Ltd., Nashik</p>
        <Button asChild size="sm" className="mt-8">
          <a href="/Aman_Tamboli_CV.txt" download>
            <Download className="mr-2 h-4 w-4" />
            Download CV
          </a>
        </Button>
      </div>
    </section>
  );
}
