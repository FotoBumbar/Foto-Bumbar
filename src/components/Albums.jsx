import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, FolderOpen } from 'lucide-react'
import { Photo, SectionHead } from './ui.jsx'

export function Albums({ albums, onOpenAlbum }) {
  return (
    <section className="albums" id="albumi">
      <div className="container">
        <SectionHead
          eyebrow="Albumi"
          title={<>Priče u <em>kolekcijama.</em></>}
          text="Albumi se prave automatski iz Google Drive foldera. Svaki novi podfolder postaje novi album na sajtu."
        />
        <div className="albums-grid">
          {albums.map((album, i) => (
            <motion.button
              type="button"
              key={album.title}
              className="album"
              onClick={() => onOpenAlbum(album)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              aria-label={`Otvori album ${album.title}, ${album.photos.length} fotografija`}
            >
              <div className="album-stack" aria-hidden="true">
                {album.photos.slice(0, 3).reverse().map((photo, idx) => (
                  <div className={`album-sheet sheet-${idx}`} key={photo.id}><Photo photo={photo} /></div>
                ))}
              </div>
              <div className="album-meta">
                <span>{album.subtitle}</span>
                <h3>{album.title}</h3>
                <p>{album.photos.length} fotografija</p>
              </div>
            </motion.button>
          ))}
          {!albums.length && (
            <div className="empty"><FolderOpen size={28} aria-hidden="true" /><p>Albumi se učitavaju iz Drive-a…</p></div>
          )}
        </div>
      </div>
    </section>
  )
}

export function AlbumView({ album, onClose, onOpen }) {
  const [visible, setVisible] = useState(36)
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <motion.div className="album-view" role="dialog" aria-modal="true" aria-label={`Album ${album.title}`}
      initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
      <div className="album-view-bar">
        <button type="button" className="btn btn-light btn-sm" onClick={onClose}><ArrowLeft size={16} aria-hidden="true" /> Nazad</button>
        <div><span>{album.subtitle}</span><h2>{album.title}</h2></div>
        <p>{album.photos.length} fotografija</p>
      </div>
      <div className="container">
        <div className="masonry">
          {album.photos.slice(0, visible).map((photo, i) => (
            <div className="masonry-item" key={photo.id}><Photo photo={photo} onClick={() => onOpen(album.photos, i)} /></div>
          ))}
        </div>
        {visible < album.photos.length && (
          <div className="gallery-foot"><button type="button" className="btn btn-light" onClick={() => setVisible((v) => v + 36)}>Prikaži još</button></div>
        )}
      </div>
    </motion.div>
  )
}
