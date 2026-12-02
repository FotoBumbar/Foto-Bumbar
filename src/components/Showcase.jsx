import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Photo, Eyebrow } from './ui.jsx'

export function FilmStrip({ photos, loading }) {
  const frames = photos.length ? photos.slice(0, 14) : Array.from({ length: 10 }, (_, i) => ({ id: `ph-${i}`, placeholder: true }))
  const loop = [...frames, ...frames]
  return (
    <section className="filmstrip" aria-label="Filmska traka sa fotografijama">
      <div className="filmstrip-track">
        {loop.map((photo, i) => (
          <div className="frame" key={`${photo.id}-${i}`} aria-hidden={i >= frames.length}>
            {photo.placeholder ? <div className={`frame-empty ${loading ? 'is-loading' : ''}`} /> : <Photo photo={photo} />}
            <span className="frame-num">{String((i % frames.length) + 1).padStart(2, '0')}A</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Showcase({ photos, onOpen }) {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useLayoutEffect(() => {
    const measure = () => {
      if (trackRef.current) setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [photos.length])

  if (!photos.length) return null
  const items = photos.slice(0, 10)

  return (
    <section ref={sectionRef} className="showcase" id="izdvojeno" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="showcase-sticky">
        <div className="showcase-head container">
          <Eyebrow>Izdvojeno</Eyebrow>
          <h2 className="display">Odabrani <em>kadrovi.</em></h2>
        </div>
        <motion.div ref={trackRef} className="showcase-track" style={{ x }}>
          {items.map((photo, i) => (
            <figure className="showcase-card" key={photo.id}>
              <Photo photo={photo} onClick={() => onOpen(items, i)} eager={i < 3} />
              <figcaption><span>{String(i + 1).padStart(2, '0')}</span>{photo.album}</figcaption>
            </figure>
          ))}
        </motion.div>
        <div className="showcase-progress container" aria-hidden="true"><motion.span style={{ width: bar }} /></div>
      </div>
    </section>
  )
}
