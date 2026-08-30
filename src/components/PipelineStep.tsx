import { motion } from "framer-motion";

interface PipelineStepProps {
  title: string;
  description: string;
  isActive?: boolean;
  delay: number;
}

const PipelineStep = ({ title, description, isActive = false, delay }: PipelineStepProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5 }}
      className="flex flex-col items-center text-center max-w-xs"
    >
      <motion.div
        animate={{
          scale: isActive ? [1, 1.1, 1] : 1,
          boxShadow: isActive 
            ? "0 0 30px rgba(122, 92, 255, 0.8)" 
            : "0 0 15px rgba(122, 92, 255, 0.4)"
        }}
        transition={{
          scale: { duration: 2, repeat: Infinity },
          boxShadow: { duration: 0.3 }
        }}
        className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${
          isActive 
            ? "bg-gradient-to-r from-purple-500 to-purple-600" 
            : "bg-gradient-to-r from-purple-600/50 to-purple-700/50"
        }`}
      >
        <div className="w-8 h-8 rounded-full bg-white/20" />
      </motion.div>
      <h3 className="font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default PipelineStep;
