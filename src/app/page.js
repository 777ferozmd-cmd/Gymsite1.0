"use client";
import React, { useState, useEffect } from 'react';
import data from '@/data/data.json';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent, useSpring } from 'framer-motion';
import TiltCard from '@/components/TiltCard';

const frameUrls = Array.from({ length: 240 }).map((_, i) => `/gym/Dumbell_Unload/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`);

function CarouselSlot({ slotConfig, idx }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slotConfig.length);
    }, 4000 + idx * 700);
    return () => clearInterval(timer);
  }, [slotConfig.length, idx]);

  const activeImg = slotConfig[current];

  return (
    <motion.div 
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false, amount: 0.1 }} transition={{ delay: idx * 0.1 }}
      style={{
        gridColumn: idx === 0 ? 'span 2' : idx === 3 ? 'span 2' : 'span 1',
        gridRow: idx === 0 ? 'span 2' : 'span 1',
        display: 'block'
      }}
    >
      <TiltCard style={{ width: '100%', height: '100%', borderRadius: '0.5rem', position: 'relative', overflow: 'hidden' }}>
        <AnimatePresence mode="popLayout">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <img src={activeImg.src} alt={activeImg.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {activeImg.title && (
              <>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)', opacity: 0.8, pointerEvents: 'none' }}></div>
                <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', pointerEvents: 'none', zIndex: 10 }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', fontFamily: 'var(--font-display)', textTransform: 'uppercase' }}>{activeImg.title}</h3>
                  <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--on-surface-variant)' }}>{activeImg.subtitle}</p>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </TiltCard>
    </motion.div>
  );
}

