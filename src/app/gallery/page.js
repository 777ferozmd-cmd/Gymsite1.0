"use client";
import data from '@/data/data.json';
import { motion } from 'framer-motion';

export default function Gallery() {
  const { header, images } = data.pages.gallery;

  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh', background: 'var(--surface-container-lowest)' }}>
      <section className="section">
        <motion.h1 
          className="display-lg" 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          style={{ marginBottom: 'var(--space-xl)', textAlign: 'center' }}
        >
          {header.title}
        </motion.h1>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: 'var(--space-md)',
          gridAutoRows: '250px' 
        }}>
          {images.map((src, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              style={{
                gridRowEnd: idx % 3 === 0 ? 'span 2' : 'span 1',
                overflow: 'hidden',
                borderRadius: 'var(--radius-sm)'
              }}
            >
              <img 
                src={src} 
                alt="Vault" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} 
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
              />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
