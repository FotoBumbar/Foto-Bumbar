import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { MiniLogo } from './AnimatedLogo.jsx'

export const NAV = [
  { label: 'Street', href: '#street' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Usluge', href: '#usluge' },
  { label: 'Albumi', href: '#albumi' },
  { label: 'Oprema', href: '#oprema' },
  { label: 'O meni', href: '#o-meni' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > window.innerHeight * 0.6))

  return (
    <header className={`header ${scrolled || open ? 'is-solid' : ''}`}>
      <div className="header-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)} aria-label="Foto Bumbar — početak">
          <MiniLogo />
          <span className="brand-name">Foto Bumbar</span>
        </a>
        <nav className="nav" aria-label="Glavna navigacija">
          {NAV.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="btn btn-honey btn-sm header-cta" href="#kontakt">Kontakt</a>
        <button type="button" className="menu-btn" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? 'Zatvori meni' : 'Otvori meni'}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobilna navigacija"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {[...NAV, { label: 'Kontakt', href: '#kontakt' }].map((item, i) => (
              <motion.a key={item.href} href={item.href} onClick={() => setOpen(false)} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                {item.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
