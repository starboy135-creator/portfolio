import { motion } from 'framer-motion';
import { Mail, Link, Code, Send } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, message } = formData;
    const mailtoLink = `mailto:sanjaybalamurugan07@gmail.com?subject=Portfolio Contact from ${name}&body=Name: ${name}%0AEmail: ${email}%0A%0AMessage:%0A${message}`;
    window.location.href = mailtoLink;
  };
  return (
    <section id="contact" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            I'm always open to discussing technical projects, security research, or ML opportunities.
          </p>
        </div>

        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          
          {/* Left Side: Direct Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass"
            style={{ padding: '2.5rem' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Connection <span style={{ color: 'var(--primary-lilac)' }}>Ports</span></h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Feel free to reach out via email or connect with me on professional platforms. I typically respond within 24 hours.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <a href="mailto:sanjaybalamurugan07@gmail.com" className="glass" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.02)', transition: 'var(--transition-smooth)' }}>
                <div style={{ color: 'var(--primary-lilac)' }}><Mail size={20} /></div>
                <div>
                  <span className="mono" style={{ fontSize: '0.625rem', display: 'block', opacity: 0.6 }}>EMAIL</span>
                  <span style={{ fontSize: '0.875rem' }}>sanjaybalamurugan07@gmail.com</span>
                </div>
              </a>
              <a href="https://www.linkedin.com/in/sanjay-balamurugan-047060294" target="_blank" rel="noopener noreferrer" className="glass" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.02)', transition: 'var(--transition-smooth)' }}>
                <div style={{ color: 'var(--primary-blue)' }}><Link size={20} /></div>
                <div>
                  <span className="mono" style={{ fontSize: '0.625rem', display: 'block', opacity: 0.6 }}>LINKEDIN</span>
                  <span style={{ fontSize: '0.875rem' }}>linkedin.com/in/sanjay-balamurugan-047060294</span>
                </div>
              </a>
              <a href="https://github.com/starboy135-creator" target="_blank" rel="noopener noreferrer" className="glass" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.02)', transition: 'var(--transition-smooth)' }}>
                <div style={{ color: 'var(--text-primary)' }}><Code size={20} /></div>
                <div>
                  <span className="mono" style={{ fontSize: '0.625rem', display: 'block', opacity: 0.6 }}>GITHUB</span>
                  <span style={{ fontSize: '0.875rem' }}>github.com/starboy135-creator</span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Side: Simple Contact Form (UI only for now) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass"
            style={{ padding: '2.5rem' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Send a <span style={{ color: 'var(--primary-blue)' }}>Message</span></h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="mono" style={{ fontSize: '0.625rem', opacity: 0.6 }}>FULL NAME</label>
                <input 
                  type="text" 
                  className="glass" 
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.75rem', color: 'white', borderRadius: '8px' }} 
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="mono" style={{ fontSize: '0.625rem', opacity: 0.6 }}>EMAIL ADDRESS</label>
                <input 
                  type="email" 
                  className="glass" 
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.75rem', color: 'white', borderRadius: '8px' }} 
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="mono" style={{ fontSize: '0.625rem', opacity: 0.6 }}>MESSAGE</label>
                <textarea 
                  className="glass" 
                  rows={4} 
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.75rem', color: 'white', borderRadius: '8px', resize: 'none' }} 
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>
              <motion.button 
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{ 
                  marginTop: '0.5rem', 
                  padding: '0.875rem', 
                  backgroundColor: 'var(--primary-purple)', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '8px', 
                  fontWeight: 600, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '0.5rem',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-glow)'
                }}
              >
                Transmit Signal <Send size={18} />
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
