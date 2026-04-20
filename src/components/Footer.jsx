import data from '@/data/data.json';

export function Footer() {
  const { siteName, footer } = data.global;

  return (
    <footer style={{
      padding: '3rem 2rem',
      background: '#000000',
      borderTop: '1px solid rgba(73, 72, 71, 0.1)',
      width: '100%'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1280px', margin: '0 auto', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-fixed-dim)', textTransform: 'uppercase', fontFamily: 'var(--font-display)', letterSpacing: '-0.05em' }}>
          {siteName}
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {footer.links.map((link, idx) => (
            <a key={idx} href={link.href} style={{ fontFamily: 'var(--font-display)', fontSize: '0.875rem', textTransform: 'uppercase', color: '#adaaaa', fontWeight: 700, decoration: 'none', opacity: 0.8, transition: 'opacity 0.3s' }}>
              {link.label}
            </a>
          ))}
        </div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#adaaaa', opacity: 0.8, fontWeight: 700 }}>
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
}
