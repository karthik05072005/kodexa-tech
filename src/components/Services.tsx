import { motion } from "framer-motion";
import {
  Brain,
  Cog,
  Code2,
  Cloud,
  BarChart3,
  Smartphone,
} from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Intelligent systems that learn, adapt, and evolve with your business needs.",
  },
  {
    icon: Cog,
    title: "Intelligent Automation",
    description: "Streamline operations with smart automation that reduces costs and errors.",
  },
  {
    icon: Code2,
    title: "Custom Software",
    description: "Bespoke software solutions tailored to your unique business requirements.",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description: "Scalable, secure cloud solutions that grow with your enterprise.",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Transform raw data into actionable insights and strategic advantage.",
  },
  {
    icon: Smartphone,
    title: "Digital Platforms",
    description: "Next-gen web and mobile platforms built for performance and scale.",
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent pointer-events-none" />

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
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">
            What We <span className="gradient-text">Build</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card-hover p-8 rounded-2xl group cursor-pointer"
            >
              <div className="service-icon group-hover:shadow-glow-sm transition-shadow duration-500">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3 group-hover:gradient-text transition-all duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
