import { motion } from "framer-motion";
import karthikImage from "@/assets/karthik.jpg";

const About = () => {
  return (
    <>
      <section id="about" className="section-padding relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-primary-light/20 animate-float"
              style={{
                width: Math.random() * 8 + 3 + "px",
                height: Math.random() * 8 + 3 + "px",
                left: Math.random() * 100 + "%",
                top: Math.random() * 100 + "%",
                animationDelay: Math.random() * 5 + "s",
                animationDuration: Math.random() * 4 + 8 + "s",
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-block px-4 py-2 rounded-full glass-card text-sm text-muted-foreground mb-6"
            >
              About Us
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-8"
            >
              Where Innovation Meets{" "}
              <span className="gradient-text">Intelligence</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-8 md:p-12 rounded-3xl"
            >
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Kodexa Tech is a next-generation technology company specializing
                in AI systems, smart automation, and advanced digital engineering.
                We help businesses scale faster, operate smarter, and innovate
                beyond limits. Our team of experts combines cutting-edge research
                with practical implementation to deliver solutions that transform
                industries.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Executive Leadership Section */}
      <section className="section-padding relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/8 rounded-full blur-[150px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-6xl mx-auto"
          >
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-2 rounded-full glass-card text-sm text-muted-foreground mb-6">
                EXECUTIVE LEADERSHIP
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">
                The Vision Behind<br />
                <span className="gradient-text">Kodexa Tech</span>
              </h2>
            </motion.div>

            {/* Leadership Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid lg:grid-cols-5 gap-12 items-center"
            >
              {/* Left Column - Founder Photo (40%) */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="lg:col-span-2"
              >
                <div className="founder-image relative">
                  <div className="absolute inset-0 bg-purple-500/20 rounded-2xl blur-xl" />
                  <div className="relative rounded-2xl overflow-hidden border border-purple-500/30">
                    <img
                      src={karthikImage}
                      alt="Karthik Kashyap K S - Founder of Kodexa Tech"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Right Column - Leadership Content (60%) */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="lg:col-span-3 space-y-6"
              >
                <div className="leadership-text max-w-none">
                  <div className="space-y-4 text-lg leading-relaxed" style={{ fontSize: '1.05rem', lineHeight: '1.9', color: 'rgba(255,255,255,0.85)' }}>
                    <p style={{ marginBottom: '1.2rem' }}>
                      <span className="highlight" style={{ fontWeight: 600, color: '#9f6bff' }}>Karthik Kashyap K S</span> is a technology leader driven by a passion for building intelligent systems that solve real-world challenges. As the <span className="highlight" style={{ fontWeight: 600, color: '#9f6bff' }}>Founder of Kodexa Tech</span>, he leads the company's vision, architecture, and innovation strategy—ensuring every solution is engineered with purpose, scalability, and long-term impact in mind.
                    </p>
                    <p style={{ marginBottom: '1.2rem' }}>
                      With a strong foundation in <span className="highlight" style={{ fontWeight: 600, color: '#9f6bff' }}>AI systems, automation, and advanced software engineering</span>, he brings a forward-looking perspective that blends research, practical implementation, and business-driven problem solving. His approach focuses not just on developing software, but on creating <span className="highlight" style={{ fontWeight: 600, color: '#9f6bff' }}>intelligent digital systems</span> that empower organizations to operate smarter and grow faster.
                    </p>
                    <p style={{ marginBottom: '1.2rem' }}>
                      By bridging <span className="highlight" style={{ fontWeight: 600, color: '#9f6bff' }}>cutting-edge AI capabilities</span> with <span className="highlight" style={{ fontWeight: 600, color: '#9f6bff' }}>robust engineering practices</span>, he guides Kodexa Tech in delivering solutions that are not only relevant today but designed to evolve with the demands of tomorrow's digital landscape.
                    </p>
                  </div>
                </div>

                {/* Founder Philosophy Quote */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="glass-card p-6 rounded-2xl border border-purple-500/30 mt-8"
                >
                  <blockquote className="text-xl md:text-2xl text-purple-200 italic leading-relaxed">
                    "We don't just develop applications. We engineer intelligent systems that help businesses think, adapt, and lead in a rapidly evolving digital world."
                  </blockquote>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;
