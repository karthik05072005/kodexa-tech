import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import SEO, { SITE_URL } from "@/components/SEO";
import { generalFaqs } from "@/data/serviceData";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: generalFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
    ],
  },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO
        title="Our Services | Web Development, Software, AI Automation & AI Agents in Bangalore | Kodexa Tech"
        description="Kodexa Tech offers web development, custom software development, AI automation, and AI agent development services in Bangalore and across India. Get a free consultation."
        keywords="IT services Bangalore, web development Bangalore, software development Bangalore, AI automation India, AI agents Bangalore, technology company Bangalore"
        canonicalPath="/services"
        jsonLd={jsonLd}
      />
      <Navbar />
      <div className="pt-20">
        <Services />
      </div>

      {/* General FAQ */}
      <section className="section-padding">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">
            Working With <span className="gradient-text">Kodexa Tech</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12">
            Common questions about pricing, process, support, and how we deliver projects in
            Bangalore and across India.
          </p>
          <Accordion type="single" collapsible className="space-y-3">
            {generalFaqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="glass-card border border-white/10 rounded-xl px-6 data-[state=open]:border-purple-500/30"
              >
                <AccordionTrigger className="text-left font-medium hover:text-purple-400 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
