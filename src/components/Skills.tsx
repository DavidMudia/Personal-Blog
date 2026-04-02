import { useEffect, useRef, useState } from 'react';

const skillCategories = [
  {
    category: 'Offensive Security',
    icon: '🎯',
    color: '#00ff41',
    skills: [
      { name: 'Web App Pentesting', level: 95 },
      { name: 'Network Pentesting', level: 88 },
      { name: 'OSINT & Recon', level: 92 },
      { name: 'Social Engineering', level: 80 },
      { name: 'Exploit Development', level: 75 },
    ],
  },
  {
    category: 'Security Tools',
    icon: '🛠',
    color: '#00d4ff',
    skills: [
      { name: 'Burp Suite Pro', level: 97 },
      { name: 'Metasploit', level: 90 },
      { name: 'Nmap / Masscan', level: 95 },
      { name: 'Wireshark', level: 88 },
      { name: 'Ghidra / IDA Pro', level: 70 },
    ],
  },
  {
    category: 'Web Development',
    icon: '💻',
    color: '#a78bfa',
    skills: [
      { name: 'React / Next.js', level: 92 },
      { name: 'Node.js / Express', level: 88 },
      { name: 'TypeScript', level: 85 },
      { name: 'PostgreSQL / MongoDB', level: 82 },
      { name: 'Docker / Kubernetes', level: 78 },
    ],
  },
  {
    category: 'Languages',
    icon: '⌨️',
    color: '#f59e0b',
    skills: [
      { name: 'Python', level: 94 },
      { name: 'Bash / Shell', level: 90 },
      { name: 'JavaScript / TS', level: 88 },
      { name: 'Go', level: 72 },
      { name: 'C / C++', level: 65 },
    ],
  },
];

const techStack = [
  { name: 'Kali Linux', icon: '🐉' },
  { name: 'Parrot OS', icon: '🦜' },
  { name: 'Burp Suite', icon: '🔵' },
  { name: 'Metasploit', icon: '⚡' },
  { name: 'Nmap', icon: '🗺️' },
  { name: 'Wireshark', icon: '🦈' },
  { name: 'Hashcat', icon: '#️⃣' },
  { name: 'Aircrack-ng', icon: '📡' },
  { name: 'Nuclei', icon: '☢️' },
  { name: 'React', icon: '⚛️' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'Docker', icon: '🐳' },
  { name: 'AWS', icon: '☁️' },
  { name: 'Python', icon: '🐍' },
  { name: 'Git', icon: '📦' },
  { name: 'Nginx', icon: '🔷' },
];

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} style={{ padding: '100px 0', background: '#0a0a0f', position: 'relative' }}>
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ marginBottom: '60px', textAlign: 'center' }}>
          <div className="section-subtitle" style={{ marginBottom: '12px' }}>// 02. skills & arsenal</div>
          <h2 className="section-title">
            <span style={{ color: '#e2e8f0' }}>Technical </span>
            <span>Arsenal</span>
          </h2>
          <p style={{ fontFamily: 'Inter', fontSize: '14px', color: '#64748b', maxWidth: '500px', margin: '16px auto 0', lineHeight: 1.7 }}>
            Tools, languages, and frameworks I use to build, break, and secure systems.
          </p>
        </div>

        {/* Skill categories grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '60px' }}>
          {skillCategories.map((cat) => (
            <div
              key={cat.category}
              className="terminal-window"
              style={{ padding: '0' }}
            >
              <div className="terminal-header">
                <div className="terminal-dot" style={{ background: '#ff5f57' }} />
                <div className="terminal-dot" style={{ background: '#febc2e' }} />
                <div className="terminal-dot" style={{ background: '#28c840' }} />
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#4b5563', marginLeft: '8px' }}>
                  {cat.icon} {cat.category.toLowerCase().replace(/ /g, '_')}.sh
                </span>
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: cat.color, marginBottom: '16px', fontWeight: 600 }}>
                  // {cat.category}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#94a3b8' }}>{skill.name}</span>
                        <span style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: cat.color }}>{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div
                          className="skill-bar-fill"
                          style={{
                            width: animated ? `${skill.level}%` : '0%',
                            background: `linear-gradient(90deg, ${cat.color}, ${cat.color}88)`,
                            transition: 'width 1.5s ease',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tech stack pills */}
        <div style={{
          background: '#0d1117',
          border: '1px solid rgba(0,255,65,0.12)',
          borderRadius: '12px',
          padding: '32px',
        }}>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#4b5563', marginBottom: '20px', letterSpacing: '0.08em', textAlign: 'center' }}>
            FULL TECH STACK & TOOLSET
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            {techStack.map((tech) => (
              <div
                key={tech.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  background: 'rgba(0,255,65,0.04)',
                  border: '1px solid rgba(0,255,65,0.15)',
                  borderRadius: '6px',
                  fontFamily: 'JetBrains Mono',
                  fontSize: '12px',
                  color: '#94a3b8',
                  transition: 'all 0.2s',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,255,65,0.5)';
                  (e.currentTarget as HTMLElement).style.color = '#00ff41';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(0,255,65,0.08)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,255,65,0.15)';
                  (e.currentTarget as HTMLElement).style.color = '#94a3b8';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(0,255,65,0.04)';
                }}
              >
                <span>{tech.icon}</span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
