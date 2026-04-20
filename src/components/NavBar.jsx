"use client";
import Link from 'next/link';
import data from '@/data/data.json';
import { motion } from 'framer-motion';
import MagneticElement from '@/components/MagneticElement';

export function NavBar() {
  const { siteName, navigation, navCta } = data.global;

  return (
    <motion.nav 
      className="navbar" style={{ padding: '0', background: 'transparent', border: 'none' }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 2rem', width: '100%', maxWidth: '1280px', margin: '0 auto' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--primary-fixed-dim)', letterSpacing: '-0.05em', textTransform: 'uppercase', fontWeight: 800 }}>
            {siteName}
          </h2>
        </Link>
        <div className="nav-links" style={{ display: 'flex', gap: '2rem' }}>
          {navigation.map((item, idx) => (
            <Link key={idx} href={item.href} style={{ fontFamily: 'var(--font-display)', fontSize: '0.875rem', textTransform: 'uppercase', fontWeight: 600, color: 'white', letterSpacing: '0.05em', textDecoration: 'none', transition: 'color 0.3s' }}>
              {item.label}
            </Link>
          ))}
        </div>
        <MagneticElement>
          <button className="btn btn-primary" style={{ padding: '0.75rem 1.75rem', fontSize: '0.875rem', fontWeight: 700, background: 'var(--primary-fixed-dim)', color: 'black', border: 'none' }}>
            {navCta}
          </button>
        </MagneticElement>
      </div>
    </motion.nav>
  );
}
