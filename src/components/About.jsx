import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Instagram, MapPin } from 'lucide-react'
import { Eyebrow, Reveal } from './ui.jsx'

export function About({ count }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const clip = useTransform(scrollYProgress, [0, 0.35], ['inset(18% 12% 18% 12% round 32px)', 'inset(0% 0% 0% 0% round 28px)'])

  const stats = [
    { value: count ? `${count}+` : '400+', label: 'fotografija u arhivi' },
    { value: '2', label: 'sveta: ulica i ljudi' },
    { value: '∞', label: 'ljubavi prema filmu' },
  ]

  return (
    <section className="about" id="o-meni" ref={ref}>
      <div className="container about-grid">
        <motion.div className="about-photo" style={{ clipPath: clip }}>
          <motion.img
            src="/images/david.jpg"
            alt="David Vlajić, fotograf Foto Bumbar, u svetlom odelu ispred zelenog zida od cigle sa grafitima"
            style={{ y, scale: 1.18 }}
            width="1024"
            height="1536"
            loading="lazy"
          />
          <span className="about-tag">David Vlajić · Foto Bumbar</span>
        </motion.div>
        <div className="about-copy">
          <Reveal><Eyebrow>O meni</Eyebrow></Reveal>
          <Reveal delay={0.05}><h2 className="display">Zdravo, ja sam <em>David.</em></h2></Reveal>
          <Reveal delay={0.1}>
            <p className="lead">
              Fotografija je za mene mnogo više od pritiskanja okidača. To je način da zastanem, primetim ono što drugi ne vide i sačuvam osećaj jednog trenutka.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="body">
              Na ulici tražim svetlo, senke i slučajne priče — bez scenarija. Kada fotografišem ljude, cilj mi je isti: prirodno, nenametljivo i iskreno. Bilo da je portret, rođendan, krštenje ili matura, beležim priču, a ne samo prizor.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
            ))}
          </Reveal>
          <Reveal delay={0.25} className="about-links">
            <a href="https://instagram.com/foto.bumbar" target="_blank" rel="noreferrer"><Instagram size={16} aria-hidden="true" /> @foto.bumbar</a>
            <span><MapPin size={16} aria-hidden="true" /> Zaječar i okolina</span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
