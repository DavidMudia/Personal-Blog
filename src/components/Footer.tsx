const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      background: '#0a0a0f',
      borderTop: '1px solid rgba(0,255,65,0.1)',
      padding: '48px 0 24px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '48px' }}>
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '36px', height: '36px',
                border: '1px solid rgba(0,255,65,0.4)',
                borderRadius: '6px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(0,255,65,0.05)',
              }}>
                <span style={{ fontFamily: 'JetBrains Mono', color: '#00ff41', fontSize: '14px', fontWeight: 700 }}>Ax</span>
              </div>
              <span style={{ fontFamily: 'JetBrains Mono', color: '#e2e8f0', fontSize: '15px', fontWeight: 700 }}>Axylum</span>
            </div>
            <p style={{ fontFamily: 'Inter', fontSize: '13px', color: '#4b5563', lineHeight: 1.7, margin: '0 0 16px' }}>
              Cybersecurity Engineer & Web Developer. Breaking things to make them stronger.
            </p>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#2d3748' }}>
              PGP: <span style={{ color: '#374151' }}>0xDEADBEEF1337CAFE</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#4b5563', marginBottom: '16px', letterSpacing: '0.1em' }}>
              NAVIGATION
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { label: '~/home', href: '#home' },
                { label: '~/about', href: '#about' },
                { label: '~/skills', href: '#skills' },
                { label: '~/projects', href: '#projects' },
                { label: '~/blog', href: '#blog' },
                { label: '~/contact', href: '#contact' },
              ].map(link => (
                <a key={link.href} href={link.href} className="nav-link" style={{ fontSize: '12px' }}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Recent Posts */}
          <div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#4b5563', marginBottom: '16px', letterSpacing: '0.1em' }}>
              RECENT POSTS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                'SSRF to AWS Metadata — Case Study',
                'Burp Suite JWT Extension',
                'XSS to Account Takeover Chain',
              ].map(post => (
                <a key={post} href="#blog" style={{
                  fontFamily: 'Inter', fontSize: '12px', color: '#4b5563',
                  textDecoration: 'none', transition: 'color 0.2s', lineHeight: 1.5,
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#00ff41')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#4b5563')}
                >
                  → {post}
                </a>
              ))}
            </div>
          </div>

          {/* Social / Profiles */}
          <div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#4b5563', marginBottom: '16px', letterSpacing: '0.1em' }}>
              PROFILES
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { label: 'GitHub', icon: '⌥', href: '#' },
                { label: 'LinkedIn', icon: '◈', href: '#' },
                { label: 'HackTheBox', icon: '⬡', href: '#' },
                { label: 'TryHackMe', icon: '◎', href: '#' },
                { label: 'Twitter / X', icon: '◆', href: '#' },
                { label: 'Bugcrowd', icon: '⬢', href: '#' },
              ].map(social => (
                <a key={social.label} href={social.href} style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#4b5563',
                  textDecoration: 'none', transition: 'color 0.2s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#00ff41')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#4b5563')}
                >
                  <span style={{ color: '#2d3748' }}>{social.icon}</span> {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.04)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#2d3748' }}>
            © {year} <span style={{ color: '#00ff41' }}>Axylum</span> — Built with React, TypeScript & ❤️ for security
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Privacy Policy', 'Responsible Disclosure'].map(link => (
              <a key={link} href="#" style={{
                fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#2d3748',
                textDecoration: 'none', transition: 'color 0.2s',
              }}
                onMouseEnter={e => (e.currentTarget.style.color = '#4b5563')}
                onMouseLeave={e => (e.currentTarget.style.color = '#2d3748')}
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* ASCII art */}
        <div style={{ textAlign: 'center', marginTop: '32px', opacity: 0.15 }}>
          <pre style={{ fontFamily: 'JetBrains Mono', fontSize: '9px', color: '#00ff41', margin: 0, lineHeight: 1.3, display: 'inline-block', textAlign: 'left' }}>
{`  ██████╗ ██╗  ██╗██████╗ ███████╗██╗   ██╗
 ██╔═████╗╚██╗██╔╝██╔══██╗██╔════╝██║   ██║
 ██║██╔██║ ╚███╔╝ ██║  ██║█████╗  ██║   ██║
 ████╔╝██║ ██╔██╗ ██║  ██║██╔══╝  ╚██╗ ██╔╝
 ╚██████╔╝██╔╝ ██╗██████╔╝███████╗ ╚████╔╝ 
  ╚═════╝ ╚═╝  ╚═╝╚═════╝ ╚══════╝  ╚═══╝  `}
          </pre>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
