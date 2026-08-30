import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import PipelineStep from "./PipelineStep";
import GlassCard from "./GlassCard";

const IntelligencePipeline = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const timelineSteps = [
    {
      title: "Insight",
      description: "Understanding your data, workflows, and performance gaps."
    },
    {
      title: "Intelligence Design",
      description: "Architecting AI models, automation logic, and system flows."
    },
    {
      title: "System Build",
      description: "Developing, training, and integrating intelligent components."
    },
    {
      title: "Continuous Evolution",
      description: "Monitoring, optimizing, and improving intelligence over time."
    }
  ];

  const inputSignals = [
    { title: "Operational Data", description: "Real-time business metrics" },
    { title: "Customer Behavior Signals", description: "User interaction patterns" },
    { title: "System Performance Metrics", description: "Technical performance data" },
    { title: "Market & Trend Data", description: "Industry intelligence feeds" }
  ];

  const outcomes = [
    {
      title: "Predictive Intelligence",
      description: "Forecast trends, behaviors, and outcomes."
    },
    {
      title: "Autonomous Decision Systems",
      description: "Enable automated, real-time business actions."
    }
  ];

  const coreComponents = [
    "Model Engineering",
    "Decision Logic",
    "Automation Framework",
    "Learning Feedback Loop"
  ];

  return (
    <section id="intelligence-pipeline" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b0b12] to-[#140f1f]" />
      
      {/* Purple radial glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[150px]" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/30 rounded-full animate-float"
            style={{
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animationDelay: Math.random() * 5 + "s",
              animationDuration: Math.random() * 10 + 15 + "s"
            }}
          />
        ))}
      </div>

      {/* SVG Data Flow Lines */}
      <svg className="pipeline-lines" viewBox="0 0 1200 600" preserveAspectRatio="none">
        <defs>
          <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7a5cff" stopOpacity="0" />
            <stop offset="50%" stopColor="#9f6bff" stopOpacity="1" />
            <stop offset="100%" stopColor="#7a5cff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Flow lines from inputs to core */}
        <path d="M200 150 C 400 150, 500 300, 600 300" className="flow-line"/>
        <path d="M200 250 C 400 250, 500 300, 600 300" className="flow-line"/>
        <path d="M200 350 C 400 350, 500 300, 600 300" className="flow-line"/>
        <path d="M200 450 C 400 450, 500 300, 600 300" className="flow-line"/>
        
        {/* Flow lines from core to outcomes */}
        <path d="M600 300 C 750 300, 850 200, 1000 200" className="flow-line"/>
        <path d="M600 300 C 750 300, 850 400, 1000 400" className="flow-line"/>

        {/* Traveling signal dots */}
        <circle r="3" fill="#9f6bff" opacity="0.8">
          <animateMotion dur="4s" repeatCount="indefinite">
            <mpath href="#flow1"/>
          </animateMotion>
        </circle>
        <circle r="3" fill="#9f6bff" opacity="0.8">
          <animateMotion dur="4.5s" repeatCount="indefinite" begin="1s">
            <mpath href="#flow2"/>
          </animateMotion>
        </circle>
        <circle r="3" fill="#9f6bff" opacity="0.8">
          <animateMotion dur="5s" repeatCount="indefinite" begin="2s">
            <mpath href="#flow3"/>
          </animateMotion>
        </circle>
        <circle r="3" fill="#9f6bff" opacity="0.8">
          <animateMotion dur="3.5s" repeatCount="indefinite">
            <mpath href="#flow4"/>
          </animateMotion>
        </circle>
        <circle r="3" fill="#9f6bff" opacity="0.8">
          <animateMotion dur="4.2s" repeatCount="indefinite" begin="1.5s">
            <mpath href="#flow5"/>
          </animateMotion>
        </circle>
        <circle r="3" fill="#9f6bff" opacity="0.8">
          <animateMotion dur="3.8s" repeatCount="indefinite" begin="0.5s">
            <mpath href="#flow6"/>
          </animateMotion>
        </circle>

        {/* Define paths for signal dots */}
        <defs>
          <path id="flow1" d="M200 150 C 400 150, 500 300, 600 300" />
          <path id="flow2" d="M200 250 C 400 250, 500 300, 600 300" />
          <path id="flow3" d="M200 350 C 400 350, 500 300, 600 300" />
          <path id="flow4" d="M200 450 C 400 450, 500 300, 600 300" />
          <path id="flow5" d="M600 300 C 750 300, 850 200, 1000 200" />
          <path id="flow6" d="M600 300 C 750 300, 850 400, 1000 400" />
        </defs>
      </svg>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            The Kodexa Intelligence Pipeline
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            "We transform complex data into intelligent, scalable systems through a structured AI engineering process designed for real-world performance."
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mb-20">
          <div className="absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
          <div className="flex justify-between items-center relative">
            {timelineSteps.map((step, index) => (
              <PipelineStep
                key={step.title}
                title={step.title}
                description={step.description}
                isActive={activeStep === index}
                delay={0.2 + index * 0.1}
              />
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Left Column - Input Signals */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">Data & Signal Inputs</h3>
            <div className="space-y-4">
              {inputSignals.map((signal, index) => (
                <GlassCard key={signal.title} delay={0.3 + index * 0.1} from="left">
                  <div>
                    <h4 className="font-semibold text-white mb-1">{signal.title}</h4>
                    <p className="text-sm text-gray-400">{signal.description}</p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>

          {/* Center Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <motion.div
              animate={{
                y: [0, -8, 0],
                boxShadow: [
                  "0 0 40px rgba(122, 92, 255, 0.15)",
                  "0 0 70px rgba(122, 92, 255, 0.35)",
                  "0 0 40px rgba(122, 92, 255, 0.15)"
                ]
              }}
              transition={{
                y: { duration: 4, repeat: Infinity },
                boxShadow: { duration: 2, repeat: Infinity }
              }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 60px rgba(122, 92, 255, 1)"
              }}
              className="glass-card core-box p-8 rounded-3xl border border-purple-500/30 bg-gradient-to-br from-purple-600/10 to-purple-800/10 backdrop-blur-xl"
            >
              <h3 className="text-2xl font-bold text-white text-center mb-6">
                Kodexa Intelligence Core
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {coreComponents.map((component, index) => (
                  <motion.div
                    key={component}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-purple-600/20 border border-purple-500/30 rounded-lg px-3 py-2 text-center"
                  >
                    <span className="text-sm text-purple-200 font-medium">{component}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Outcomes */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">Intelligent Outcomes</h3>
            <div className="space-y-6">
              {outcomes.map((outcome, index) => (
                <GlassCard key={outcome.title} delay={0.3 + index * 0.1} from="right">
                  <div className="text-center">
                    <h4 className="font-semibold text-white mb-2">{outcome.title}</h4>
                    <p className="text-sm text-gray-300">{outcome.description}</p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default IntelligencePipeline;
