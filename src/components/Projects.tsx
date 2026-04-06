import { motion } from 'framer-motion';
import { Code, ExternalLink, Brain } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Gmail Assistant",
      category: "Automation | AI",
      icon: <Brain size={20} />,
      summary: "AI-powered email categorization and automation system.",
      problem: "Managing large volumes of emails manually is time-consuming and inefficient.",
      solution: "Built a system that classifies emails into categories, extracts key information, and enables automated actions using backend APIs and a structured UI.",
      tech: ["Python", "FastAPI", "Next.js", "NLP"],
      links: { github: "https://github.com/starboy135-creator/Gmail_assitant", demo: "#" }
    },
    {
      title: "Real-Time Sentiment Analyzer",
      category: "ML | NLP",
      icon: <Brain size={20} />,
      summary: "Real-time sentiment analysis web app using transformer models.",
      problem: "Users lack quick insights into the sentiment of text during writing or analysis.",
      solution: "Built a Flask-based app that processes input in real time and predicts sentiment using a pre-trained transformer model with confidence scores.",
      tech: ["Python", "Flask", "PyTorch", "Hugging Face"],
      links: { github: "https://github.com/starboy135-creator/Real-Time-Sentiment-Analysis", demo: "#" }
    },
    {
      title: "Heart Disease ML Analysis",
      category: "ML | Data Science",
      icon: <Brain size={20} />,
      summary: "End-to-end analysis on the UCI Heart Disease dataset.",
      problem: "Real-world medical datasets are messy, incomplete, and hard to interpret reliably.",
      solution: "Performed data cleaning, feature engineering, and built a Linear Regression model to predict cholesterol levels, with clear interpretation of features and results.",
      tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
      links: { github: "https://github.com/starboy135-creator/Heart-Disease-Data-Analysis-Cholesterol-Prediction", demo: "#" }
    }
  ];

  return (
    <section id="projects" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            Featured <span className="text-gradient">Creations</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            A showcase of technical problem-solving, combining machine learning with real-world utility.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass"
              style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}
            >
              {/* Card Accent */}
              <div style={{ position: 'absolute', top: 0, right: 0, padding: '1.5rem', opacity: 0.1, color: 'var(--primary-lilac)' }}>
                {project.icon}
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <span className="mono" style={{ fontSize: '0.625rem', color: 'var(--primary-lilac)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {project.category}
                </span>
                <h3 style={{ fontSize: '1.5rem', marginTop: '0.5rem' }}>{project.title}</h3>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', marginBottom: '1.5rem' }}>
                {project.summary}
              </p>

              <div className="glass" style={{ padding: '1rem', marginBottom: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ marginBottom: '0.75rem' }}>
                  <span className="mono" style={{ fontSize: '0.625rem', color: 'var(--primary-blue)', display: 'block' }}>[PROBLEM]</span>
                  <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>{project.problem}</p>
                </div>
                <div>
                  <span className="mono" style={{ fontSize: '0.625rem', color: 'var(--primary-lilac)', display: 'block' }}>[SOLUTION]</span>
                  <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>{project.solution}</p>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                {project.tech.map((tag) => (
                  <span key={tag} className="mono" style={{ fontSize: '0.675rem', color: 'var(--text-secondary)' }}>
                    #{tag}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem' }}>
                <motion.a 
                  href={project.links.github} 
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}
                >
                  <Code size={18} /> Code
                </motion.a>
                <motion.a 
                  href={project.links.demo} 
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary-lilac)' }}
                >
                  <ExternalLink size={18} /> Demo
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <style>{`
        @media (max-width: 480px) {
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(350px, 1fr))"] { 
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
