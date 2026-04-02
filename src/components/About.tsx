const timeline = [
  {
    year: '2024',
    role: 'Sr. Cybersecurity Engineer',
    org: 'SecureLayer Inc.',
    desc: 'Lead red team operations, threat modeling, and secure architecture reviews for Fortune 500 clients.',
    color: '#00ff41',
  },
  {
    year: '2022',
    role: 'Penetration Tester',
    org: 'NullSec Consulting',
    desc: 'Web app pentests, network assessments, phishing simulations, and OSINT campaigns.',
    color: '#00d4ff',
  },
  {
    year: '2021',
    role: 'Full-Stack Developer',
    org: 'ByteForge Labs',
    desc: 'Built secure web platforms using React, Node.js, and PostgreSQL with security-first architecture.',
    color: '#a78bfa',
  },
  {
    year: '2020',
    role: 'Security Analyst',
    org: 'CyberShield SOC',
    desc: 'SIEM monitoring, incident response, vulnerability management, and threat intelligence.',
    color: '#f59e0b',
  },
  {
    year: '2019',
    role: 'B.Sc. Computer Science',
    org: 'University of Tech',
    desc: 'Graduated with honors. Focus on network security and software engineering.',
    color: '#ec4899',
  },
];

const certs = [
  { name: 'CEH', full: 'Certified Ethical Hacker', status: 'active', color: '#00ff41' },
  { name: 'Security+', full: 'CompTIA Security+', status: 'active', color: '#00d4ff' },
  { name: 'OSCP', full: 'Offensive Security CCP', status: 'in-progress', color: '#f59e0b' },
  { name: 'AWS-SAA', full: 'AWS Solutions Architect', status: 'active', color: '#a78bfa' },
];

const About = () => {
  return (
    <section id="about" style={{ padding: '100px 0', background: '#0d1117', position: 'relative' }}>
      {/* Top border line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,255,65,0.3), transparent)' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: '60px' }}>
          <div className="section-subtitle" style={{ marginBottom: '12px' }}>// 01. about_me</div>
          <h2 className="section-title">
            <span style={{ color: '#e2e8f0' }}>Who </span>
            <span>I Am</span>
          </h2>
          <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, #00ff41, transparent)', marginTop: '12px' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '60px', alignItems: 'start' }}>
          {/* Left: Bio */}
          <div>
            {/* Avatar block */}
            <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', marginBottom: '32px' }}>
              <div style={{
                width: '110px',
                height: '110px',
                flexShrink: 0,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(0,255,65,0.1), rgba(0,212,255,0.1))',
                border: '2px solid rgba(0,255,65,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '48px',
                position: 'relative',
              }}>
                👨‍💻
                <div style={{
                  position: 'absolute',
                  bottom: '-4px',
                  right: '-4px',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: '#00ff41',
                  border: '2px solid #0d1117',
                  boxShadow: '0 0 8px rgba(0,255,65,0.8)',
                }} />
              </div>
              <div>
                <h3 style={{ fontFamily: 'JetBrains Mono', color: '#e2e8f0', fontSize: '20px', fontWeight: 700, margin: '0 0 4px' }}>Mudia_Sec</h3>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#00ff41', marginBottom: '12px' }}>Cybersecurity Engineer & Web Developer</div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="tag-badge">🌍 Remote</span>
                  <span className="tag-badge">🔓 Open to offers</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
              <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: 1.8, margin: 0 }}>
                I'm a <span style={{ color: '#00ff41' }}>cybersecurity engineer</span> and{' '}
                <span style={{ color: '#00d4ff' }}>full-stack web developer</span> with 5+ years
                of experience in offensive security, application security, and building production-grade
                web systems.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: 1.8, margin: 0 }}>
                I specialize in red team operations, web application penetration testing, and
                developing secure software. I believe in the philosophy of{' '}
                <span style={{ color: '#00ff41', fontFamily: 'JetBrains Mono' }}>"break it to secure it"</span>{' '}
                — understanding attacks at depth is the only way to build true defenses.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: 1.8, margin: 0 }}>
                Outside of work, I'm an active CTF player, open-source contributor, and I write
                technical blog posts about vulnerabilities, exploits, and secure development.
              </p>
            </div>

            {/* Certifications */}
            <div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#4b5563', marginBottom: '12px', letterSpacing: '0.08em' }}>
                CERTIFICATIONS & CREDENTIALS
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {certs.map((cert) => (
                  <div
                    key={cert.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 14px',
                      background: 'rgba(0,255,65,0.03)',
                      border: `1px solid ${cert.color}22`,
                      borderRadius: '6px',
                    }}
                  >
                    <div style={{
                      fontFamily: 'JetBrains Mono',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: cert.color,
                      minWidth: '70px',
                    }}>
                      [{cert.name}]
                    </div>
                    <div style={{ fontFamily: 'Inter', fontSize: '13px', color: '#94a3b8', flex: 1 }}>{cert.full}</div>
                    <span style={{
                      fontFamily: 'JetBrains Mono',
                      fontSize: '10px',
                      color: cert.status === 'active' ? '#00ff41' : '#f59e0b',
                      background: cert.status === 'active' ? 'rgba(0,255,65,0.1)' : 'rgba(245,158,11,0.1)',
                      padding: '2px 8px',
                      borderRadius: '3px',
                    }}>
                      {cert.status === 'active' ? '✓ ACTIVE' : '⏳ PROGRESS'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Timeline */}
          <div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#4b5563', marginBottom: '20px', letterSpacing: '0.08em' }}>
              EXPERIENCE & EDUCATION
            </div>
            <div style={{ position: 'relative' }}>
              {/* Vertical line */}
              <div style={{
                position: 'absolute',
                left: '20px',
                top: '0',
                bottom: '0',
                width: '1px',
                background: 'linear-gradient(to bottom, rgba(0,255,65,0.5), transparent)',
              }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {timeline.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '20px', paddingBottom: '28px' }}>
                    {/* Dot */}
                    <div style={{ flexShrink: 0, position: 'relative', width: '40px', display: 'flex', justifyContent: 'center' }}>
                      <div style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: item.color,
                        border: `2px solid ${item.color}`,
                        boxShadow: `0 0 8px ${item.color}66`,
                        marginTop: '4px',
                        flexShrink: 0,
                        zIndex: 1,
                      }} />
                    </div>
                    {/* Content */}
                    <div style={{
                      flex: 1,
                      background: 'rgba(255,255,255,0.02)',
                      border: `1px solid ${item.color}15`,
                      borderRadius: '8px',
                      padding: '14px 16px',
                      transition: 'all 0.3s',
                    }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLElement).style.borderColor = `${item.color}40`;
                        (e.currentTarget as HTMLElement).style.background = `${item.color}05`;
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLElement).style.borderColor = `${item.color}15`;
                        (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)';
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px', gap: '8px', flexWrap: 'wrap' }}>
                        <div>
                          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '14px', fontWeight: 600, color: '#e2e8f0' }}>{item.role}</div>
                          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: item.color, marginTop: '2px' }}>{item.org}</div>
                        </div>
                        <span style={{
                          fontFamily: 'JetBrains Mono',
                          fontSize: '11px',
                          color: '#4b5563',
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(255,255,255,0.06)',
                          padding: '2px 8px',
                          borderRadius: '3px',
                          flexShrink: 0,
                        }}>
                          {item.year}
                        </span>
                      </div>
                      <p style={{ fontFamily: 'Inter', fontSize: '13px', color: '#64748b', margin: 0, lineHeight: 1.6 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,255,65,0.3), transparent)' }} />
    </section>
  );
};

export default About;