'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    id: 'testimonial-1',
    name: 'Sarah Johnson',
    title: 'CEO, Innovate Inc.',
    quote: 'Working with Krish was a game-changer. His attention to detail and creative vision transformed our online presence. We couldn’t be happier with the results!',
    imageHint: 'professional woman',
  },
  {
    id: 'testimonial-2',
    name: 'Michael Chen',
    title: 'Founder, TechStart',
    quote: 'Krish is a true professional. He delivered our project on time and exceeded our expectations. His technical skills are top-notch, and he is a pleasure to collaborate with.',
    imageHint: 'man smiling',
  },
  {
    id: 'testimonial-3',
    name: 'Emily Davis',
    title: 'Marketing Director, Creative Co.',
    quote: 'The new website is not only beautiful but also incredibly functional. Our user engagement has skyrocketed since the launch. I highly recommend Krish for any web development project.',
    imageHint: 'woman portrait',
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">What My Clients Say</h2>
          <p className="mt-4 max-w-[700px] mx-auto text-muted-foreground md:text-xl">
            I pride myself on building strong relationships and delivering outstanding results.
          </p>
        </div>
        <div className="mt-12">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => {
                const testimonialImage = PlaceHolderImages.find((img) => img.id === testimonial.id);
                return (
                  <CarouselItem key={testimonial.id}>
                    <div className="p-1">
                      <Card>
                        <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                          <p className="text-lg md:text-xl italic">&ldquo;{testimonial.quote}&rdquo;</p>
                          <div className="mt-6 flex items-center gap-4">
                            <Avatar>
                              {testimonialImage && <AvatarImage src={testimonialImage.imageUrl} alt={testimonial.name} data-ai-hint={testimonial.imageHint}/>}
                              <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold">{testimonial.name}</p>
                              <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
