import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  from?: "left" | "right" | "up" | "down";
}

const GlassCard = ({ children, className = "", delay = 0, from = "up" }: GlassCardProps) => {
  const getInitialPosition = () => {
    switch (from) {
      case "left": return { opacity: 0, x: -50 };
      case "right": return { opacity: 0, x: 50 };
      case "down": return { opacity: 0, y: 50 };
      default: return { opacity: 0, y: 50 };
    }
  };

  return (
    <motion.div
      initial={getInitialPosition()}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{
        y: -5,
        boxShadow: "0 20px 40px rgba(122, 92, 255, 0.3)",
        transition: { duration: 0.3 }
      }}
      className={`glass-card p-6 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
