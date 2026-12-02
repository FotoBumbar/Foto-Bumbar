import { useState } from 'react'
import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 40, className, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </Tag>
  )
}

export function Eyebrow({ children, tone }) {
  return <p className={`eyebrow ${tone === 'dark' ? 'eyebrow-dark' : ''}`}><span className="eyebrow-dot" aria-hidden="true" />{children}</p>
}

export function SectionHead({ eyebrow, title, text, tone }) {
  return (
    <div className="section-head">
      <Reveal><Eyebrow tone={tone}>{eyebrow}</Eyebrow></Reveal>
      <Reveal delay={0.05}><h2 className="display">{title}</h2></Reveal>
      {text && <Reveal delay={0.12}><p className="lead">{text}</p></Reveal>}
    </div>
  )
}

export function Photo({ photo, onClick, eager = false, className = '' }) {
  const [loaded, setLoaded] = useState(false)
  const [src, setSrc] = useState(photo.thumb)
  const alt = photo.album ? `${photo.album} — fotografija Foto Bumbar` : 'Fotografija Foto Bumbar'
  const img = (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => { if (photo.fallbackThumb && src !== photo.fallbackThumb) setSrc(photo.fallbackThumb) }}
    />
  )
  if (!onClick) return <div className={`photo ${loaded ? 'is-loaded' : ''} ${className}`}>{img}</div>
  return (
    <button type="button" className={`photo ${loaded ? 'is-loaded' : ''} ${className}`} onClick={onClick} aria-label="Otvori fotografiju u punoj veličini">
      {img}
    </button>
  )
}

export function Chips({ options, value, onChange, label }) {
  return (
    <div className="chips" role="tablist" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          role="tab"
          aria-selected={value === option}
          className={`chip ${value === option ? 'is-active' : ''}`}
          onClick={() => onChange(option)}
        >
          {value === option && <motion.span layoutId={`chip-${label}`} className="chip-bg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
          <span className="chip-label">{option}</span>
        </button>
      ))}
    </div>
  )
}
