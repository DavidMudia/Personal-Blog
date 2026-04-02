import { useState, useEffect } from 'react';
import MatrixRain from './MatrixRain';

const titles = [
  'Cybersecurity Engineer',
  'Penetration Tester',
  'Web Developer',
  'CTF Player',
  'Bug Hunter',
];

const Hero = () => {
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const [charIdx, setCharIdx] = useState(0);
  const [cmdInput, setCmdInput] = useState('');
  const [cmdOutput, setCmdOutput] = useState<string[]>([]);
  const [cmdHistory] = useState([
    '> whoami',
    '  Axylum — Cybersecurity Engineer & Web Developer',
    '> cat /etc/skills',
    '  [pentesting, webapp-sec, threat-analysis, react, nodejs, python]',
    '> ls -la ./certs/',
    '  CEH  OSCP(in-progress)  CompTIA-Security+',
    '> status',
    '  ● Available for freelance & full-time roles',
  ]);

  // Typewriter
  useEffect(() => {
    const current = titles[titleIdx];
    if (typing) {
      if (charIdx < current.length) {
        const t = setTimeout(() => {
          setDisplayed(current.slice(0, charIdx + 1));
          setCharIdx((c) => c + 1);
        }, 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 2000);
        return () => clearTimeout(t);
      }
    } else {
      if (charIdx > 0) {
        const t = setTimeout(() => {
          setDisplayed(current.slice(0, charIdx - 1));
          setCharIdx((c) => c - 1);
        }, 35);
        return () => clearTimeout(t);
      } else {
        setTitleIdx((i) => (i + 1) % titles.length);
        setTyping(true);
      }
    }
  }, [charIdx, typing, titleIdx]);

  const handleCmd = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && cmdInput.trim()) {
      const input = cmdInput.trim().toLowerCase();
      let response = '';
      if (input === 'help') response = 'Available: whoami, skills, contact, clear, social';
      else if (input === 'whoami') response = 'Axylum | Cybersecurity Engineer & Web Developer';
      else if (input === 'skills') response = 'Pentesting · WebDev · Cloud · OSINT · CTF · React · Python · Go';
      else if (input === 'contact') response = 'Email: hello@axylum.sh | GitHub: @axylum';
      else if (input === 'social') response = 'GitHub · LinkedIn · Twitter/X · HackTheBox · TryHackMe';
      else if (input === 'clear') { setCmdOutput([]); setCmdInput(''); return; }
      else if (input === 'sudo rm -rf /') response = '⚠️  Nice try. Permissions denied.';
      else response = `Command not found: ${cmdInput}. Type 'help' for commands.`;
      setCmdOutput((prev) => [...prev, `$ ${cmdInput}`, response]);
      setCmdInput('');
    }
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: '64px',
      }}
    >
      {/* Background */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #0a0a0f 0%, #0a1a0a 50%, #0a0a0f 100%)' }} />
      <MatrixRain />

      {/* Grid overlay */}
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />

      {/* Radial glow */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(0,255,65,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 24px', position: 'relative', zIndex: 10, width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '60px', alignItems: 'center' }}>

          {/* Left Content */}
          <div className="animate-fadeInUp">
            {/* Status badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <div style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: '#00ff41',
                boxShadow: '0 0 8px rgba(0,255,65,0.8)',
                animation: 'pulse 2s ease-in-out infinite',
              }} />
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#00ff41', letterSpacing: '0.1em' }}>
                SYSTEM ONLINE — AVAILABLE FOR HIRE
              </span>
            </div>

            {/* Main heading */}
            <h1 style={{ margin: '0 0 8px', lineHeight: 1.1 }}>
              <span style={{
                display: 'block',
                fontFamily: 'JetBrains Mono',
                fontSize: 'clamp(36px, 5vw, 62px)',
                fontWeight: 800,
                color: '#e2e8f0',
                letterSpacing: '-0.02em',
                lineHeight: 1.05,
              }}>
                Mudia<span style={{ color: '#00ff41', textShadow: '0 0 20px rgba(0,255,65,0.5)' }}>_</span>Sec
              </span>
            </h1>

            {/* Typewriter subtitle */}
            <div style={{ margin: '16px 0 28px', height: '36px', display: 'flex', alignItems: 'center' }}>
              <span style={{ fontFamily: 'JetBrains Mono', color: '#00ff41', fontSize: 'clamp(16px, 2.5vw, 22px)', fontWeight: 500 }}>
                {displayed}
                <span style={{ animation: 'blink 1s step-end infinite', color: '#00ff41' }}>█</span>
              </span>
            </div>

            <p style={{
              color: '#94a3b8',
              fontSize: '15px',
              lineHeight: 1.8,
              maxWidth: '520px',
              margin: '0 0 32px',
              fontFamily: 'Inter, sans-serif',
            }}>
              I break things to make them stronger. Specializing in{' '}
              <span style={{ color: '#00ff41' }}>offensive security</span>,{' '}
              <span style={{ color: '#00d4ff' }}>web application security</span>, and building
              secure, scalable web platforms.
            </p>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: '32px', marginBottom: '36px', flexWrap: 'wrap' }}>
              {[
                { val: '5+', label: 'Years Exp.' },
                { val: '120+', label: 'CVEs Found' },
                { val: '30+', label: 'CTF Wins' },
                { val: '15+', label: 'Projects' },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: '26px', fontWeight: 700, color: '#00ff41', textShadow: '0 0 10px rgba(0,255,65,0.4)' }}>{s.val}</div>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#4b5563', letterSpacing: '0.05em' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn-secondary">
                <span>▶</span> view_projects()
              </a>
              <a href="#contact" className="btn-primary">
                <span>⌘</span> get_in_touch()
              </a>
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', gap: '16px', marginTop: '32px', flexWrap: 'wrap' }}>
              {[
                { label: 'GitHub', href: '#', icon: '⌥' },
                { label: 'LinkedIn', href: '#', icon: '◈' },
                { label: 'HackTheBox', href: '#', icon: '⬡' },
                { label: 'TryHackMe', href: '#', icon: '◎' },
                { label: 'Twitter', href: '#', icon: '◆' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  style={{
                    fontFamily: 'JetBrains Mono',
                    fontSize: '11px',
                    color: '#4b5563',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#00ff41')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#4b5563')}
                >
                  <span>{s.icon}</span> {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Terminal */}
          <div className="animate-slideInRight" style={{ animationDelay: '0.2s' }}>
            {/* Boot terminal */}
            <div className="terminal-window" style={{ marginBottom: '20px' }}>
              <div className="terminal-header">
                <div className="terminal-dot" style={{ background: '#ff5f57' }} />
                <div className="terminal-dot" style={{ background: '#febc2e' }} />
                <div className="terminal-dot" style={{ background: '#28c840' }} />
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#4b5563', marginLeft: '8px' }}>
                  axylum@kali:~
                </span>
                <span style={{ marginLeft: 'auto', fontFamily: 'JetBrains Mono', fontSize: '10px', color: '#2d3748' }}>bash</span>
              </div>
              <div style={{ padding: '20px', fontFamily: 'JetBrains Mono', fontSize: '12px', lineHeight: '2' }}>
                {cmdHistory.map((line, i) => (
                  <div key={i} style={{
                    color: line.startsWith('>') ? '#00ff41' : '#94a3b8',
                    paddingLeft: line.startsWith('>') ? 0 : '16px',
                  }}>
                    {line}
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive terminal */}
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dot" style={{ background: '#ff5f57' }} />
                <div className="terminal-dot" style={{ background: '#febc2e' }} />
                <div className="terminal-dot" style={{ background: '#28c840' }} />
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#4b5563', marginLeft: '8px' }}>
                  interactive shell — try it!
                </span>
              </div>
              <div style={{ padding: '16px', maxHeight: '200px', overflowY: 'auto' }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#4b5563', marginBottom: '8px' }}>
                  # Type 'help' to get started
                </div>
                {cmdOutput.map((line, i) => (
                  <div key={i} style={{
                    fontFamily: 'JetBrains Mono',
                    fontSize: '12px',
                    color: line.startsWith('$') ? '#00ff41' : '#94a3b8',
                    lineHeight: 1.8,
                  }}>
                    {line}
                  </div>
                ))}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px' }}>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#00ff41' }}>$</span>
                  <input
                    value={cmdInput}
                    onChange={e => setCmdInput(e.target.value)}
                    onKeyDown={handleCmd}
                    placeholder="enter command..."
                    style={{
                      flex: 1,
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      fontFamily: 'JetBrains Mono',
                      fontSize: '12px',
                      color: '#00ff41',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Profile badge */}
            <div style={{
              marginTop: '20px',
              background: '#0d1117',
              border: '1px solid rgba(0,255,65,0.12)',
              borderRadius: '8px',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
            }}>
              <div style={{
                width: '48px', height: '48px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(0,255,65,0.2), rgba(0,212,255,0.2))',
                border: '2px solid rgba(0,255,65,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
                flexShrink: 0,
              }}>
                🔐
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '13px', color: '#e2e8f0', fontWeight: 600 }}>Mudia_Sec</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#4b5563' }}>Rank: Elite Hacker</div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                  {['HTB: Pro Hacker', 'THM: Top 1%'].map(b => (
                    <span key={b} className="tag-badge" style={{ fontSize: '10px' }}>{b}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '32px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        animation: 'float 2s ease-in-out infinite',
      }}>
        <span style={{ fontFamily: 'JetBrains Mono', fontSize: '10px', color: '#4b5563', letterSpacing: '0.1em' }}>SCROLL_DOWN</span>
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, #00ff41, transparent)' }} />
      </div>
    </section>
  );
};

export default Hero;
