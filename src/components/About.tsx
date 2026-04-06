import { motion } from 'framer-motion';
import { User, Cpu, ShieldCheck, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    { icon: <Cpu size={20} />, text: "ML-focused engineering" },
    { icon: <Zap size={20} />, text: "Automation-driven logic" },
    { icon: <ShieldCheck size={20} />, text: "Security-first mindset" },
  ];

  return (
    <section id="about" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', alignItems: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ position: 'relative' }}
          >
            <div className="glass" style={{ width: '100%', aspectRatio: '1/1', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '80%', height: '80%', background: 'linear-gradient(135deg, var(--primary-purple) 0%, var(--primary-blue) 100%)', borderRadius: '2rem', opacity: 0.2, filter: 'blur(40px)', position: 'absolute' }}></div>
              <User size={120} color="var(--primary-lilac)" strokeWidth={1} style={{ position: 'relative', zIndex: 1 }} />
            </div>
            
            {/* Floating stats */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="glass" 
              style={{ position: 'absolute', top: '-10%', right: '-10%', padding: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <span className="mono" style={{ color: 'var(--primary-lilac)', fontSize: '1.25rem', fontWeight: 700 }}>VIT'30</span>
              <p className="mono" style={{ fontSize: '0.625rem', opacity: 0.6 }}>Mtech Software Eng.</p>
            </motion.div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>
                About <span className="text-gradient">Me</span>
              </h2>
              <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                I am a Software Engineering student at VIT focused on building practical systems using machine learning, automation, and cybersecurity principles. I enjoy solving real-world problems by designing tools that improve efficiency and decision-making.
              </p>
              <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Currently, I am exploring how intelligent systems can automate workflows and enhance security operations. I build automation systems and machine learning solutions that reduce manual effort and improve decision-making.
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                {highlights.map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 5 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)' }}
                  >
                    <div style={{ color: 'var(--primary-lilac)' }}>{item.icon}</div>
                    <span className="mono" style={{ fontSize: '0.875rem' }}>{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: 1fr 1.5fr"] { grid-template-columns: 1fr !important; }
          div[style*="aspectRatio: 1/1"] { max-width: 300px; margin: 0 auto 3rem; }
        }
      `}</style>
    </section>
  );
};

export default About;
