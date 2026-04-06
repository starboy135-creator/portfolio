const Footer = () => {
  return (
    <footer style={{ padding: '4rem 0 2rem', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '4rem' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, fontSize: '1.25rem', marginBottom: '0.5rem' }}>
              <div className="glass" style={{ width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
                <span className="text-gradient" style={{ fontSize: '0.875rem' }}>S</span>
              </div>
              <span className="mono" style={{ fontSize: '1rem' }}>SANJAY.sys</span>
            </div>
            <p className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              &copy; {new Date().getFullYear()} — Built with React & Intelligence.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#home" className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', transition: 'var(--transition-smooth)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary-lilac)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>ROOT</a>
            <a href="#projects" className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', transition: 'var(--transition-smooth)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary-lilac)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>DEPLOYMENTS</a>
            <a href="#contact" className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', transition: 'var(--transition-smooth)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary-lilac)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>UPLINK</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
