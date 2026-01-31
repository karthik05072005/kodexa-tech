import { motion } from "framer-motion";

const TrustStrip = () => {
  const logos = [
    "TechCorp",
    "InnovateLabs",
    "FutureScale",
    "DataDrive",
    "CloudPeak",
    "NeuralNet",
  ];

  return (
    <section className="relative py-12 trust-strip">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-8">
            Trusted by innovative startups and forward-thinking enterprises
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {logos.map((logo, index) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-foreground/30 hover:text-foreground/60 transition-colors duration-300"
              >
                <span className="font-display font-bold text-lg md:text-xl tracking-wide">
                  {logo}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustStrip;
