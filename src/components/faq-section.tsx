import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What services do you offer?',
    answer: 'I offer a range of services including custom web development, UI/UX design, and SEO optimization to help your business grow online.',
  },
  {
    question: 'How long does it take to build a website?',
    answer: 'The timeline for a website project varies depending on its complexity. A simple brochure site might take 2-4 weeks, while a more complex web application could take several months. We will establish a clear timeline during our initial consultation.',
  },
  {
    question: 'What is your development process like?',
    answer: 'My process is collaborative and transparent. It starts with discovery and strategy, moves to design and UX, then development and testing, and finally, launch and ongoing support. I keep you involved at every stage.',
  },
  {
    question: 'Do you provide website maintenance?',
    answer: 'Yes, I offer various maintenance packages to ensure your website remains up-to-date, secure, and performs optimally after launch. We can discuss a plan that fits your needs.',
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="w-full py-20 md:py-32 bg-secondary">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Frequently Asked Questions</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Here are some common questions I get. If you have others, feel free to reach out.
          </p>
        </div>
        <div className="mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-medium text-left hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
