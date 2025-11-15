import { CodeXml, PenTool, Rocket } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const services = [
  {
    icon: CodeXml,
    title: 'Web Development',
    description: 'Building responsive, high-performance websites from the ground up with modern technologies and clean code.',
  },
  {
    icon: PenTool,
    title: 'UI/UX Design',
    description: 'Creating intuitive and visually appealing user interfaces that provide a delightful user experience.',
  },
  {
    icon: Rocket,
    title: 'SEO Optimization',
    description: 'Improving your site’s visibility on search engines to attract more organic traffic and grow your audience.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="w-full bg-secondary py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">My Services</h2>
          <p className="mt-4 max-w-[700px] mx-auto text-muted-foreground md:text-xl">
            From design to deployment, I offer a complete range of services to bring your digital vision to life.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col items-center text-center p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <CardHeader className="items-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <service.icon className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
