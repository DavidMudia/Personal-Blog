import { useEffect, useRef, useState } from 'react';

const stats = [
  { icon: '🎯', value: '120+', label: 'Vulnerabilities Found', color: '#00ff41' },
  { icon: '🏆', value: '30+', label: 'CTF Competitions Won', color: '#00d4ff' },
  { icon: '📝', value: '40+', label: 'Blog Posts Published', color: '#a78bfa' },
  { icon: '⭐', value: '1.2k+', label: 'GitHub Stars', color: '#f59e0b' },
  { icon: '🐛', value: '8', label: 'Bug Bounty Payouts', color: '#ec4899' },
  { icon: '☕', value: '∞', label: 'Cups of Coffee', color: '#14b8a6' },
];

const StatusBanner = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} style={{
      background: 'linear-gradient(180deg, #0d1117, #0a0a0f)',
      borderTop: '1px solid rgba(0,255,65,0.1)',
      borderBottom: '1px solid rgba(0,255,65,0.1)',
      padding: '60px 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at 50% 50%, rgba(0,255,65,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '24px' }}>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                textAlign: 'center',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.6s ease ${i * 0.1}s`,
              }}
            >
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>{stat.icon}</div>
              <div style={{
                fontFamily: 'JetBrains Mono',
                fontSize: '32px',
                fontWeight: 800,
                color: stat.color,
                textShadow: `0 0 20px ${stat.color}55`,
                lineHeight: 1,
                marginBottom: '6px',
              }}>
                {stat.value}
              </div>
              <div style={{
                fontFamily: 'JetBrains Mono',
                fontSize: '11px',
                color: '#4b5563',
                letterSpacing: '0.05em',
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatusBanner;
