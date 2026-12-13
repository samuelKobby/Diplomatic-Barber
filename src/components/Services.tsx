import { motion } from 'framer-motion'
import { Arrow } from './Icons'
import { Service, services } from '../data'
import Reveal from './Reveal'

export function ServiceCard({ s, i = 0, onOpen }: { s: Service; i?: number; onOpen: (s: Service, rect: DOMRect) => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.09 }}
    >
      <div
        data-hover
        role="button"
        tabIndex={0}
        onClick={(e) => onOpen(s, (e.currentTarget.querySelector('.card-box') as HTMLElement).getBoundingClientRect())}
        onKeyDown={(e) => e.key === 'Enter' && onOpen(s, (e.currentTarget.querySelector('.card-box') as HTMLElement).getBoundingClientRect())}
        className="svc-card"
      >
        <div className="card-box relative overflow-hidden" style={{ aspectRatio: '4 / 5', borderRadius: 12, boxShadow: '0 12px 30px rgba(0,0,0,.4)', background: '#1a1816' }}>
          <div className="card-img absolute inset-0" data-img style={{ backgroundImage: `url(/images/${s.photo}.webp)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(14,13,12,.15) 0%, transparent 35%, rgba(14,13,12,.88) 100%)' }} />
          <span className="absolute" style={{ top: 14, left: 14, padding: '5px 10px', borderRadius: 6, background: 'rgba(243,236,226,.82)', color: '#0e0d0c', backdropFilter: 'blur(6px)', fontSize: 11.5, fontWeight: 600, letterSpacing: '.04em' }}>
            {s.tag}
          </span>
          <span className="absolute grid place-items-center" style={{ top: 12, right: 12, width: 30, height: 30, borderRadius: '50%', background: 'rgba(243,236,226,.9)', color: '#0e0d0c' }}>
            <Arrow width={14} height={14} />
          </span>
          <div className="absolute" style={{ left: 18, right: 18, bottom: 18 }}>
            <div style={{ fontWeight: 600, fontSize: 19 }}>{s.name}</div>
            <div style={{ fontSize: 13.5, opacity: 0.78, marginTop: 4 }}>{s.short}</div>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Services({ onOpen }: { onOpen: (s: Service, rect: DOMRect) => void }) {
  return (
    <section id="services" className="services" style={{ padding: '0 var(--pad)', marginTop: '-17vh', position: 'relative', zIndex: 15 }}>
      <Reveal style={{ marginBottom: 26 }}>
      <div className="flex items-end justify-between">
        <h2 className="font-display m-0" style={{ fontSize: 'clamp(26px, 2.45vw, 36px)', fontWeight: 400 }}>Signature Services</h2>
        <a
          href="#book"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="pill"
          style={{ border: '1.4px solid #f3ece2', borderRadius: 20, padding: '6px 18px', fontSize: 14, transition: 'all .3s' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#f3ece2'; e.currentTarget.style.color = '#0e0d0c' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#f3ece2' }}
        >
          Book a slot
        </a>
      </div>
      </Reveal>
      <div className="grid svc-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 'clamp(14px, 2.2vw, 30px)' }}>
        {services.map((s, i) => (
          <ServiceCard key={s.id} s={s} i={i} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}
