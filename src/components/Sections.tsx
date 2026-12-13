import { useEffect, useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { BUSINESS, pillars } from '../data'
import { Arrow, Pin } from './Icons'
import Reveal from './Reveal'
import { InstagramIcon, WhatsAppIcon, FacebookIcon } from './Brand'

export function Studio() {
  return (
    <section id="studio" style={{ padding: '140px var(--pad) 0' }}>
      <div className="studio-grid grid items-center" style={{ gridTemplateColumns: '1.1fr 1fr', gap: 'clamp(30px, 5vw, 90px)' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden"
          style={{ borderRadius: 14, aspectRatio: '3 / 2', boxShadow: '0 30px 80px rgba(0,0,0,.5)' }}
        >
          <div className="absolute inset-0" style={{ backgroundImage: 'url(/images/lounge.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 55%, rgba(14,13,12,.6))' }} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
        >
          <div style={{ color: '#c8a45d', fontSize: 13, letterSpacing: '.22em', textTransform: 'uppercase' }}>The Studio</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(34px, 4vw, 60px)', lineHeight: 1.04, fontWeight: 400, margin: '16px 0 18px' }}>
            Grooming, <span className="gold-text">done properly.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--muted)', maxWidth: 480, margin: 0 }}>
            Diplomatic Barbers is a modern, mirrored studio in Accra. Ring lights over every chair, heavy leather barber seats and a velvet lounge for the wait. It is built so that every cut gets the attention it deserves.
          </p>
        </motion.div>
      </div>

      <div className="grid pillars" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 'clamp(14px, 2.2vw, 30px)', marginTop: 70 }}>
        {pillars.map((p, i) => (
          <motion.div
            key={p.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.09 }}
            style={{ borderTop: '1px solid rgba(243,236,226,.18)', paddingTop: 22 }}
          >
            <div className="gold-text font-display" style={{ fontSize: 15 }}>{p.n}</div>
            <div style={{ fontSize: 24, fontWeight: 600, margin: '10px 0 8px' }}>{p.title}</div>
            <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.65, fontSize: 15.5 }}>{p.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function LocationVideo() {
  const box = useRef<HTMLDivElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      const v = vid.current
      if (!v) return
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.3 })
    io.observe(box.current!)
    return () => io.disconnect()
  }, [])
  // scroll-linked: a small circle opens to the full frame as the video scrolls to the middle of the screen, and closes again on the way back up
  const { scrollYProgress } = useScroll({ target: box, offset: ['start end', 'center 55%'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })
  const clip = useTransform(p, [0, 1], ['circle(3% at 50% 50%)', 'circle(90% at 50% 50%)'])
  const scale = useTransform(p, [0, 1], [1.25, 1])
  const fade = useTransform(p, [0, 0.15], [0, 1])
  return (
    <motion.div
      ref={box}
      className="relative overflow-hidden"
      style={{ clipPath: clip, WebkitClipPath: clip, opacity: fade, aspectRatio: '16 / 9', borderRadius: 22, marginBottom: 28, background: '#000', boxShadow: '0 30px 80px rgba(0,0,0,.55)', border: '1px solid rgba(200,164,93,.35)' }}
    >
      <motion.video ref={vid} src="/videos/location.mp4" poster="/videos/location.jpg" muted loop playsInline autoPlay preload="auto" className="absolute inset-0 w-full h-full" style={{ objectFit: 'cover', scale }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(14,13,12,.35) 0%, transparent 30%, transparent 60%, rgba(14,13,12,.75) 100%)', pointerEvents: 'none' }} />
      <span className="absolute flex items-center" style={{ top: 18, left: 18, gap: 8, padding: '7px 14px 7px 11px', borderRadius: 999, background: 'rgba(14,13,12,.7)', backdropFilter: 'blur(8px)', fontSize: 13, fontWeight: 600 }}>
        <span style={{ color: '#c8a45d', display: 'grid' }}><Pin width={15} height={15} /></span> How to find us
      </span>
      <a href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer" className="absolute flex items-center" style={{ right: 18, bottom: 18, gap: 8, background: '#c8a45d', color: '#0e0d0c', padding: '12px 20px', borderRadius: 999, fontWeight: 700, fontSize: 14.5 }}>
        Get directions <Arrow width={15} height={15} />
      </a>
    </motion.div>
  )
}

