import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Eyebrow, Reveal } from './ui.jsx'

const CAMERAS = [
  { tag: 'Digital', name: 'Digitalni DSLR', spec: '35 mm · f/1.8', text: 'Svakodnevni alat za portrete i događaje. Brz, pouzdan i dovoljno tih da ne pokvari trenutak.', img: '/images/cameras/digital-dslr.png' },
  { tag: 'Analog', name: 'Analogni SLR', spec: '35 mm film · 50 mm', text: 'Mehanika bez baterija i bez žurbe. Svaki snimak se računa, a strpljenje postaje deo kadra.', img: '/images/cameras/film-slr.png' },
  { tag: 'Srednji format', name: 'Twin-lens reflex', spec: '6×6 · 120 film', text: 'Gledaš odozgo, kadriraš u kvadratu. Stari zanat koji uči kompoziciji bolje od bilo kog tutorijala.', img: '/images/cameras/tlr.png' },
  { tag: 'Film', name: 'Rolna filma', spec: 'ISO 400 · 36 snimaka', text: 'Zrno, toplina i iznenađenje posle razvijanja. Ljubav prema filmu oblikuje i moj digitalni stil.', img: '/images/cameras/film-roll.png' },
]

export function Cameras() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 10])
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5])
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(CAMERAS.length - 1, Math.floor(v * CAMERAS.length))))
  const camera = CAMERAS[active]

  return (
    <section className="cameras" id="oprema">
      <div className="cameras-desktop" ref={ref} style={{ height: `${CAMERAS.length * 90 + 10}vh` }}>
        <div className="cameras-sticky container">
          <div className="cameras-copy">
            <Eyebrow>Iza objektiva</Eyebrow>
            <h2 className="display">Mehanika. <em>Magija.</em></h2>
            <ol className="cameras-list">
              {CAMERAS.map((c, i) => (
                <li key={c.name} className={i === active ? 'is-active' : ''}>
                  <span className="cameras-index">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{c.name}</strong>
                    <AnimatePresence initial={false}>
                      {i === active && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45 }}>
                          <p>{c.text}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="cameras-stage">
            <motion.div className="cameras-glow" style={{ opacity: glow }} aria-hidden="true" />
            <AnimatePresence mode="popLayout">
              <motion.img
                key={camera.img}
                src={camera.img}
                alt={camera.name}
                style={{ rotate }}
                initial={{ opacity: 0, scale: 0.82, y: 60, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.08, y: -60, filter: 'blur(10px)' }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <div className="cameras-spec">
              <span>{camera.tag}</span>
              <strong>{camera.spec}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="cameras-mobile container">
        <Eyebrow>Iza objektiva</Eyebrow>
        <h2 className="display">Mehanika. <em>Magija.</em></h2>
        {CAMERAS.map((c, i) => (
          <Reveal key={c.name} className="camera-card" delay={i * 0.05}>
            <img src={c.img} alt={c.name} loading="lazy" />
            <span>{c.tag} · {c.spec}</span>
            <h3>{c.name}</h3>
            <p>{c.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
