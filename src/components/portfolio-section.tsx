'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const portfolioProjects = [
  {
    id: 'portfolio-1',
    title: 'E-commerce Platform',
    category: 'Web App',
    description: 'A full-stack e-commerce solution with a modern UI and robust backend.',
    imageHint: 'website screenshot',
  },
  {
    id: 'portfolio-2',
    title: 'Mobile Banking App',
    category: 'UI/UX',
    description: 'A sleek and intuitive user interface design for a next-gen mobile banking application.',
    imageHint: 'app interface',
  },
  {
    id: 'portfolio-3',
    title: 'SaaS Dashboard',
    category: 'Web App',
    description: 'A data-rich dashboard for a SaaS product, focusing on usability and data visualization.',
    imageHint: 'dashboard analytics',
  },
  {
    id: 'portfolio-4',
    title: 'Branding Redesign',
    category: 'UI/UX',
    description: 'A complete branding and visual identity overhaul for a technology startup.',
    imageHint: 'logo design',
  },
  {
    id: 'portfolio-5',
    title: 'Project Management Tool',
    category: 'Web App',
    description: 'A collaborative tool to help teams manage tasks and projects efficiently.',
    imageHint: 'project management',
  },
  {
    id: 'portfolio-6',
    title: 'Travel App Concept',
    category: 'UI/UX',
    description: 'A user-centric design concept for a mobile app that simplifies travel planning.',
    imageHint: 'travel app',
  },
];

const categories = ['All', 'Web App', 'UI/UX'];

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All' ? portfolioProjects : portfolioProjects.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">My Portfolio</h2>
          <p className="mt-4 max-w-[700px] mx-auto text-muted-foreground md:text-xl">
            A selection of my projects. Each one is a story of collaboration and creative problem-solving.
          </p>
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeFilter === category ? 'default' : 'ghost'}
              onClick={() => setActiveFilter(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const projectImage = PlaceHolderImages.find((img) => img.id === project.id);
            return (
              <Card key={project.id} className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105">
                {projectImage && (
                  <Image
                    src={projectImage.imageUrl}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full object-cover aspect-video"
                    data-ai-hint={project.imageHint}
                  />
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{project.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
