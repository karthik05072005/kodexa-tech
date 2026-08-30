import { motion } from "framer-motion";
import rohitImage from "@/assets/rohit.jpeg";
import nandanImage from "@/assets/nandan.jpeg";
import shreyasImage from "@/assets/shreyas.jpeg";

const teamMembers = [
  {
    name: "Rohit",
    role: "Chief Operating Officer",
    title: "COO",
    image: rohitImage,
    description: "Leads operational strategy and ensures seamless execution across all technology initiatives.",
  },
  {
    name: "Nandan",
    role: "Chief Technology Officer",
    title: "CTO",
    image: nandanImage,
    description: "Architects Kodexa's technology vision and oversees the development of scalable intelligent systems.",
  },
  {
    name: "Shreyas",
    role: "Chief Technology Officer",
    title: "CTO",
    image: shreyasImage,
    description: "Drives advanced engineering innovation, focusing on AI-driven architectures and future-ready platforms.",
  },
];

const Team = () => {
  return (
    <section id="team" className="section-padding relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/6 rounded-full blur-[150px]" />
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
            Leadership Team
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Meet the Leaders Behind<br />
            <span className="gradient-text">Kodexa Tech</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            A focused leadership team driving innovation, execution, and intelligent system design.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="team-card glass-card p-8 rounded-3xl text-center group cursor-pointer"
            >
              {/* Leadership Portrait */}
              <div className="relative mb-8 mx-auto w-40 h-40">
                <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative w-40 h-40 rounded-full overflow-hidden border-2 border-purple-500/30 shadow-lg">
                  <img
                    src={member.image}
                    alt={`${member.name} - ${member.title}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              
              {/* Leadership Information */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    {member.name}
                  </h3>
                  <p className="text-purple-400 font-semibold text-sm uppercase tracking-wide mb-1">
                    {member.title}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {member.role}
                  </p>
                </div>
                
                {/* Professional Description */}
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {member.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mission Statement Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="team-mission"
        >
          <h5>United by Engineering Excellence:</h5>
          <h2>
            Creating the <span className="highlight">Intelligent Foundations</span> of the Future
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our team blends deep technical expertise with forward-thinking innovation to build intelligent systems that stand the test of time.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
