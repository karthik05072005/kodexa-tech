import { motion } from "framer-motion";

export default function GlobeFallback() {
  return (
    <div className="globe-wrapper flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="relative w-80 h-80"
      >
        {/* Globe circle */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-900/10 to-purple-600/10 border border-purple-500/20 backdrop-blur-sm" />
        
        {/* Enhanced wireframe grid */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 320 320">
          {/* More latitude lines */}
          <ellipse cx="160" cy="160" rx="140" ry="20" fill="none" stroke="rgba(102, 102, 102, 0.4)" strokeWidth="0.5" />
          <ellipse cx="160" cy="160" rx="140" ry="40" fill="none" stroke="rgba(102, 102, 102, 0.3)" strokeWidth="0.5" />
          <ellipse cx="160" cy="160" rx="140" ry="60" fill="none" stroke="rgba(102, 102, 102, 0.3)" strokeWidth="0.5" />
          <ellipse cx="160" cy="160" rx="140" ry="80" fill="none" stroke="rgba(102, 102, 102, 0.2)" strokeWidth="0.5" />
          <ellipse cx="160" cy="160" rx="140" ry="100" fill="none" stroke="rgba(102, 102, 102, 0.2)" strokeWidth="0.5" />
          <ellipse cx="160" cy="160" rx="140" ry="120" fill="none" stroke="rgba(102, 102, 102, 0.2)" strokeWidth="0.5" />
          <ellipse cx="160" cy="160" rx="140" ry="140" fill="none" stroke="rgba(102, 102, 102, 0.1)" strokeWidth="0.5" />
          
          {/* More longitude lines */}
          <ellipse cx="160" cy="160" rx="20" ry="140" fill="none" stroke="rgba(102, 102, 102, 0.4)" strokeWidth="0.5" />
          <ellipse cx="160" cy="160" rx="40" ry="140" fill="none" stroke="rgba(102, 102, 102, 0.3)" strokeWidth="0.5" />
          <ellipse cx="160" cy="160" rx="60" ry="140" fill="none" stroke="rgba(102, 102, 102, 0.3)" strokeWidth="0.5" />
          <ellipse cx="160" cy="160" rx="80" ry="140" fill="none" stroke="rgba(102, 102, 102, 0.2)" strokeWidth="0.5" />
          <ellipse cx="160" cy="160" rx="100" ry="140" fill="none" stroke="rgba(102, 102, 102, 0.2)" strokeWidth="0.5" />
          <ellipse cx="160" cy="160" rx="120" ry="140" fill="none" stroke="rgba(102, 102, 102, 0.2)" strokeWidth="0.5" />
          <ellipse cx="160" cy="160" rx="140" ry="140" fill="none" stroke="rgba(102, 102, 102, 0.1)" strokeWidth="0.5" />
          
          {/* Connection arcs from India to other continents */}
          <path d="M 200 200 Q 250 150 280 180" fill="none" stroke="rgba(136, 136, 136, 0.5)" strokeWidth="1" opacity="0.6" />
          <path d="M 200 200 Q 150 120 100 140" fill="none" stroke="rgba(136, 136, 136, 0.5)" strokeWidth="1" opacity="0.6" />
          <path d="M 200 200 Q 180 250 160 280" fill="none" stroke="rgba(136, 136, 136, 0.5)" strokeWidth="1" opacity="0.6" />
          <path d="M 200 200 Q 240 220 260 240" fill="none" stroke="rgba(136, 136, 136, 0.5)" strokeWidth="1" opacity="0.6" />
          
          {/* Bengaluru marker */}
          <circle cx="200" cy="200" r="3" fill="#00ff88" opacity="0.8" />
          <circle cx="200" cy="200" r="6" fill="none" stroke="#00ff88" strokeWidth="1" opacity="0.4" />
        </svg>
        
        {/* More dots representing cities and landmasses */}
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${15 + Math.random() * 70}%`,
              top: `${15 + Math.random() * 70}%`,
              opacity: 0.2 + Math.random() * 0.6,
              transform: `scale(${0.5 + Math.random() * 0.5})`
            }}
          />
        ))}
        
        {/* Additional dots for landmass clustering */}
        {[...Array(30)].map((_, i) => (
          <div
            key={`cluster-${i}`}
            className="absolute w-0.5 h-0.5 bg-white rounded-full"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
              opacity: 0.3 + Math.random() * 0.4
            }}
          />
        ))}
        
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-purple-500/5 blur-xl" />
      </motion.div>
    </div>
  );
}
