import { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1800);
  };

  const inputStyle = (field: string) => ({
    width: '100%',
    background: focused === field ? 'rgba(0,255,65,0.04)' : 'rgba(255,255,255,0.02)',
    border: `1px solid ${focused === field ? 'rgba(0,255,65,0.5)' : 'rgba(255,255,255,0.06)'}`,
    borderRadius: '6px',
    padding: '12px 16px',
    fontFamily: 'JetBrains Mono',
    fontSize: '13px',
    color: '#e2e8f0',
    outline: 'none',
    transition: 'all 0.2s',
    boxSizing: 'border-box' as const,
    boxShadow: focused === field ? '0 0 0 2px rgba(0,255,65,0.08)' : 'none',
  });

  const labelStyle = {
    fontFamily: 'JetBrains Mono',
    fontSize: '11px',
    color: '#4b5563',
    display: 'block',
    marginBottom: '6px',
    letterSpacing: '0.05em',
  };

  return (
    <section id="contact" style={{ padding: '100px 0', background: '#0d1117', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,255,65,0.3), transparent)' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="section-subtitle" style={{ marginBottom: '12px' }}>// 05. contact</div>
          <h2 className="section-title">
            <span style={{ color: '#e2e8f0' }}>Get In </span>
            <span>Touch</span>
          </h2>
          <p style={{ fontFamily: 'Inter', fontSize: '14px', color: '#64748b', maxWidth: '500px', margin: '16px auto 0', lineHeight: 1.7 }}>
            Have a security project, collaboration idea, or just want to talk hacking?
            My inbox is always open.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'start' }}>
          {/* Left: Contact info */}
          <div>
            {/* Direct contact cards */}
            {[
              {
                icon: '📧',
                label: 'Email',
                value: 'hello@axylum.sh',
                sub: 'Response within 24h',
                href: 'mailto:hello@axylum.sh',
                color: '#00ff41',
              },
              {
                icon: '💬',
                label: 'Discord',
                value: 'axylum#1337',
                sub: 'Usually online',
                href: '#',
                color: '#a78bfa',
              },
              {
                icon: '🐙',
                label: 'GitHub',
                value: '@axylum-sec',
                sub: 'Check my repos',
                href: '#',
                color: '#00d4ff',
              },
              {
                icon: '🔗',
                label: 'LinkedIn',
                value: 'linkedin.com/in/axylum',
                sub: 'Professional network',
                href: '#',
                color: '#0ea5e9',
              },
            ].map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '16px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '8px',
                  marginBottom: '12px',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${contact.color}30`;
                  (e.currentTarget as HTMLElement).style.background = `${contact.color}06`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.05)';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)';
                }}
              >
                <div style={{
                  width: '40px', height: '40px',
                  borderRadius: '8px',
                  background: `${contact.color}12`,
                  border: `1px solid ${contact.color}25`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '18px', flexShrink: 0,
                }}>
                  {contact.icon}
                </div>
                <div>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#4b5563', marginBottom: '2px' }}>{contact.label}</div>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: '13px', color: contact.color }}>{contact.value}</div>
                  <div style={{ fontFamily: 'Inter', fontSize: '11px', color: '#374151' }}>{contact.sub}</div>
                </div>
              </a>
            ))}

            {/* Availability status */}
            <div style={{
              marginTop: '24px',
              background: 'rgba(0,255,65,0.04)',
              border: '1px solid rgba(0,255,65,0.2)',
              borderRadius: '8px',
              padding: '16px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <div style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: '#00ff41',
                  boxShadow: '0 0 8px rgba(0,255,65,0.8)',
                  animation: 'pulse 2s ease-in-out infinite',
                }} />
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#00ff41', fontWeight: 600 }}>
                  AVAILABLE FOR HIRE
                </span>
              </div>
              <p style={{ fontFamily: 'Inter', fontSize: '12px', color: '#4b5563', margin: 0, lineHeight: 1.6 }}>
                Currently open to: <span style={{ color: '#94a3b8' }}>freelance pentesting, security consulting, full-time remote roles</span>
              </p>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot" style={{ background: '#ff5f57' }} />
              <div className="terminal-dot" style={{ background: '#febc2e' }} />
              <div className="terminal-dot" style={{ background: '#28c840' }} />
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', color: '#4b5563', marginLeft: '8px' }}>
                send_message.sh
              </span>
            </div>

            <div style={{ padding: '28px' }}>
              {status === 'sent' ? (
                <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: '16px', color: '#00ff41', marginBottom: '8px' }}>
                    Message sent!
                  </div>
                  <div style={{ fontFamily: 'Inter', fontSize: '13px', color: '#64748b' }}>
                    I'll get back to you within 24 hours.
                  </div>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn-primary"
                    style={{ marginTop: '24px' }}
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={labelStyle}>// name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused(null)}
                        required
                        style={inputStyle('name')}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>// email</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        onFocus={() => setFocused('email')}
                        onBlur={() => setFocused(null)}
                        required
                        style={inputStyle('email')}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>// subject</label>
                    <select
                      value={form.subject}
                      onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                      onFocus={() => setFocused('subject')}
                      onBlur={() => setFocused(null)}
                      required
                      style={{ ...inputStyle('subject'), appearance: 'none' as const }}
                    >
                      <option value="" disabled>Select topic...</option>
                      <option value="pentest">Penetration Testing</option>
                      <option value="webapp">Web Application Security</option>
                      <option value="webdev">Web Development</option>
                      <option value="consulting">Security Consulting</option>
                      <option value="collab">Collaboration / Blog</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label style={labelStyle}>// message</label>
                    <textarea
                      placeholder="Describe your project or inquiry..."
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      required
                      rows={5}
                      style={{ ...inputStyle('message'), resize: 'vertical', minHeight: '120px' }}
                    />
                  </div>

                  {/* PGP note */}
                  <div style={{
                    display: 'flex', alignItems: 'flex-start', gap: '10px',
                    background: 'rgba(0,212,255,0.04)',
                    border: '1px solid rgba(0,212,255,0.12)',
                    borderRadius: '6px',
                    padding: '12px',
                  }}>
                    <span style={{ fontSize: '14px', flexShrink: 0 }}>🔒</span>
                    <p style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#4b5563', margin: 0, lineHeight: 1.6 }}>
                      For sensitive matters, use PGP encryption.{' '}
                      <a href="#" style={{ color: '#00d4ff', textDecoration: 'none' }}>Download my public key →</a>
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="btn-secondary"
                    style={{ justifyContent: 'center', opacity: status === 'sending' ? 0.7 : 1 }}
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? (
                      <>
                        <span>⟳</span> Sending...
                      </>
                    ) : (
                      <>
                        <span>▶</span> send_message()
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
