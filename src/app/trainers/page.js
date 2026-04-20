"use client";
import data from '@/data/data.json';
import { motion } from 'framer-motion';
import TiltCard from '@/components/TiltCard';
import MagneticElement from '@/components/MagneticElement';
export default function Trainers() {
  const { header, list } = data.pages.trainers;
  
  return (
    <div style={{ paddingTop: '120px' }}>
      <section className="section">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="display-lg">{header.title}</h1>
          <p className="body-lg" style={{ color: 'var(--on-surface-variant)', marginTop: 'var(--space-sm)' }}>
            {header.subtitle}
          </p>
        </motion.div>

        <div className="grid-2" style={{ marginTop: 'var(--space-xl)' }}>
          {list.map((trainer, idx) => (
            <motion.div 
              key={trainer.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <TiltCard className="sunken-card" style={{ height: '100%' }}>
                <img src={trainer.image} alt={trainer.name} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', filter: 'grayscale(100%) brightness(0.8)', transition: 'filter 0.3s' }} onMouseOver={e => e.currentTarget.style.filter = 'grayscale(0%)'} onMouseOut={e => e.currentTarget.style.filter = 'grayscale(100%) brightness(0.8)'} />
                <div style={{ marginTop: 'var(--space-md)' }}>
                  <h3 className="headline-md">{trainer.name}</h3>
                  <span className="chip" style={{ marginTop: 'var(--space-sm)' }}>{trainer.specialty}</span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
