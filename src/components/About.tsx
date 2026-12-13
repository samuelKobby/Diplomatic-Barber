import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { BUSINESS, instagramPosts, pillars, reelPhotos, reelVideos, tiktokUrl } from '../data'
import { Arrow } from './Icons'
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon, YandexIcon } from './Brand'
import Videos from './Videos'
import { Footer } from './Sections'

type Item = { kind: 'image' | 'video'; src: string }
const items: Item[] = [
  ...reelVideos.map((src): Item => ({ kind: 'video', src })),
  ...reelPhotos.map((n): Item => ({ kind: 'image', src: `/images/${n}.webp` })),
]
const IMG_MS = 3400

function Reel() {
  const [i, setI] = useState(0)
  const [key, setKey] = useState(0)
  const vid = useRef<HTMLVideoElement>(null)
  const item = items[i]
  const next = useCallback(() => { setI((v) => (v + 1) % items.length); setKey((k) => k + 1) }, [])
  const prev = () => { setI((v) => (v - 1 + items.length) % items.length); setKey((k) => k + 1) }

  useEffect(() => {
    if (item.kind === 'image') {
      const t = window.setTimeout(next, IMG_MS)
      return () => clearTimeout(t)
    }
    vid.current?.play().catch(() => {})
    const t = window.setTimeout(next, 20000) // safety fallback
    return () => clearTimeout(t)
  }, [i, key, item.kind, next])

  return (
    <div className="relative mx-auto" style={{ width: 'min(340px, 100%)', aspectRatio: '9 / 16', borderRadius: 30, overflow: 'hidden', background: '#000', boxShadow: '0 40px 100px rgba(0,0,0,.65), 0 0 0 8px #1b1917, 0 0 0 9px rgba(243,236,226,.14)' }}>
      {items.map((it, idx) => (
        <div key={idx} className="absolute inset-0" style={{ opacity: idx === i ? 1 : 0, transition: 'opacity .8s var(--ease)' }}>
          {it.kind === 'image' ? (
            <div className="absolute inset-0" style={{ backgroundImage: `url(${it.src})`, backgroundSize: 'cover', backgroundPosition: 'center', transform: idx === i ? 'scale(1.12)' : 'scale(1)', transition: `transform ${IMG_MS + 800}ms linear` }} />
          ) : (
            <video ref={idx === i ? vid : undefined} src={it.src} muted playsInline autoPlay onEnded={next} className="absolute inset-0 w-full h-full" style={{ objectFit: 'cover' }} />
          )}
        </div>
      ))}
      <div className="absolute inset-x-0 top-0" style={{ height: 120, background: 'linear-gradient(rgba(0,0,0,.55), transparent)' }} />
      <div className="absolute inset-x-0 bottom-0" style={{ height: 140, background: 'linear-gradient(transparent, rgba(0,0,0,.7))' }} />
      {/* story-style progress */}
      <div className="absolute flex" style={{ top: 14, left: 14, right: 14, gap: 4 }}>
        {items.map((_, idx) => (
          <div key={idx} style={{ flex: 1, height: 3, borderRadius: 3, background: 'rgba(255,255,255,.3)', overflow: 'hidden' }}>
            <div key={idx === i ? key : 'x'} style={{ height: '100%', background: '#fff', width: idx < i ? '100%' : '0%', animation: idx === i && item.kind === 'image' ? `fillbar ${IMG_MS}ms linear forwards` : undefined }} />
          </div>
        ))}
      </div>
      <div className="absolute flex items-center" style={{ top: 28, left: 16, gap: 10 }}>
        <span className="grid place-items-center rounded-full" style={{ width: 34, height: 34, background: '#0e0d0c', border: '1.5px solid #c8a45d', fontFamily: 'Gilda Display', fontSize: 15 }}>D</span>
        <span style={{ fontSize: 13.5, fontWeight: 600 }}>@{BUSINESS.instagram}</span>
      </div>
      <button aria-label="Previous" onClick={prev} className="absolute left-0 top-16 bottom-0" style={{ width: '35%' }} />
      <button aria-label="Next" onClick={next} className="absolute right-0 top-16 bottom-0" style={{ width: '65%' }} />
      <a href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer" className="absolute flex items-center" style={{ left: 16, right: 16, bottom: 18, gap: 8, justifyContent: 'center', background: 'rgba(243,236,226,.92)', color: '#0e0d0c', borderRadius: 999, padding: '11px 0', fontWeight: 700, fontSize: 14 }}>
        <InstagramIcon size={16} /> Follow on Instagram
      </a>
    </div>
  )
}

const socials = [
  { icon: <InstagramIcon size={22} />, label: 'Instagram', value: `@${BUSINESS.instagram}`, href: BUSINESS.instagramUrl },
  { icon: <FacebookIcon size={22} />, label: 'Facebook', value: 'Diplomatic Barbers GH', href: BUSINESS.facebookUrl },
  { icon: <TikTokIcon size={20} />, label: 'TikTok', value: '@diplomaticbarbers', href: tiktokUrl },
  { icon: <WhatsAppIcon size={22} />, label: 'WhatsApp', value: BUSINESS.phone, href: `https://wa.me/${BUSINESS.whatsapp}` },
  { icon: <YandexIcon size={20} />, label: 'Yandex Maps', value: 'Find the studio', href: BUSINESS.yandexUrl },
]

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, margin: '-60px' },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const, delay: d },
})

