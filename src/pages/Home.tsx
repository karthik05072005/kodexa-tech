import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import IndustriesServed from "@/components/IndustriesServed";
import GlobalAIEngineering from "@/components/GlobalAIEngineering";
import Footer from "@/components/Footer";
import SEO, { SITE_URL } from "@/components/SEO";
import { trackContact } from "@/lib/track";
import { homeFaqs } from "@/data/serviceData";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Home = () => {
  const homeJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: homeFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: "Kodexa Tech | Web Development, AI Automation & AI Agents Company in Bangalore, India",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", ".faq-answer"],
      },
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO
        title="Kodexa Tech | Web Development, AI Automation & AI Agents Company in Bangalore, India"
        description="Kodexa Tech is a Bangalore-based technology company building websites, custom software, AI automation systems, and AI agents for businesses across India. Get a free consultation."
        keywords="web development company Bangalore, AI automation Bangalore, AI agents India, custom software development Bangalore, website design India, software company Bangalore"
        canonicalPath="/"
        jsonLd={homeJsonLd}
      />
      <Navbar />
      <main>
      <Hero />
      <Stats />
      <Services />
      <WhyChooseUs />

      {/* Local SEO content */}
      <section className="section-padding pt-0">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
            Your Technology Partner in <span className="gradient-text">Bangalore & Across India</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-4">
            Based in Bangalore, Kodexa Tech helps startups, local businesses, and
            growing companies across Bangalore and India go digital — with modern websites,
            custom business software, AI-powered automation, and intelligent agents that work
            around the clock.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Whether you need a website that ranks on Google, a WhatsApp automation that never
            misses a lead, or an AI agent trained on your business data — our team designs,
            builds, and supports it end to end.
          </p>
        </div>
      </section>

      <IndustriesServed />
      <GlobalAIEngineering />

      {/* FAQ — brand, location & pricing (AEO) */}
      <section className="section-padding">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12">
            Quick answers about Kodexa Tech — what we do, where we're based, and how to get started.
          </p>
          <Accordion type="single" collapsible className="space-y-3">
            {homeFaqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`home-faq-${index}`}
                className="glass-card border border-white/10 rounded-xl px-6 data-[state=open]:border-purple-500/30"
              >
                <AccordionTrigger className="text-left font-medium hover:text-purple-400 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="faq-answer text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding">
        <div className="container mx-auto px-6">
          <div className="glass-card rounded-3xl border border-purple-500/20 p-10 md:p-16 text-center relative overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(circle at center, rgba(122,92,255,0.12), transparent 70%)",
              }}
            />
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 relative z-10">
              Let's Build Your Next <span className="gradient-text">Big Thing</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 relative z-10">
              Tell us what you need — a website, software, or AI automation. Get a free
              consultation and a clear, milestone-based quote within hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <a
                href="https://wa.me/919035521614?text=Hi%20Kodexa%20Tech%2C%20I%27d%20like%20a%20free%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact("whatsapp", "home-cta")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-600 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp Us Now
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 glass-card border border-white/10 text-foreground font-semibold rounded-lg hover:border-purple-500/50 transition-all duration-300"
              >
                Send Project Details <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
};

export default Home;
