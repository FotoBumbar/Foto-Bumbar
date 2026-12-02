import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { AnimatedLogo } from './AnimatedLogo.jsx'

const ease = [0.22, 1, 0.36, 1]

export function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82])
  const y = useTransform(scrollYProgress, [0, 1], [0, 140])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section ref={ref} className="hero" id="top">
      <motion.div className="hero-inner" style={{ scale, y, opacity }}>
        <AnimatedLogo />
        <motion.p className="hero-kicker" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8, ease }}>
          Fotograf · Zaječar, Srbija
        </motion.p>
        <motion.h1 className="hero-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 1, ease }}>
          Svaka fotka <em>priča priču.</em>
        </motion.h1>
        <motion.p className="hero-sub" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.9, ease }}>
          Ulica, ljudi i trenuci koji se ne ponavljaju. Autorska street fotografija i fotografisanje portreta, proslava i događaja.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.8, ease }}>
          <a className="btn btn-dark" href="#street">Pogledaj radove <ArrowRight size={16} aria-hidden="true" /></a>
          <a className="btn btn-outline-dark" href="#usluge">Zakaži fotografisanje</a>
        </motion.div>
      </motion.div>
      <a href="#manifest" className="scroll-cue" aria-label="Skroluj dalje"><span /></a>
    </section>
  )
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const blur = useTransform(progress, range, ['blur(6px)', 'blur(0px)'])
  return <motion.span className="word" style={{ opacity, filter: blur }}>{children}</motion.span>
}

export function Statement() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = 'Ne jurim savršen trenutak. Čekam onaj pravi — svetlo, pogled, senku koja prođe za sekund i više se ne vrati.'.split(' ')
  return (
    <section className="statement" id="manifest" ref={ref}>
      <p className="statement-text">
        {words.map((word, i) => {
          const start = i / words.length
          return <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>{word}</Word>
        })}
      </p>
    </section>
  )
}