export default function About({ onHome }: { onHome: () => void }) {
  useEffect(() => {
    if (instagramPosts.length === 0) return
  }, [])
  return (
    <>
      <section style={{ padding: '150px var(--pad) 0', position: 'relative' }}>
        <div className="absolute inset-x-0 top-0" style={{ height: 520, background: 'radial-gradient(70% 100% at 80% 0%, rgba(200,164,93,.16), transparent 70%)', pointerEvents: 'none' }} />
        <motion.nav {...fade()} style={{ fontSize: 12.5, color: 'var(--muted)', marginBottom: 26, position: 'relative' }}>
          <button onClick={onHome} style={{ color: '#f3ece2' }}>Home</button> › <span style={{ color: '#f3ece2' }}>About Us</span>
        </motion.nav>

        <div className="about-grid grid items-center" style={{ gridTemplateColumns: '1.25fr 1fr', gap: 'clamp(30px, 6vw, 110px)', position: 'relative' }}>
          <div>
            <motion.div {...fade()} style={{ color: '#c8a45d', fontSize: 13, letterSpacing: '.22em', textTransform: 'uppercase' }}>About Us</motion.div>
            <motion.h1 {...fade(0.08)} className="font-display" style={{ fontSize: 'clamp(40px, 5.6vw, 92px)', lineHeight: 1.0, fontWeight: 400, margin: '16px 0 24px' }}>
              A touch of <span className="gold-text">class.</span>
            </motion.h1>
            <motion.p {...fade(0.16)} style={{ fontSize: 18, lineHeight: 1.75, color: 'var(--muted)', maxWidth: 560, margin: '0 0 16px' }}>
              Diplomatic Barbers is a modern grooming studio in Accra, Ghana. Our name says how we work: composed, precise and respectful of your time and your look.
            </motion.p>
            <motion.p {...fade(0.22)} style={{ fontSize: 18, lineHeight: 1.75, color: 'var(--muted)', maxWidth: 560, margin: 0 }}>
              Every chair has its own ring light and mirror, the seats are heavy leather, and the lounge is built for the wait to feel like part of the visit. From skin fades and afro styling to beard work and kids' cuts, the aim is the same every time: you leave sharp.
            </motion.p>
            <motion.div {...fade(0.3)} className="flex flex-wrap" style={{ gap: 12, marginTop: 30 }}>
              <a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center" style={{ gap: 8, background: '#c8a45d', color: '#0e0d0c', padding: '14px 24px', borderRadius: 999, fontWeight: 700, fontSize: 15 }}>
                <WhatsAppIcon size={18} color={false} /> Book on WhatsApp <Arrow width={16} height={16} />
              </a>
              <button onClick={onHome} style={{ border: '1.4px solid rgba(243,236,226,.5)', padding: '14px 24px', borderRadius: 999, fontSize: 15 }}>See services</button>
            </motion.div>
          </div>
          <motion.div {...fade(0.15)}><Reel /></motion.div>
        </div>
      </section>

      <Videos />

      <section style={{ padding: '120px var(--pad) 0' }}>
        <div className="grid pillars" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 'clamp(14px, 2.2vw, 30px)' }}>
          {pillars.map((p, i) => (
            <motion.div key={p.n} {...fade(i * 0.09)} style={{ borderTop: '1px solid rgba(243,236,226,.18)', paddingTop: 22 }}>
              <div className="gold-text font-display" style={{ fontSize: 15 }}>{p.n}</div>
              <div style={{ fontSize: 24, fontWeight: 600, margin: '10px 0 8px' }}>{p.title}</div>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.65, fontSize: 15.5 }}>{p.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '120px var(--pad) 0' }}>
        <motion.h2 {...fade()} className="font-display" style={{ fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 400, margin: '0 0 8px' }}>Follow & find us</motion.h2>
        <motion.p {...fade(0.05)} style={{ color: 'var(--muted)', margin: '0 0 28px' }}>See the latest cuts, and get directions to the studio.</motion.p>
        <div className="grid soc-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)', gap: 'clamp(12px, 1.6vw, 22px)' }}>
          {socials.map((s, i) => (
            <motion.a key={s.label} {...fade(i * 0.07)} href={s.href} target="_blank" rel="noreferrer" className="flex flex-col"
              style={{ gap: 26, padding: 22, borderRadius: 16, background: 'rgba(243,236,226,.05)', border: '1px solid rgba(243,236,226,.1)', transition: 'background .3s, transform .5s var(--out)' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(243,236,226,.1)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(243,236,226,.05)'; e.currentTarget.style.transform = '' }}>
              <span className="flex items-center justify-between">
                <span className="grid place-items-center rounded-full" style={{ width: 46, height: 46, background: 'rgba(243,236,226,.07)', border: '1px solid rgba(243,236,226,.14)' }}>{s.icon}</span>
                <Arrow width={16} height={16} style={{ color: 'var(--muted)' }} />
              </span>
              <span>
                <span className="block" style={{ fontSize: 12.5, color: 'var(--muted)' }}>{s.label}</span>
                <span className="block" style={{ fontSize: 17, fontWeight: 600, wordBreak: 'break-word' }}>{s.value}</span>
              </span>
            </motion.a>
          ))}
        </div>
      </section>

      {instagramPosts.length > 0 && (
        <section style={{ padding: '100px var(--pad) 0' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 400, margin: '0 0 24px' }}>Latest on Instagram</h2>
          <div className="grid soc-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {instagramPosts.map((id) => (
              <iframe key={id} src={`https://www.instagram.com/p/${id}/embed`} title={`Instagram ${id}`} loading="lazy" allow="autoplay; encrypted-media" style={{ width: '100%', height: 560, border: 0, borderRadius: 14, background: '#fff' }} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </>
  )
}
