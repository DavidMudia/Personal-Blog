import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: 'VulnScanner Pro',
    category: 'security',
    tags: ['Python', 'FastAPI', 'React', 'Docker'],
    desc: 'An automated web vulnerability scanner with AI-powered payload generation, supporting SQLi, XSS, SSRF, XXE detection with detailed reporting.',
    features: ['2,000+ attack payloads', 'CVE correlation engine', 'REST API', 'PDF report export'],
    status: 'live',
    stars: 340,
    icon: '🔍',
    color: '#00ff41',
    links: { demo: '#', github: '#' },
  },
  {
    id: 2,
    title: 'PhishGuard',
    category: 'security',
    tags: ['Python', 'ML', 'Flask', 'Redis'],
    desc: 'Real-time phishing URL detection using machine learning with browser extension integration. Achieves 97.3% accuracy on test datasets.',
    features: ['ML-based detection', 'Chrome extension', 'API rate limiting', 'Real-time analysis'],
    status: 'live',
    stars: 210,
    icon: '🛡️',
    color: '#00d4ff',
    links: { demo: '#', github: '#' },
  },
  {
    id: 3,
    title: 'SecureDash',
    category: 'webdev',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    desc: 'A security operations dashboard for SOC teams with real-time threat feeds, incident management, and SIEM integration.',
    features: ['Real-time threat feeds', 'Incident tracking', 'SIEM integration', 'Role-based access'],
    status: 'live',
    stars: 185,
    icon: '📊',
    color: '#a78bfa',
    links: { demo: '#', github: '#' },
  },
  {
    id: 4,
    title: 'CTF Toolkit',
    category: 'ctf',
    tags: ['Python', 'Go', 'Bash', 'CLI'],
    desc: 'A collection of CTF automation scripts and tools for common challenges: crypto, stego, forensics, web, and binary exploitation.',
    features: ['Crypto solvers', 'Stego tools', 'Forensics scripts', 'Binary pwn helpers'],
    status: 'live',
    stars: 520,
    icon: '⚔️',
    color: '#f59e0b',
    links: { demo: '#', github: '#' },
  },
  {
    id: 5,
    title: 'NetRecon',
    category: 'security',
    tags: ['Go', 'Nmap', 'gRPC', 'Kubernetes'],
    desc: 'Distributed network reconnaissance platform with concurrent scanning, service fingerprinting, and vulnerability correlation.',
    features: ['Distributed scanning', 'Service fingerprinting', 'CVE correlation', 'Kubernetes-native'],
    status: 'wip',
    stars: 98,
    icon: '🌐',
    color: '#ec4899',
    links: { demo: null, github: '#' },
  },
  {
    id: 6,
    title: 'AuthForge',
    category: 'webdev',
    tags: ['Node.js', 'JWT', 'Redis', 'TypeScript'],
    desc: 'Production-ready authentication microservice with JWT, refresh tokens, MFA, OAuth2, and comprehensive audit logging.',
    features: ['JWT + refresh tokens', 'TOTP/FIDO2 MFA', 'OAuth2 provider', 'Audit logging'],
    status: 'live',
    stars: 156,
    icon: '🔑',
    color: '#14b8a6',
    links: { demo: '#', github: '#' },
  },
];

const filters = ['all', 'security', 'webdev', 'ctf'];

const Project = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" style={{ padding: '100px 0', background: '#0d1117', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,255,65,0.3), transparent)' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: '48px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <div className="section-subtitle" style={{ marginBottom: '12px' }}>// 03. projects</div>
            <h2 className="section-title">
              <span style={{ color: '#e2e8f0' }}>Featured </span>
              <span>Work</span>
            </h2>
          </div>
          {/* Filters */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  fontFamily: 'JetBrains Mono',
                  fontSize: '12px',
                  padding: '7px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: activeFilter === f ? 'rgba(0,255,65,0.12)' : 'transparent',
                  border: activeFilter === f ? '1px solid rgba(0,255,65,0.5)' : '1px solid rgba(255,255,255,0.08)',
                  color: activeFilter === f ? '#00ff41' : '#64748b',
                }}
              >
                {f === 'all' ? '[ all ]' : `[ ${f} ]`}
              </button>
            ))}
          </div>
        </div>

        {/* Projects grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
          {filtered.map((project) => (
            <div key={project.id} className="project-card" style={{ borderColor: `${project.color}15` }}>
              {/* Card header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '44px', height: '44px',
                    borderRadius: '8px',
                    background: `${project.color}12`,
                    border: `1px solid ${project.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '22px',
                  }}>
                    {project.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'JetBrains Mono', fontSize: '15px', fontWeight: 700, color: '#e2e8f0' }}>{project.title}</div>
                    <div style={{ display: 'flex', gap: '6px', marginTop: '4px', alignItems: 'center' }}>
                      <div style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: project.status === 'live' ? '#00ff41' : '#f59e0b',
                        boxShadow: `0 0 6px ${project.status === 'live' ? 'rgba(0,255,65,0.8)' : 'rgba(245,158,11,0.8)'}`,
                      }} />
                      <span style={{
                        fontFamily: 'JetBrains Mono', fontSize: '10px',
                        color: project.status === 'live' ? '#00ff41' : '#f59e0b',
                      }}>
                        {project.status === 'live' ? 'LIVE' : 'WIP'}
                      </span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ fontSize: '12px' }}>⭐</span>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#64748b' }}>{project.stars}</span>
                </div>
              </div>

              {/* Description */}
              <p style={{ fontFamily: 'Inter', fontSize: '13px', color: '#64748b', lineHeight: 1.7, margin: '0 0 16px' }}>
                {project.desc}
              </p>

              {/* Features */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
                {project.features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: project.color, fontSize: '10px' }}>▶</span>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#94a3b8' }}>{f}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
                {project.tags.map(tag => (
                  <span key={tag} style={{
                    fontFamily: 'JetBrains Mono',
                    fontSize: '10px',
                    padding: '3px 8px',
                    background: `${project.color}08`,
                    border: `1px solid ${project.color}20`,
                    borderRadius: '3px',
                    color: project.color,
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div style={{ display: 'flex', gap: '10px', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '16px' }}>
                <a
                  href={project.links.github}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    fontFamily: 'JetBrains Mono', fontSize: '11px',
                    color: '#64748b', textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = project.color)}
                  onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}
                >
                  ◈ GitHub
                </a>
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '6px',
                      fontFamily: 'JetBrains Mono', fontSize: '11px',
                      color: '#64748b', textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = project.color)}
                    onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}
                  >
                    ▶ Live Demo
                  </a>
                )}
                <span style={{
                  marginLeft: 'auto',
                  fontFamily: 'JetBrains Mono', fontSize: '10px',
                  color: '#2d3748',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  {project.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View all */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a href="#" className="btn-primary">
            ◈ View all on GitHub
          </a>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,255,65,0.3), transparent)' }} />
    </section>
  );
};

export default Project;
