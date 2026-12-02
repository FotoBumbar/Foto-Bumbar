import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, LockKeyhole, X } from 'lucide-react'
import { MiniLogo } from './AnimatedLogo.jsx'
import { NAV } from './Header.jsx'

export function Lightbox({ viewer, onClose, onChange }) {
  const { list, index } = viewer
  const photo = list[index]
  const go = (dir) => onChange((index + dir + list.length) % list.length)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange((index + 1) % list.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + list.length) % list.length)
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = previous }
  }, [index, list.length, onChange, onClose])

  if (!photo) return null

  return (
    <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Pregled fotografije" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <button type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Zatvori"><X size={20} /></button>
      <button type="button" className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Prethodna fotografija"><ChevronLeft size={22} /></button>
      <AnimatePresence mode="wait">
        <motion.img
          key={photo.id}
          src={photo.url}
          alt={`${photo.album} — fotografija Foto Bumbar`}
          referrerPolicy="no-referrer"
          onClick={(e) => e.stopPropagation()}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.4}
          onDragEnd={(_, info) => { if (info.offset.x < -80) go(1); else if (info.offset.x > 80) go(-1) }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.35 }}
        />
      </AnimatePresence>
      <button type="button" className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Sledeća fotografija"><ChevronRight size={22} /></button>
      <p className="lb-caption">{photo.album} · {index + 1} / {list.length}</p>
    </motion.div>
  )
}

export function Footer({ onAdmin, updatedAt }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a className="brand" href="#top"><MiniLogo /><span className="brand-name">Foto Bumbar</span></a>
        <nav aria-label="Footer navigacija">
          {NAV.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Foto Bumbar · David Vlajić · Zaječar</span>
          {updatedAt && <span>Galerija osvežena {new Date(updatedAt).toLocaleTimeString('sr-RS', { hour: '2-digit', minute: '2-digit' })}</span>}
          <button type="button" className="admin-trigger" onClick={onAdmin} aria-label="Administracija galerije"><LockKeyhole size={14} /></button>
        </div>
      </div>
    </footer>
  )
}
