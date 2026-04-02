import { useState } from 'react';

const posts = [
  {
    id: 1,
    title: 'Exploiting SSRF to Access AWS Metadata — A Real-World Case Study',
    slug: 'ssrf-aws-metadata',
    category: 'Web Security',
    categoryColor: '#00ff41',
    date: '2025-01-18',
    readTime: '12 min read',
    tags: ['SSRF', 'AWS', 'Cloud Security', 'Bug Bounty'],
    excerpt: 'A deep dive into a critical SSRF vulnerability I found during a bug bounty that allowed access to AWS EC2 instance metadata, leading to IAM credential theft and full account compromise.',
    icon: '☁️',
    featured: true,
    views: '4.2k',
  },
  {
    id: 2,
    title: 'Building a Custom Burp Suite Extension for JWT Attacks',
    slug: 'burp-jwt-extension',
    category: 'Tooling',
    categoryColor: '#00d4ff',
    date: '2025-01-05',
    readTime: '9 min read',
    tags: ['Burp Suite', 'JWT', 'Python', 'Pentesting'],
    excerpt: 'Step-by-step guide to developing a Burp Suite extension in Python that automates JWT algorithm confusion, secret brute-forcing, and claim manipulation attacks.',
    icon: '🔌',
    featured: true,
    views: '3.1k',
  },
  {
    id: 3,
    title: 'From XSS to Account Takeover — Chaining Web Vulnerabilities',
    slug: 'xss-account-takeover-chain',
    category: 'Web Security',
    categoryColor: '#00ff41',
    date: '2024-12-20',
    readTime: '15 min read',
    tags: ['XSS', 'CSRF', 'Account Takeover', 'Exploitation'],
    excerpt: 'How I chained a stored XSS with a CSRF bypass and insecure session handling to achieve full account takeover on a major SaaS platform during a pentest engagement.',
    icon: '⛓️',
    featured: false,
    views: '5.8k',
  },
  {
    id: 4,
    title: 'Secure React Apps: The Complete Developer Security Checklist',
    slug: 'react-security-checklist',
    category: 'Web Dev',
    categoryColor: '#a78bfa',
    date: '2024-12-10',
    readTime: '10 min read',
    tags: ['React', 'Security', 'XSS', 'CSP', 'CORS'],
    excerpt: "A comprehensive security checklist for React developers covering XSS prevention, CSP configuration, dependency auditing, secrets management, and secure API communication.",
    icon: '⚛️',
    featured: false,
    views: '7.2k',
  },
  {
    id: 5,
    title: 'HackTheBox — Retired Machine Write-Up: SnakeVault',
    slug: 'htb-snakevault-writeup',
    category: 'CTF / Write-up',
    categoryColor: '#f59e0b',
    date: '2024-11-28',
    readTime: '18 min read',
    tags: ['HTB', 'Write-up', 'Linux', 'Privilege Escalation'],
    excerpt: 'Full walkthrough of the HackTheBox machine SnakeVault — initial foothold via Python pickle deserialization, lateral movement through misconfigured sudo, and root via SUID binary exploitation.',
    icon: '🟩',
    featured: false,
    views: '2.9k',
  },
  {
    id: 6,
    title: 'Writing Your First Nuclei Template for Custom Vulnerability Detection',
    slug: 'nuclei-custom-templates',
    category: 'Tooling',
    categoryColor: '#00d4ff',
    date: '2024-11-15',
    readTime: '7 min read',
    tags: ['Nuclei', 'Automation', 'YAML', 'Bug Bounty'],
    excerpt: 'A practical guide to writing custom Nuclei templates from scratch — covering HTTP requests, matchers, extractors, and how to automate your own vulnerability checks at scale.',
    icon: '☢️',
    featured: false,
    views: '3.7k',
  },
];

