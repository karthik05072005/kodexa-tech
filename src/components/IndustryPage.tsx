import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, AlertCircle, MapPin } from "lucide-react";
import { trackContact } from "@/lib/track";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO, { SITE_URL } from "@/components/SEO";
import { IndustryData } from "@/data/industryData";
import { services } from "@/data/serviceData";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const cities = [
  "Bangalore (Bengaluru)",
  "Mumbai",
  "Delhi NCR",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Kolkata",
  "Ahmedabad",
  "Jaipur",
  "Kochi",
  "Mysore",
];

const IndustryPage = ({ industry }: { industry: IndustryData }) => {
  const path = `/industries/${industry.slug}`;
  const relatedServices = services.filter((s) =>
    industry.relatedServiceSlugs.includes(s.slug)
  );

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${industry.industry} Software & AI Solutions`,
      serviceType: `Software and AI solutions for ${industry.industry}`,
      description: industry.metaDescription,
      url: `${SITE_URL}${path}`,
      provider: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Kodexa Tech",
        url: SITE_URL,
        telephone: "+91-90355-21614",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          postalCode: "560041",
          addressCountry: "IN",
        },
      },
      areaServed: [
        { "@type": "City", name: "Bangalore" },
        { "@type": "Country", name: "India" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: industry.faqs.map((faq) => ({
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
        { "@type": "ListItem", position: 2, name: "Industries", item: `${SITE_URL}/#industries` },
        { "@type": "ListItem", position: 3, name: industry.industry, item: `${SITE_URL}${path}` },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO
        title={industry.metaTitle}
        description={industry.metaDescription}
        keywords={industry.keywords}
        canonicalPath={path}
        jsonLd={jsonLd}
      />
      <Navbar />

      <main>
      {/* Hero */}
      <section className="relative pt-36 pb-20 section-padding">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute w-[700px] h-[700px] -top-40 left-1/2 -translate-x-1/2"
            style={{
              background: "radial-gradient(circle, rgba(122,92,255,0.15), transparent 70%)",
              filter: "blur(90px)",
            }}
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full glass-card text-sm text-muted-foreground mb-6">
              {industry.heroTagline}
            </span>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {industry.h1} <span className="gradient-text">{industry.heroHighlight}</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-10">
              {industry.heroDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/919035521614"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact("whatsapp", `industry-hero-${industry.slug}`)}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-600 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Get a Free Consultation <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 glass-card border border-white/10 text-foreground font-semibold rounded-lg hover:border-purple-500/50 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding pt-0">
        <div className="container mx-auto px-6 max-w-4xl">
          {industry.intro.map((paragraph, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-muted-foreground text-lg leading-relaxed mb-6"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </section>

      {/* Challenges */}
      <section className="section-padding">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-4xl font-bold text-center mb-14"
          >
            Challenges {industry.industry} Businesses{" "}
            <span className="gradient-text">Face</span>
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {industry.challenges.map((challenge, index) => (
              <motion.div
                key={challenge.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex items-start gap-4 glass-card p-6 rounded-2xl border border-white/10"
              >
                <AlertCircle className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-lg font-semibold mb-2">{challenge.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {challenge.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="section-padding pt-0">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-4xl font-bold text-center mb-4"
          >
            What We <span className="gradient-text">Build for {industry.industry}</span>
          </motion.h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-14">
            Practical software and AI, tailored to how {industry.industry.toLowerCase()} actually
            works in Bangalore and across India.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {industry.solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-card p-8 rounded-2xl border border-white/10 group"
              >
                <CheckCircle2 className="w-8 h-8 text-purple-400 mb-4" />
                <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-purple-400 transition-colors duration-300">
                  {solution.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{solution.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="section-padding">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl border border-purple-500/20 p-10 md:p-14"
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">
              The <span className="gradient-text">Result</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {industry.outcomes.map((outcome) => (
                <div key={outcome} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{outcome}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Areas served */}
      <section className="section-padding pt-0">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Serving {industry.industry} Across <span className="gradient-text">India</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Based in Bangalore, we work with {industry.industry.toLowerCase()}{" "}
              businesses across Bengaluru, India, and beyond.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {cities.map((city) => (
                <span
                  key={city}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card border border-white/10 text-sm text-muted-foreground"
                >
                  <MapPin className="w-3.5 h-3.5 text-purple-400" /> {city}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-4xl font-bold text-center mb-4"
          >
            {industry.industry} — Frequently Asked{" "}
            <span className="gradient-text">Questions</span>
          </motion.h2>
          <p className="text-muted-foreground text-center mb-12">
            Common questions from {industry.industry.toLowerCase()} businesses in Bangalore and
            India.
          </p>
          <Accordion type="single" collapsible className="space-y-3">
            {industry.faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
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

      {/* Related services */}
      <section className="section-padding pt-0">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-10">
            Services for <span className="gradient-text">{industry.industry}</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {relatedServices.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="glass-card p-6 rounded-2xl border border-white/10 hover:border-purple-500/40 transition-all duration-300 group"
              >
                <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-purple-400 transition-colors">
                  {s.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  {s.heroTagline}
                </p>
                <span className="inline-flex items-center gap-1 text-purple-400 text-sm font-medium">
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding pt-0">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl border border-purple-500/20 p-10 md:p-16 text-center relative overflow-hidden"
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(circle at center, rgba(122,92,255,0.12), transparent 70%)",
              }}
            />
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 relative z-10">
              Let's Solve It for Your {industry.industry} Business
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 relative z-10">
              Get a free consultation and a transparent, milestone-based quote from our Bangalore
              team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <a
                href="https://wa.me/919035521614"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact("whatsapp", `industry-cta-${industry.slug}`)}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-600 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                WhatsApp Us <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:+919035521614"
                onClick={() => trackContact("phone", `industry-cta-${industry.slug}`)}
                className="inline-flex items-center justify-center px-8 py-4 glass-card border border-white/10 text-foreground font-semibold rounded-lg hover:border-purple-500/50 transition-all duration-300"
              >
                Call +91 90355 21614
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
};

export default IndustryPage;
