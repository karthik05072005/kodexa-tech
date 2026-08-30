import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HeartPulse,
  Building2,
  ShoppingCart,
  UtensilsCrossed,
  GraduationCap,
  Factory,
  Landmark,
  Truck,
} from "lucide-react";

// Industry verticals = long-tail SEO ("[service] for [industry] in Bangalore")
// + internal links into the four service pages. Each card targets a real
// search cluster and routes link equity to the most relevant service.
const industries = [
  {
    icon: HeartPulse,
    name: "Healthcare & Clinics",
    description:
      "Appointment booking systems, patient WhatsApp automation, and clinic management software for hospitals and clinics in Bangalore.",
    href: "/industries/healthcare-bangalore",
  },
  {
    icon: Building2,
    name: "Real Estate",
    description:
      "Property websites, AI lead-qualification agents, and CRM automation that capture and follow up with buyers 24/7.",
    href: "/industries/real-estate-bangalore",
  },
  {
    icon: ShoppingCart,
    name: "Ecommerce & D2C",
    description:
      "High-converting ecommerce stores with Razorpay/UPI, order tracking, and WhatsApp order-update automation.",
    href: "/industries/ecommerce-bangalore",
  },
  {
    icon: UtensilsCrossed,
    name: "Restaurants & Cafés",
    description:
      "Menu websites, online ordering, table booking, and WhatsApp bots that take orders and answer customers instantly.",
    href: "/industries/restaurants-bangalore",
  },
  {
    icon: GraduationCap,
    name: "Education & Coaching",
    description:
      "Course platforms, admission portals, and AI agents that answer student queries and qualify enquiries automatically.",
    href: "/industries/education-bangalore",
  },
  {
    icon: Factory,
    name: "Manufacturing & MSMEs",
    description:
      "Custom ERP, inventory, and production-tracking software that digitizes operations for Bangalore manufacturers.",
    href: "/industries/manufacturing-bangalore",
  },
  {
    icon: Landmark,
    name: "Finance & Fintech",
    description:
      "Secure SaaS platforms, dashboards, and AI agents for lending, accounting, and customer onboarding workflows.",
    href: "/industries/finance-fintech-bangalore",
  },
  {
    icon: Truck,
    name: "Logistics & Retail",
    description:
      "Order management, delivery tracking, and workflow automation that cut manual work and reduce errors.",
    href: "/industries/logistics-retail-bangalore",
  },
];

const IndustriesServed = () => {
  return (
    <section id="industries" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-600/8 rounded-full blur-[160px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 max-w-3xl mx-auto"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm text-muted-foreground mb-6">
            Industries We Serve
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
            Software & AI Built for{" "}
            <span className="gradient-text">Every Industry in Bangalore</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            From clinics in Bangalore to D2C brands shipping across India, Kodexa Tech builds
            websites, custom software, AI automation, and AI agents tailored to how your
            industry actually works.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
            >
              <Link
                to={industry.href}
                className="group block h-full glass-card p-6 rounded-2xl border border-white/10 hover:border-purple-500/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-500/30 flex items-center justify-center mb-4">
                  <industry.icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-purple-400 transition-colors">
                  {industry.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {industry.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-muted-foreground mt-10"
        >
          Don't see your industry?{" "}
          <a
            href="https://wa.me/919035521614?text=Hi%20Kodexa%20Tech%2C%20I%27d%20like%20a%20free%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 font-medium hover:underline"
          >
            Talk to us on WhatsApp
          </a>{" "}
          — we work with businesses across Bangalore and all of India.
        </motion.p>
      </div>
    </section>
  );
};

export default IndustriesServed;
