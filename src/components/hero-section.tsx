import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-profile');

  return (
    <section id="home" className="w-full py-20 md:py-32 lg:py-40">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 md:grid-cols-2 md:px-6">
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            Crafting Digital Experiences That Inspire
          </h1>
          <p className="max-w-[600px] text-muted-foreground md:text-xl">
            I&apos;m Krish Nagrecha, a passionate web developer and designer dedicated to building beautiful, functional, and user-centric websites.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <Button asChild size="lg">
              <Link href="#portfolio">View My Work</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="#faq">Contact Me</Link>
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              width={400}
              height={400}
              className="rounded-full object-cover aspect-square shadow-lg border-4 border-primary/20"
              data-ai-hint={heroImage.imageHint}
            />
          )}
        </div>
      </div>
    </section>
  );
}
