"use client";
import data from '@/data/data.json';
import { motion } from 'framer-motion';
import TiltCard from '@/components/TiltCard';
import MagneticElement from '@/components/MagneticElement';
export default function Programs() {
  const { header, programs } = data.pages.programs;

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <section className="section">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }}>
          <h1 className="display-lg">{header.title}</h1>
          <p className="body-lg" style={{ color: 'var(--primary)', maxWidth: '600px', marginTop: 'var(--space-md)' }}>
            {header.subtitle}
          </p>
        </motion.div>
        
        <div style={{ marginTop: 'var(--space-2xl)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2xl)' }}>
          {programs.map((prog, idx) => (
            <motion.div 
              key={prog.id} 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp} 
              transition={{ duration: 0.6 }}
              style={{ display: 'grid', gridTemplateColumns: idx % 2 === 0 ? '1fr 1fr' : '1.5fr 1fr', gap: 'var(--space-xl)', alignItems: 'center' }}
            >
              {idx % 2 !== 0 && (
                <div>
                  <h2 className="headline-md" style={{ marginBottom: 'var(--space-md)' }}>{prog.title}</h2>
                  <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                    <span className="chip">Intensity: {prog.intensity}</span>
                    <span className="chip" style={{ background: 'var(--surface-container)' }}>{prog.duration}</span>
                  </div>
                  <p className="body-lg" style={{ marginBottom: 'var(--space-lg)' }}>{prog.description}</p>
                  <MagneticElement>
                    <button className="btn btn-secondary">VIEW DETAILS</button>
                  </MagneticElement>
                </div>
              )}
              
              <div style={{ position: 'relative', height: '400px' }}>
                <img src={prog.image} alt={prog.title} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
              </div>

              {idx % 2 === 0 && (
                <div>
                  <h2 className="headline-md" style={{ marginBottom: 'var(--space-md)' }}>{prog.title}</h2>
                  <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                    <span className="chip">Intensity: {prog.intensity}</span>
                    <span className="chip" style={{ background: 'var(--surface-container)' }}>{prog.duration}</span>
                  </div>
                  <p className="body-lg" style={{ marginBottom: 'var(--space-lg)' }}>{prog.description}</p>
                  <MagneticElement>
                    <button className="btn btn-secondary">VIEW DETAILS</button>
                  </MagneticElement>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
