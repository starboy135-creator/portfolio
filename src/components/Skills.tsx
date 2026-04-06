import { motion } from 'framer-motion';
import { Terminal, Layout, Brain, Shield } from 'lucide-react';

const Skills = () => {
  const skillGroups = [
    {
      title: "Programming",
      icon: <Terminal size={24} />,
      skills: ["Python", "C++", "SQL"]
    },
    {
      title: "Frameworks & Tools",
      icon: <Layout size={24} />,
      skills: ["FastAPI", "Next.js", "Git", "Linux"]
    },
    {
      title: "Machine Learning",
      icon: <Brain size={24} />,
      skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib"]
    },
    {
      title: "Cybersecurity",
      icon: <Shield size={24} />,
      skills: ["Networking Basics"]
    }
  ];

  return (
    <section id="skills" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            Technical <span className="text-gradient">Toolkit</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            My skills are centered around building secure, intelligent, and scalable systems.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass"
              style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ 
                  color: 'var(--primary-lilac)', 
                  padding: '0.75rem', 
                  borderRadius: '12px', 
                  background: 'rgba(192, 132, 252, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {group.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem' }}>{group.title}</h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {group.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="mono"
                    style={{ 
                      fontSize: '0.75rem', 
                      padding: '0.5rem 0.75rem', 
                      background: 'rgba(255, 255, 255, 0.05)', 
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      color: 'var(--text-secondary)',
                      transition: 'var(--transition-smooth)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'var(--text-primary)';
                      e.currentTarget.style.borderColor = 'var(--primary-lilac)';
                      e.currentTarget.style.background = 'rgba(192, 132, 252, 0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--text-secondary)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
