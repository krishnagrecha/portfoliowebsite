import { Search, PenTool, CodeXml, Rocket } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const processSteps = [
  {
    icon: Search,
    title: '1. Discovery & Strategy',
    description: 'We start by understanding your goals, audience, and project requirements to build a solid strategic foundation.',
  },
  {
    icon: PenTool,
    title: '2. Design & UX',
    description: 'I create intuitive wireframes and beautiful mockups that focus on delivering a seamless user experience.',
  },
  {
    icon: CodeXml,
    title: '3. Development & Testing',
    description: 'Using modern technologies, I bring the designs to life with clean, efficient code and rigorously test for quality.',
  },
  {
    icon: Rocket,
    title: '4. Launch & Support',
    description: 'After a successful launch, I provide ongoing support and maintenance to ensure your site runs smoothly.',
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="w-full py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">My Development Process</h2>
          <p className="mt-4 max-w-[700px] mx-auto text-muted-foreground md:text-xl">
            A streamlined and collaborative approach to ensure your project is a success from start to finish.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <Card key={step.title} className="text-center border-2 border-transparent hover:border-primary transition-all duration-300">
              <CardHeader className="items-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <step.icon className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-lg">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
