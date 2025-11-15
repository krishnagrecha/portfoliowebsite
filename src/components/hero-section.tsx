import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section id="home" className="w-full py-20 md:py-32 lg:py-40">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="space-y-6 text-center">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            Crafting Digital Experiences That Inspire
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
            I&apos;m Krish Nagrecha, a passionate web developer and designer dedicated to building beautiful, functional, and user-centric websites.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link href="#portfolio">View My Work</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="#contact">Contact Me</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