export function Visit() {
  return (
    <section id="visit" style={{ padding: '140px var(--pad) 0' }}>
      <LocationVideo />
      <Reveal>
      <div
        className="visit grid items-center"
        style={{
          gridTemplateColumns: '1.2fr 1fr',
          gap: 40,
          borderRadius: 22,
          padding: 'clamp(28px, 5vw, 70px)',
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #1c1916, #12100e)',
          border: '1px solid rgba(243,236,226,.1)',
        }}
      >
        <div className="absolute" style={{ inset: 0, backgroundImage: 'url(/images/storefront.webp)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.16, mixBlendMode: 'luminosity' }} />
        <div className="relative">
          <div style={{ color: '#c8a45d', fontSize: 13, letterSpacing: '.22em', textTransform: 'uppercase' }}>Visit Us</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(34px, 4.4vw, 68px)', lineHeight: 1.02, fontWeight: 400, margin: '16px 0 20px' }}>
            Your chair is <span className="gold-text">waiting.</span>
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: 17, lineHeight: 1.65, maxWidth: 440, margin: 0 }}>
            Walk in, call, or message us on WhatsApp to lock in a time.
          </p>
          <div className="flex flex-wrap" style={{ gap: 12, marginTop: 28 }}>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center"
              style={{ gap: 8, background: '#c8a45d', color: '#0e0d0c', padding: '14px 24px', borderRadius: 999, fontWeight: 700, fontSize: 15 }}
            >
              <WhatsAppIcon size={18} color={false} /> Book on WhatsApp <Arrow width={16} height={16} />
            </a>
            <a href={`tel:${BUSINESS.phone}`} className="flex items-center" style={{ gap: 8, border: '1.4px solid rgba(243,236,226,.5)', padding: '14px 24px', borderRadius: 999, fontSize: 15 }}>
              {BUSINESS.phone}
            </a>
          </div>
        </div>
        <div className="relative" style={{ display: 'grid', gap: 14 }}>
          {[
            { icon: <Pin />, label: 'Location', value: BUSINESS.address, href: BUSINESS.mapsUrl },
            { icon: <WhatsAppIcon size={20} />, label: 'Call or WhatsApp', value: BUSINESS.phone, href: `tel:${BUSINESS.phone}` },
            { icon: <InstagramIcon size={20} />, label: 'Instagram', value: `@${BUSINESS.instagram}`, href: BUSINESS.instagramUrl },
            { icon: <FacebookIcon size={20} />, label: 'Facebook', value: 'Diplomatic Barbers GH', href: BUSINESS.facebookUrl },
          ].map((r) => (
            <a
              key={r.label}
              href={r.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center"
              style={{ gap: 16, padding: '16px 18px', borderRadius: 14, background: 'rgba(243,236,226,.06)', border: '1px solid rgba(243,236,226,.1)', backdropFilter: 'blur(8px)', transition: 'background .3s' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(243,236,226,.12)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(243,236,226,.06)')}
            >
              <span style={{ color: '#c8a45d', display: 'grid' }}>{r.icon}</span>
              <span>
                <span className="block" style={{ fontSize: 12, color: 'var(--muted)' }}>{r.label}</span>
                <span className="block" style={{ fontSize: 17, fontWeight: 500 }}>{r.value}</span>
              </span>
            </a>
          ))}
          <div style={{ fontSize: 13, color: 'var(--muted)', padding: '0 4px' }}>{BUSINESS.hours}</div>
        </div>
      </div>
      </Reveal>
    </section>
  )
}

export function Footer() {
  return (
    <footer style={{ padding: '90px var(--pad) 40px', marginTop: 40 }}>
      <Reveal y={60}>
      <div className="font-bold uppercase" style={{ fontSize: 'clamp(40px, 11vw, 190px)', lineHeight: 0.9, letterSpacing: '-.02em', background: 'linear-gradient(180deg, rgba(243,236,226,.5), rgba(243,236,226,0))', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', userSelect: 'none' }}>
        Diplomatic
      </div>
      </Reveal>
      <Reveal delay={0.1} y={20}>
      <div className="flex flex-wrap justify-between" style={{ gap: 12, marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(243,236,226,.1)', fontSize: 13.5, color: 'var(--muted)' }}>
        <span>© {new Date().getFullYear()} Diplomatic Barbers. A touch of class.</span>
        <span>{BUSINESS.city}</span>
      </div>
      </Reveal>
    </footer>
  )
}
