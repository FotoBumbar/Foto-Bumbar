import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Aperture, Plus } from 'lucide-react'
import { Chips, Photo, SectionHead } from './ui.jsx'

const PAGE = 24

export function Gallery({ id, eyebrow, title, text, photos, albums, loading, error, onOpen, tone }) {
  const [filter, setFilter] = useState('Sve')
  const [visible, setVisible] = useState(PAGE)
  const list = useMemo(() => (filter === 'Sve' ? photos : photos.filter((p) => p.album === filter)), [photos, filter])
  const shown = list.slice(0, visible)

  const changeFilter = (value) => { setFilter(value); setVisible(PAGE) }

  return (
    <section className={`gallery ${tone === 'light' ? 'gallery-light' : ''}`} id={id}>
      <div className="container">
        <SectionHead eyebrow={eyebrow} title={title} text={text} tone={tone === 'light' ? 'dark' : undefined} />
        {albums.length > 0 && <Chips label={id} options={['Sve', ...albums]} value={filter} onChange={changeFilter} />}

        {loading && <div className="masonry">{Array.from({ length: 8 }, (_, i) => <div key={i} className="skeleton" style={{ height: 220 + (i % 3) * 90 }} />)}</div>}

        {!loading && !list.length && (
          <div className="empty">
            <Aperture size={28} aria-hidden="true" />
            <p>{error ? 'Galerija se trenutno povezuje sa Google Drive-om. Pokušaj ponovo za koji minut.' : 'Ovde još nema fotografija.'}</p>
          </div>
        )}

        {!loading && list.length > 0 && (
          <>
            <motion.div layout className="masonry">
              <AnimatePresence initial={false}>
                {shown.map((photo, i) => (
                  <motion.div
                    key={photo.id}
                    className="masonry-item"
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.7, delay: (i % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Photo photo={photo} onClick={() => onOpen(list, i)} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
            <div className="gallery-foot">
              <span>{Math.min(visible, list.length)} / {list.length} fotografija</span>
              {visible < list.length && (
                <button type="button" className={`btn ${tone === 'light' ? 'btn-dark' : 'btn-light'}`} onClick={() => setVisible((v) => v + PAGE)}>
                  <Plus size={16} aria-hidden="true" /> Prikaži još
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
