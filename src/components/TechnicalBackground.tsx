import { motion } from 'framer-motion';

const TechnicalBackground = () => {
  return (
    <div className="technical-bg-wrapper" style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none', overflow: 'hidden' }}>
      <div className="glow-bg" />
      <div className="grid-overlay" />
      
      {/* Animated ML Nodes */}
      <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.2 }}>
        <defs>
          <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--primary-lilac)" />
            <stop offset="100%" stopColor="var(--primary-blue)" />
          </linearGradient>
        </defs>
        
        {[...Array(12)].map((_, i) => (
          <motion.circle
            key={i}
            cx={`${Math.random() * 100}%`}
            cy={`${Math.random() * 100}%`}
            r={Math.random() * 3 + 1}
            fill="url(#nodeGradient)"
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5
            }}
          />
        ))}
        
        {/* Simple connecting lines to simulate neural network */}
        {[...Array(6)].map((_, i) => (
          <motion.line
            key={`line-${i}`}
            x1={`${Math.random() * 100}%`}
            y1={`${Math.random() * 100}%`}
            x2={`${Math.random() * 100}%`}
            y2={`${Math.random() * 100}%`}
            stroke="var(--primary-purple)"
            strokeWidth="0.5"
            strokeDasharray="5,5"
            animate={{
              opacity: [0.05, 0.15, 0.05],
              strokeDashoffset: [0, 20],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default TechnicalBackground;