export default function Home() {
  const { hero, why, results, gallery, testimonials, cta_section } = data.pages.home;
  const { scrollY } = useScroll();
  const yHeroBg = useTransform(scrollY, [0, 2000], [0, 600]);

  const frameIndex = useTransform(scrollY, [0, 1500], [0, 239]);
  const smoothFrameIndex = useSpring(frameIndex, { stiffness: 150, damping: 30, restDelta: 0.001 });
  
  const [currentFrame, setCurrentFrame] = useState(0);
  const canvasRef = React.useRef(null);
  const imagesRef = React.useRef([]);

  const drawCover = React.useCallback((canvas, img) => {
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    
    if (rect.width === 0 || rect.height === 0) return;
    
    // Scale for Retina/High-DPI screens to fix low quality
    const dpr = window.devicePixelRatio || 1;
    const targetWidth = Math.floor(rect.width * dpr);
    const targetHeight = Math.floor(rect.height * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    // Force high-quality upscaling
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const canvasAspect = canvas.width / canvas.height;
    const imgAspect = img.width / img.height;
    let dx, dy, dw, dh;

    if (canvasAspect > imgAspect) {
      dw = canvas.width;
      dh = canvas.width / imgAspect;
      dx = 0;
      dy = (canvas.height - dh) / 2;
    } else {
      dh = canvas.height;
      dw = canvas.height * imgAspect;
      dx = (canvas.width - dw) / 2;
      dy = 0;
    }
    
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, dx, dy, dw, dh);
  }, []);

  useMotionValueEvent(smoothFrameIndex, "change", (latest) => {
    const nextFrame = Math.min(239, Math.max(0, Math.round(latest)));
    if (nextFrame !== currentFrame) {
      setCurrentFrame(nextFrame);
      if (imagesRef.current[nextFrame] && imagesRef.current[nextFrame].complete) {
        requestAnimationFrame(() => drawCover(canvasRef.current, imagesRef.current[nextFrame]));
      }
    }
  });

  // Effect 1: Preload images ONCE
  useEffect(() => {
    const images = [];
    frameUrls.forEach((url, i) => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        // Try drawing initially when the first frame loads
        if (i === 0 && canvasRef.current) {
          drawCover(canvasRef.current, img);
        }
      };
      images[i] = img;
    });
    imagesRef.current = images;
  }, [drawCover]);

  // Effect 2: Resize listener
  useEffect(() => {
    const handleResize = () => {
      if (imagesRef.current[currentFrame]) {
        drawCover(canvasRef.current, imagesRef.current[currentFrame]);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentFrame, drawCover]);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <>
      {/* 1. Hero Section */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '6rem', overflow: 'hidden', background: '#0a0a0a' }}>
        
        {/* Layer 1 (z-1): "Majaa" text at bottom — sits BEHIND the photo */}
        <div style={{ 
          position: 'absolute', 
          bottom: '-0.06em', 
          left: 0, 
          width: '100%', 
          textAlign: 'center', 
          zIndex: 1, 
          pointerEvents: 'none',
          lineHeight: 0.85
        }}>
          <h1 style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: 'clamp(8rem, 22vw, 22rem)', 
            fontWeight: 800, 
            color: 'white', 
            lineHeight: 0.85,
            letterSpacing: '-0.03em',
            margin: 0,
            padding: 0
          }}>
            Majaa
          </h1>
        </div>

        {/* Layer 2 (z-2): Background photo animation sequence (Canvas) */}
        <motion.div style={{ 
          position: 'absolute', 
          inset: 0, 
          zIndex: 2, 
          y: yHeroBg,
        }}>
          <canvas
            ref={canvasRef}
            style={{
               position: 'absolute',
               inset: 0,
               width: '100%',
               height: '100%',
               willChange: 'transform',
               filter: 'contrast(1.15) saturate(1.15) brightness(1.05)' // Enhances perceived quality of the low-res ezgif source
            }}
          />
          {/* Gradient overlay — keep content readable, darken left side more */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.1) 100%)', zIndex: 10 }}></div>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 40%)', zIndex: 10 }}></div>
        </motion.div>

        {/* Layer 4: Main content — on top of everything */}
        <div className="container-max" style={{ position: 'relative', zIndex: 10, width: '100%', display: 'flex' }}>
          <div style={{ maxWidth: '42rem' }}>
            <motion.h1 
              initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}
              style={{ fontSize: 'clamp(3rem, 7vw, 5rem)', letterSpacing: '-0.02em', marginBottom: '1.25rem', color: 'var(--primary-fixed-dim)', lineHeight: 1.1, textTransform: 'uppercase', fontFamily: 'var(--font-display)', fontWeight: 800 }}
            >
              {hero.headline_line1} <br />
              {hero.headline_line2}
            </motion.h1>
            <motion.p 
              initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8, delay: 0.2 }}
              style={{ fontSize: '1rem', marginBottom: '1.5rem', maxWidth: '36rem', color: '#c4c4c4', lineHeight: 1.6 }}
            >
              {hero.subheadline}
            </motion.p>
            
            {hero.tagline && (
              <motion.div 
                initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8, delay: 0.25 }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}
              >
                <div style={{ flexShrink: 0, width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary-fixed-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '14px', color: 'white' }}>local_fire_department</span>
                </div>
                <span style={{ color: '#e5e5e5', fontSize: '1rem', whiteSpace: 'nowrap' }}>{hero.tagline}</span>
              </motion.div>
            )}

            <motion.div 
              initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8, delay: 0.3 }}
              style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
            >
              <button className="btn-primary" style={{ padding: '0.875rem 1.5rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--primary-fixed-dim)', border: 'none', color: 'black' }}>
                {hero.ctaPrimary}
              </button>
              <button className="btn-secondary" style={{ padding: '0.875rem 1.5rem', fontWeight: 600, border: '1px solid #4a4a4a', color: 'white', background: 'transparent' }}>
                {hero.ctaSecondary}
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Why Section */}
      <section className="section-py" style={{ background: 'var(--surface)' }}>
        <div className="container-max">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1, margin: '-100px' }} variants={fadeUp} style={{ marginBottom: '4rem' }}>
            <span className="title-tag">{why.tag}</span>
            <h2 style={{ fontSize: 'clamp(2.25rem, 4vw, 3rem)', letterSpacing: '-0.02em' }}>{why.title}</h2>
          </motion.div>
          <div className="grid-3">
            {why.cards.map((card, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.1 }} transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <TiltCard className="hover-card" style={{
                  background: 'var(--surface-container-lowest)',
                  padding: '2rem',
                  borderRadius: '0.5rem',
                  position: 'relative',
                  overflow: 'hidden',
                  height: '100%'
                }}>
                  <div style={{ position: 'absolute', top: 0, right: 0, padding: '1.5rem', opacity: 0.1, transition: 'opacity 0.3s' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '3.75rem', color: 'var(--primary-fixed-dim)' }}>{card.icon}</span>
                  </div>
                  <div style={{ width: '3rem', height: '3rem', background: 'var(--surface-container-highest)', borderRadius: '0.375rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--primary-fixed-dim)' }}>{card.icon}</span>
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{card.title}</h3>
                  <p style={{ lineHeight: 1.625 }}>{card.description}</p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Results Section */}
      <section className="section-py section-y-border" style={{ background: 'var(--surface-container-lowest)' }}>
        <div className="container-max grid-2" style={{ alignItems: 'center' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }} variants={fadeUp}>
            <h2 style={{ fontSize: 'clamp(2.25rem, 4vw, 3rem)', marginBottom: '1.5rem' }}>
              {results.title_line1} <br/><span style={{ color: 'var(--primary-fixed-dim)' }}>{results.title_line2}</span>
            </h2>
            <p style={{ fontSize: '1.125rem', marginBottom: '2rem' }}>{results.description}</p>
            <a href="#" style={{ color: 'var(--primary-fixed-dim)', fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', display: 'flex', alignItems: 'center' }}>
              {results.cta}
            </a>
          </motion.div>
          <div className="grid-2">
            {results.stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: false, amount: 0.1 }} transition={{ delay: i * 0.1 }}
                style={{
                  background: 'var(--surface-container-high)', padding: '2rem', borderRadius: '0.5rem', position: 'relative', overflow: 'hidden',
                  gridColumn: i === 2 ? 'span 2' : 'span 1'
                }}
              >
                {stat.background_text && (
                  <div style={{ position: 'absolute', right: '-1rem', bottom: '-1rem', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '6rem', color: 'var(--surface)', opacity: 0.5 }}>
                    {stat.background_text}
                  </div>
                )}
                <div style={{ position: 'relative', zIndex: 10 }}>
                  {stat.rating ? (
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      {[...Array(5)].map((_, idx) => (
                        <span key={idx} className="material-symbols-outlined" style={{ color: 'var(--primary-fixed-dim)', fontSize: '1.875rem' }}>{idx === 4 ? 'star_half' : 'star'}</span>
                      ))}
                    </div>
                  ) : null}
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: stat.rating ? '2.25rem' : '3rem', fontWeight: 700, color: stat.rating ? 'var(--on-surface)' : 'var(--primary-fixed-dim)', marginBottom: '0.5rem' }}>
                    {stat.value}
                  </div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 700, textTransform: 'uppercase', color: stat.rating ? 'var(--on-surface-variant)' : 'var(--on-surface)' }}>
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Gallery Bento Grid */}
      <section className="section-py" style={{ background: 'var(--surface)' }}>
        <div className="container-max">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: 'clamp(2.25rem, 4vw, 3rem)' }}>{gallery.title}</h2>
            <button style={{ background: 'none', border: 'none', color: 'var(--primary-fixed-dim)', fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              {gallery.cta}
            </button>
          </div>
          <div className="bento-grid">
            {gallery.slots.map((slotConfig, i) => (
              <CarouselSlot key={i} slotConfig={slotConfig} idx={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <section className="section-py" style={{ background: 'var(--surface-container-lowest)' }}>
        <div className="container-max">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }} variants={fadeUp} style={{ fontSize: 'clamp(2.25rem, 4vw, 3rem)', textAlign: 'center', marginBottom: '4rem' }}>
            {testimonials.title_line1} <span style={{ color: 'var(--primary-fixed-dim)' }}>{testimonials.title_line2}</span>
          </motion.h2>
          <div className="grid-3">
            {testimonials.items.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.1 }} transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <TiltCard className="hover-card" style={{
                  background: 'var(--surface)',
                  padding: '2rem', borderRadius: '0.5rem', position: 'relative',
                  height: '100%'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ width: '3.5rem', height: '3.5rem', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--primary-fixed-dim)' }}>
                      <img src={t.image} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{t.name}</h4>
                      <div style={{ display: 'flex', color: 'var(--primary-fixed-dim)' }}>
                        {[...Array(5)].map((_, idx) => (
                          <span key={idx} className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>
                           {idx === 4 && i === 2 ? 'star_half' : 'star'}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', fontWeight: 500, lineHeight: 1.625 }}>{t.quote}</p>
                  <div>
                    <p style={{ color: 'var(--primary-fixed-dim)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>{t.role}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA Section */}
      <section className="section-py" style={{ background: 'var(--surface)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '800px', height: '800px', background: 'rgba(255, 93, 38, 0.05)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }}></div>
        <div className="container-max" style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }} variants={fadeUp} style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', letterSpacing: '-0.05em', marginBottom: '1.5rem' }}>
            {cta_section.title_line1} <br/>{cta_section.title_line2}
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }} variants={fadeUp} style={{ fontSize: '1.25rem', fontWeight: 500, maxWidth: '42rem', margin: '0 auto 3rem auto' }}>
            {cta_section.description}
          </motion.p>
          <motion.form 
            initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }} variants={fadeUp}
            onSubmit={e => e.preventDefault()}
            style={{ display: 'flex', gap: '1rem', maxWidth: '42rem', margin: '0 auto', flexWrap: 'wrap' }}
          >
            <input 
              type="email" 
              placeholder={cta_section.placeholder} 
              style={{ flex: 1, minWidth: '200px', background: 'var(--surface-container-highest)', border: 'none', padding: '1.25rem 1.5rem', borderRadius: '0.375rem', fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--on-surface)', outline: 'none', boxShadow: 'inset 0 0 0 1px rgba(73,72,71,0.2)' }} 
            />
            <button className="btn-primary" style={{ padding: '1.25rem 2.5rem' }}>
              {cta_section.button}
            </button>
          </motion.form>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }} variants={fadeUp} style={{ color: 'var(--primary-fixed-dim)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.1em', marginTop: '1rem' }}>
             {cta_section.footnote}
          </motion.p>
        </div>
      </section>
    </>
  );
}
