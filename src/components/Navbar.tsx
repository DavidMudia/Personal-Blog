import { useState, useEffect } from 'react';

const navItems = [
  { label: '~/home', href: '#home' },
  { label: '~/about', href: '#about' },
  { label: '~/skills', href: '#skills' },
  { label: '~/projects', href: '#projects' },
  { label: '~/blog', href: '#blog' },
  { label: '~/contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'skills', 'projects', 'blog', 'contact'];
      for (const sec of sections.reverse()) {
        const el = document.getElementById(sec);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(`#${sec}`);
          break;
        }
      }
    };

    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false }));
    };

    updateTime();
    const timeInterval = setInterval(updateTime, 1000);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timeInterval);
    };
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'all 0.3s',
        background: scrolled
          ? 'rgba(10, 10, 15, 0.95)'
          : 'transparent',
        borderBottom: scrolled
          ? '1px solid rgba(0, 255, 65, 0.15)'
          : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          {/* Logo */}
          <a href="#home" style={{ textDecoration: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                border: '1px solid rgba(0,255,65,0.5)',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(0,255,65,0.05)',
              }}>
                <span style={{ fontFamily: 'JetBrains Mono', color: '#00ff41', fontSize: '14px', fontWeight: 700 }}>Ax</span>
              </div>
              <div>
                <div style={{ fontFamily: 'JetBrains Mono', color: '#00ff41', fontSize: '14px', fontWeight: 700, lineHeight: 1 }}>
                  Axylum
                </div>
                <div style={{ fontFamily: 'JetBrains Mono', color: '#4b5563', fontSize: '10px', letterSpacing: '0.1em' }}>
                  SEC_ENG & WEBDEV
                </div>
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${active === item.href ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              fontFamily: 'JetBrains Mono',
              fontSize: '11px',
              color: '#4b5563',
              background: 'rgba(0,255,65,0.05)',
              border: '1px solid rgba(0,255,65,0.1)',
              padding: '4px 10px',
              borderRadius: '4px',
            }}>
              <span style={{ color: '#00ff41' }}>SYS </span>{time}
            </div>
            <a href="#contact" className="btn-primary" style={{ padding: '7px 16px', fontSize: '12px' }}>
              hire_me()
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: '1px solid rgba(0,255,65,0.3)',
              borderRadius: '4px',
              padding: '8px',
              cursor: 'pointer',
              color: '#00ff41',
            }}
          >
            <div style={{ width: '20px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ height: '2px', background: menuOpen ? 'transparent' : '#00ff41', transition: 'all 0.3s' }} />
              <div style={{ height: '2px', background: '#00ff41', transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
              <div style={{ height: '2px', background: '#00ff41', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={{
            borderTop: '1px solid rgba(0,255,65,0.15)',
            padding: '16px 0',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${active === item.href ? 'active' : ''}`}
                style={{ padding: '10px 8px', display: 'block' }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
