import { motion } from 'framer-motion';
import { BookOpen, MapPin, Calendar } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            Academic <span className="text-gradient">Journey</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            My foundation in software engineering and technical research.
          </p>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass"
            style={{ padding: '2.5rem', position: 'relative' }}
          >
            <div style={{ position: 'absolute', top: 0, left: '2rem', bottom: 0, width: '1px', background: 'linear-gradient(to bottom, var(--primary-purple), transparent)', opacity: 0.3 }}></div>
            
            <div style={{ position: 'relative', paddingLeft: '3rem' }}>
              <div style={{ 
                position: 'absolute', 
                left: '-0.5rem', 
                top: '0', 
                width: '1rem', 
                height: '1rem', 
                borderRadius: '50%', 
                backgroundColor: 'var(--primary-lilac)',
                boxShadow: '0 0 15px var(--primary-lilac)'
              }}></div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Mtech int. Software Engineering</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-blue)', fontSize: '1rem', fontWeight: 600 }}>
                    <BookOpen size={16} /> VIT (Vellore Institute of Technology)
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <Calendar size={14} /> 2025 — 2030
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <MapPin size={14} /> Vellore, India
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Focused on core software engineering principles with an emphasis on advanced data structures, algorithm design, and system architecture.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  <div className="glass" style={{ padding: '0.75rem 1.25rem', borderRadius: '12px', background: 'rgba(255,255,255,0.02)' }}>
                    <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--primary-lilac)' }}>Core Focus:</span>
                    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>Machine Learning & Cybersecurity</p>
                  </div>
                  <div className="glass" style={{ padding: '0.75rem 1.25rem', borderRadius: '12px', background: 'rgba(255,255,255,0.02)' }}>
                    <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--primary-lilac)' }}>Research:</span>
                    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>Automated Threat Detection</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="mono" style={{ fontSize: '0.875rem', color: 'var(--text-primary)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Relevant Coursework</h4>
                <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
                  {["Data Structures & Algorithms", "Machine Learning", "Software Engineering", "Computer Networks"].map((course) => (
                    <li key={course} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)' }}></div>
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass"
            style={{ padding: '2.5rem', position: 'relative', marginTop: '2rem' }}
          >
            <div style={{ position: 'absolute', top: 0, left: '2rem', bottom: 0, width: '1px', background: 'linear-gradient(to bottom, var(--primary-purple), transparent)', opacity: 0.3 }}></div>
            
            <div style={{ position: 'relative', paddingLeft: '3rem' }}>
              <div style={{ 
                position: 'absolute', 
                left: '-0.5rem', 
                top: '0', 
                width: '1rem', 
                height: '1rem', 
                borderRadius: '50%', 
                backgroundColor: 'var(--primary-blue)',
                boxShadow: '0 0 15px var(--primary-blue)'
              }}></div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Higher Secondary (12th)</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-blue)', fontSize: '1rem', fontWeight: 600 }}>
                    <BookOpen size={16} /> Delhi Public School Coimbatore
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <Calendar size={14} /> 2025
                  </div>
                  <span className="mono" style={{ fontSize: '1rem', color: 'var(--primary-lilac)' }}>92%</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Secondary (10th)</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-blue)', fontSize: '1rem', fontWeight: 600 }}>
                    <BookOpen size={16} /> Delhi Public School Coimbatore
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <Calendar size={14} /> 2023
                  </div>
                  <span className="mono" style={{ fontSize: '1rem', color: 'var(--primary-lilac)' }}>87%</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
