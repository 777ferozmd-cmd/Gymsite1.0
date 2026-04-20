"use client";
import data from '@/data/data.json';
import { motion } from 'framer-motion';
import TiltCard from '@/components/TiltCard';
import MagneticElement from '@/components/MagneticElement';
export default function Membership() {
  const { header, plans } = data.pages.membership;

  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <section className="section" style={{ textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="display-lg">{header.title}</h1>
          <p className="body-lg" style={{ color: 'var(--on-surface-variant)', marginTop: 'var(--space-md)' }}>
            {header.subtitle}
          </p>
        </motion.div>

        <div className="grid-2" style={{ marginTop: 'var(--space-2xl)', textAlign: 'left' }}>
          {plans.map((plan, idx) => (
            <motion.div 
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
            >
              <TiltCard className="sunken-card" style={{
                border: plan.isPopular ? '1px solid var(--primary)' : '1px solid var(--outline)',
                position: 'relative',
                height: '100%'
              }}>
                {plan.isPopular && (
                  <div style={{ position: 'absolute', top: '-12px', right: '24px' }}>
                    <span className="chip" style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}>RECOMMENDED</span>
                  </div>
                )}
                <h3 className="headline-md" style={{ marginBottom: 'var(--space-sm)' }}>{plan.name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: 'var(--space-lg)' }}>
                  <span className="display-lg" style={{ margin: 0 }}>{plan.price}</span>
                  <span style={{ color: 'var(--on-surface-variant)' }}>{plan.period}</span>
                </div>
                
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
                  {plan.features.map((feature, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }} />
                      <span className="body-lg">{feature}</span>
                    </li>
                  ))}
                </ul>

                <MagneticElement style={{ width: '100%' }}>
                  <button className={plan.isPopular ? "btn-primary" : "btn-secondary"} style={{ width: '100%' }}>
                    SELECT TIER
                  </button>
                </MagneticElement>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
