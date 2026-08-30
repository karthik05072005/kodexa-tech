import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { trackContact } from "@/lib/track";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO, { SITE_URL } from "@/components/SEO";
import { ServiceData, services } from "@/data/serviceData";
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

const ServicePage = ({ service }: { service: ServiceData }) => {
  const path = `/services/${service.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      serviceType: service.name,
      description: service.metaDescription,
      url: `${SITE_URL}${path}`,
      provider: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Kodexa Tech",
        url: SITE_URL,
        telephone: "+91-90355-21614",
        email: "karthik5kashyapks@gmail.com",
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
        { "@type": "City", name: "Bengaluru" },
        { "@type": "AdministrativeArea", name: "Karnataka" },
        { "@type": "Country", name: "India" },
      ],
      offers: {
        "@type": "Offer",
        url: `${SITE_URL}${path}`,
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "INR",
          description: "Project-based, milestone-billed. Free quote provided after requirements discussion.",
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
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
        { "@type": "ListItem", position: 3, name: service.name, item: `${SITE_URL}${path}` },
      ],
    },
  ];

  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO
        title={service.metaTitle}
        description={service.metaDescription}
        keywords={service.keywords}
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
              {service.heroTagline}
            </span>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {service.heroTitle} <span className="gradient-text">{service.heroHighlight}</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-10">
              {service.heroDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/919035521614"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact("whatsapp", `service-hero-${service.slug}`)}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-600 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Get a Free Quote <ArrowRight className="w-4 h-4" />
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
          {service.intro.map((paragraph, i) => (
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

      {/* Features */}
      <section className="section-padding relative">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-4xl font-bold text-center mb-14"
          >
            What We <span className="gradient-text">Deliver</span>
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {service.features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="glass-card p-8 rounded-2xl border border-white/10 group"
              >
                <CheckCircle2 className="w-8 h-8 text-purple-400 mb-4" />
                <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-purple-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-4xl font-bold text-center mb-14"
          >
            Our <span className="gradient-text">Process</span>
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl border border-white/10"
              >
                <div className="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold mb-4">
                  {index + 1}
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{item.step}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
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
              Serving Businesses Across <span className="gradient-text">India</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Headquartered in Bangalore, we deliver {service.name.toLowerCase()} services to clients
              across India and worldwide.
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

      {/* Pricing */}
      <section className="section-padding pt-0">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-4xl font-bold text-center mb-4"
          >
            Transparent <span className="gradient-text">Pricing</span>
          </motion.h2>
          <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-12">
            {service.name} projects start from{" "}
            <span className="text-foreground font-semibold">{service.pricing.startingFrom}</span>{" "}
            {service.pricing.startingLabel}. Final pricing is milestone-based and quoted free after
            we understand your requirements — no hidden costs.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {service.pricing.tiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-8 rounded-2xl border border-white/10 flex flex-col"
              >
                <h3 className="font-display text-lg font-semibold mb-2">{tier.name}</h3>
                <div className="gradient-text font-display text-2xl font-bold mb-4">
                  {tier.price}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{tier.description}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href="https://wa.me/919035521614"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContact("whatsapp", `service-pricing-${service.slug}`)}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-600 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </a>
            <p className="text-xs text-muted-foreground mt-4">
              Indicative starting prices in INR. Your exact quote depends on scope, features, and integrations.
            </p>
          </div>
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
            Frequently Asked <span className="gradient-text">Questions</span>
          </motion.h2>
          <p className="text-muted-foreground text-center mb-12">
            Everything you need to know about our {service.name.toLowerCase()} services in Bangalore
            and India.
          </p>
          <Accordion type="single" collapsible className="space-y-3">
            {service.faqs.map((faq, index) => (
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

      {/* Related services */}
      <section className="section-padding pt-0">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-10">
            Explore Our Other <span className="gradient-text">Services</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {otherServices.map((s) => (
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
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 relative z-10">
              Talk to our Bangalore team today. Get a free consultation and a transparent,
              milestone-based quote for your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <a
                href="https://wa.me/919035521614"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact("whatsapp", `service-cta-${service.slug}`)}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-600 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                WhatsApp Us <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:+919035521614"
                onClick={() => trackContact("phone", `service-cta-${service.slug}`)}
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

export default ServicePage;
