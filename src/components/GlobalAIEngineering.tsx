import { motion } from "framer-motion";
import { Globe, Zap, RefreshCw } from "lucide-react";

const GlobalAIEngineering = () => {
  const features = [
    {
      icon: Globe,
      title: "Global-Scale AI Systems",
      description: "Architectures designed to support distributed users, large datasets, and multi-region digital operations."
    },
    {
      icon: Zap,
      title: "Accelerated Deployment Frameworks",
      description: "Structured engineering processes that enable fast delivery without compromising reliability or system integrity."
    },
    {
      icon: RefreshCw,
      title: "Built for Continuous Evolution",
      description: "Intelligent systems designed to learn, adapt, and improve as business needs and environments change."
    }
  ];

  return (
    <section id="global-ai-engineering" className="section-padding relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-purple-900/10 to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-purple-600/8 rounded-full blur-[200px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16"
        >
          {/* Left Column - Main Heading */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Engineering Intelligence <br />
              <span className="gradient-text">Without Borders</span>
            </h2>
          </motion.div>

          {/* Right Column - Paragraph */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Kodexa Tech designs and deploys intelligent systems that operate reliably at scale across industries and digital environments. Our AI engineering approach ensures performance, adaptability, and long-term evolution for modern businesses.
            </p>
          </motion.div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-card p-6 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/20"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalAIEngineering;