const Blog = () => {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const allTags = Array.from(new Set(posts.flatMap(p => p.tags)));

  const filtered = activeTag ? posts.filter(p => p.tags.includes(activeTag)) : posts;
  const featuredPosts = filtered.filter(p => p.featured);
  const regularPosts = filtered.filter(p => !p.featured);

  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <section id="blog" style={{ padding: '100px 0', background: '#0a0a0f', position: 'relative' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: '48px' }}>
          <div className="section-subtitle" style={{ marginBottom: '12px' }}>// 04. blog & research</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <h2 className="section-title">
              <span style={{ color: '#e2e8f0' }}>Latest </span>
              <span>Posts</span>
            </h2>
            <div style={{
              fontFamily: 'JetBrains Mono',
              fontSize: '12px',
              color: '#4b5563',
              background: 'rgba(0,255,65,0.04)',
              border: '1px solid rgba(0,255,65,0.1)',
              padding: '6px 14px',
              borderRadius: '4px',
            }}>
              <span style={{ color: '#00ff41' }}>{posts.length}</span> articles published
            </div>
          </div>
        </div>

        {/* Tag filters */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '40px' }}>
          <button
            onClick={() => setActiveTag(null)}
            style={{
              fontFamily: 'JetBrains Mono', fontSize: '11px',
              padding: '5px 12px', borderRadius: '4px', cursor: 'pointer',
              background: !activeTag ? 'rgba(0,255,65,0.12)' : 'transparent',
              border: !activeTag ? '1px solid rgba(0,255,65,0.4)' : '1px solid rgba(255,255,255,0.06)',
              color: !activeTag ? '#00ff41' : '#4b5563',
              transition: 'all 0.2s',
            }}
          >
            all
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag === activeTag ? null : tag)}
              style={{
                fontFamily: 'JetBrains Mono', fontSize: '11px',
                padding: '5px 12px', borderRadius: '4px', cursor: 'pointer',
                background: activeTag === tag ? 'rgba(0,255,65,0.12)' : 'transparent',
                border: activeTag === tag ? '1px solid rgba(0,255,65,0.4)' : '1px solid rgba(255,255,255,0.06)',
                color: activeTag === tag ? '#00ff41' : '#4b5563',
                transition: 'all 0.2s',
              }}
            >
              #{tag}
            </button>
          ))}
        </div>

        {/* Featured posts */}
        {featuredPosts.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px', marginBottom: '24px' }}>
            {featuredPosts.map(post => (
              <div key={post.id} className="blog-card" style={{ position: 'relative' }}>
                {/* Featured badge */}
                <div style={{
                  position: 'absolute', top: '16px', right: '16px',
                  fontFamily: 'JetBrains Mono', fontSize: '10px',
                  padding: '3px 8px', borderRadius: '3px',
                  background: 'rgba(0,255,65,0.12)', color: '#00ff41',
                  border: '1px solid rgba(0,255,65,0.3)',
                }}>
                  ★ FEATURED
                </div>

                <div style={{ padding: '24px' }}>
                  {/* Category + icon */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                    <span style={{ fontSize: '24px' }}>{post.icon}</span>
                    <span style={{
                      fontFamily: 'JetBrains Mono', fontSize: '11px',
                      color: post.categoryColor,
                      background: `${post.categoryColor}10`,
                      border: `1px solid ${post.categoryColor}25`,
                      padding: '3px 10px', borderRadius: '3px',
                    }}>
                      {post.category}
                    </span>
                  </div>

                  <h3 style={{
                    fontFamily: 'JetBrains Mono', fontSize: '16px', fontWeight: 700,
                    color: '#e2e8f0', margin: '0 0 12px', lineHeight: 1.4,
                    paddingRight: '80px',
                  }}>
                    {post.title}
                  </h3>

                  <p style={{ fontFamily: 'Inter', fontSize: '13px', color: '#64748b', lineHeight: 1.7, margin: '0 0 16px' }}>
                    {post.excerpt}
                  </p>

                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
                    {post.tags.map(t => (
                      <span key={t} className="tag-badge" style={{ fontSize: '10px' }}>#{t}</span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '16px' }}>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#4b5563' }}>{formatDate(post.date)}</span>
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#4b5563' }}>⏱ {post.readTime}</span>
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#4b5563' }}>👁 {post.views}</span>
                    </div>
                    <a href={`#blog/${post.slug}`} style={{
                      fontFamily: 'JetBrains Mono', fontSize: '11px',
                      color: post.categoryColor, textDecoration: 'none',
                    }}>
                      read → 
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Regular posts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {regularPosts.map(post => (
            <div
              key={post.id}
              className="blog-card"
              style={{ padding: '0' }}
            >
              <div style={{ padding: '20px 24px', display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '28px', flexShrink: 0 }}>{post.icon}</span>
                <div style={{ flex: 1, minWidth: '250px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
                    <span style={{
                      fontFamily: 'JetBrains Mono', fontSize: '10px',
                      color: post.categoryColor,
                      background: `${post.categoryColor}10`,
                      border: `1px solid ${post.categoryColor}20`,
                      padding: '2px 8px', borderRadius: '3px',
                    }}>
                      {post.category}
                    </span>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '10px', color: '#2d3748' }}>{formatDate(post.date)}</span>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '10px', color: '#2d3748' }}>⏱ {post.readTime}</span>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '10px', color: '#2d3748' }}>👁 {post.views}</span>
                  </div>
                  <h3 style={{ fontFamily: 'JetBrains Mono', fontSize: '14px', fontWeight: 600, color: '#e2e8f0', margin: '0 0 6px', lineHeight: 1.4 }}>
                    {post.title}
                  </h3>
                  <p style={{ fontFamily: 'Inter', fontSize: '13px', color: '#4b5563', margin: 0, lineHeight: 1.6 }}>
                    {post.excerpt.slice(0, 120)}...
                  </p>
                </div>
                <a href={`#blog/${post.slug}`} style={{
                  fontFamily: 'JetBrains Mono', fontSize: '12px',
                  color: '#4b5563', textDecoration: 'none',
                  flexShrink: 0, transition: 'color 0.2s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = post.categoryColor)}
                  onMouseLeave={e => (e.currentTarget.style.color = '#4b5563')}
                >
                  read →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View all posts */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a href="#" className="btn-primary">
            ◈ View all posts
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;
