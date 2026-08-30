import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Cog,
  Code2,
  Cloud,
  BarChart3,
  Globe,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "High-performance, SEO-optimized websites, ecommerce stores, and web apps built with React and Next.js — for businesses in Bangalore and across India.",
    href: "/services/web-development-bangalore",
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "Scalable business software, ERPs, CRMs, and SaaS platforms tailored to your unique business requirements.",
    href: "/services/custom-software-development-bangalore",
  },
  {
    icon: Cog,
    title: "AI Automation",
    description: "Automate WhatsApp, customer support, lead qualification, reports, and workflows with AI that works 24/7.",
    href: "/services/ai-automation-bangalore",
  },
  {
    icon: Bot,
    title: "AI Agents",
    description: "Autonomous AI agents that handle support, sales, voice calls, and multi-step workflows — trained on your business data.",
    href: "/services/ai-agents-bangalore",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description: "Scalable, secure cloud solutions that grow with your enterprise.",
    href: "/contact",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Transform raw data into actionable insights and strategic advantage.",
    href: "/contact",
  },
];

const Services = () => {
  return (
    <section id="services" className="services-section section-padding relative">
      {/* Animated Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[600px] h-[600px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div 
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle, rgba(122,92,255,0.12), transparent 70%)",
              filter: "blur(80px)",
              animation: "floatBg 20s ease-in-out infinite alternate"
            }}
          />
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm text-muted-foreground mb-6">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            What We <span className="gradient-text">Build</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We design and deliver intelligent systems, scalable platforms, and automation solutions that power modern digital businesses.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                to={service.href}
                className="service-card glass-card p-8 rounded-2xl group cursor-pointer border border-white/10 block h-full"
              >
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-purple-500/10 border border-purple-500/20">
                    <service.icon className="w-8 h-8 text-purple-400" />
                  </div>
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-purple-400 transition-all duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1 text-purple-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
