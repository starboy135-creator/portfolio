import { motion } from 'framer-motion';
import { ChevronRight, Send, Code, Brain } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px', position: 'relative', overflow: 'hidden' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        
        {/* Left Content - Glass Panel */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="glass"
          style={{ padding: '3rem', position: 'relative', zIndex: 10 }}
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--primary-lilac)', letterSpacing: '0.1em', fontWeight: 500 }}>
              &lt;SYSTEM_INIT /&gt;
            </span>
            <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to right, var(--primary-lilac), transparent)' }}></div>
          </motion.div>

          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
            I am <span className="text-gradient">Sanjay</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '480px' }}>
            Computer Science Student | <span style={{ color: 'var(--text-primary)' }}>ML, Automation & Cybersecurity</span>
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '500px' }}>
            I build intelligent systems and automation tools that solve real-world problems through refined engineering and data-driven logic.
          </p>

          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            <motion.a 
              href="#projects" 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ 
                padding: '0.875rem 1.75rem', 
                backgroundColor: 'var(--primary-purple)', 
                borderRadius: '0.75rem', 
                fontWeight: 600, 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem',
                boxShadow: 'var(--shadow-glow)'
              }}
            >
              View Projects <ChevronRight size={18} />
            </motion.a>
            <motion.a 
              href="#contact" 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass"
              style={{ 
                padding: '0.875rem 1.75rem', 
                borderRadius: '0.75rem', 
                fontWeight: 600, 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem' 
              }}
            >
              Contact Me <Send size={18} />
            </motion.a>
          </div>
        </motion.div>

        {/* Right Content - Abstract ML/Dev Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
        >
          {/* Abstract SVG Neural Net / Code Panel */}
          <div style={{ width: '100%', maxWidth: '500px', height: '500px', position: 'relative' }}>
            <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ overflow: 'visible' }}>
              <defs>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="15" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              
              {/* Central Brain/Node */}
              <motion.g
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx="200" cy="200" r="60" fill="var(--primary-purple)" fillOpacity="0.1" stroke="var(--primary-lilac)" strokeWidth="0.5" filter="url(#glow)" />
                <Brain size={48} x="176" y="176" color="var(--primary-lilac)" strokeWidth={1} />
              </motion.g>

              {/* Surrounding Nodes */}
              {[...Array(6)].map((_, i) => {
                const angle = (i * Math.PI * 2) / 6;
                const x = 200 + Math.cos(angle) * 140;
                const y = 200 + Math.sin(angle) * 140;
                return (
                  <motion.g key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}>
                    <line x1="200" y1="200" x2={x} y2={y} stroke="var(--primary-blue)" strokeWidth="0.5" strokeDasharray="4 4" />
                    <circle cx={x} cy={y} r="8" fill="var(--bg-dark)" stroke="var(--primary-blue)" strokeWidth="1" />
                    <Code size={10} x={x - 5} y={y - 5} color="var(--primary-blue)" />
                  </motion.g>
                );
              })}
            </svg>
            
            {/* Terminal-like floating snippet */}
            <motion.div 
              className="glass"
              animate={{ x: [0, 10, 0], y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              style={{ 
                position: 'absolute', 
                bottom: '10%', 
                right: '0%', 
                padding: '1rem', 
                fontSize: '0.75rem', 
                border: '1px solid rgba(255,255,255,0.1)',
                width: '180px'
              }}
            >
              <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ef4444' }}></div>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f59e0b' }}></div>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }}></div>
              </div>
              <code className="mono" style={{ color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--primary-lilac)' }}>model</span>.predict(<br/>
                &nbsp;&nbsp;input_data<br/>
                )<br/>
                <span style={{ color: 'var(--accent-blue)' }}>&gt; SUCCESS</span>
              </code>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 968px) {
          .container { grid-template-columns: 1fr !important; text-align: center; }
          .glass { margin: 0 auto; }
          div[style*="justifyContent: center"] { order: -1; margin-bottom: 2rem; }
          p { margin-left: auto; margin-right: auto; }
          div[style*="display: flex; gap: 1.25rem"] { justify-content: center; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
