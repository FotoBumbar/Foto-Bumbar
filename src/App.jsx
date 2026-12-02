import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useFeed } from './lib/useFeed.js'
import { Header } from './components/Header.jsx'
import { Hero, Statement } from './components/Hero.jsx'
import { FilmStrip, Showcase } from './components/Showcase.jsx'
import { About } from './components/About.jsx'
import { Gallery } from './components/Gallery.jsx'
import { Services } from './components/Services.jsx'
import { Albums, AlbumView } from './components/Albums.jsx'
import { Cameras } from './components/Cameras.jsx'
import { Contact, Process } from './components/Contact.jsx'
import { Footer, Lightbox } from './components/Lightbox.jsx'
import { AdminPanel } from './components/AdminPanel.jsx'

export default function App() {
  const feed = useFeed()
  const [viewer, setViewer] = useState(null)
  const [album, setAlbum] = useState(null)
  const [adminOpen, setAdminOpen] = useState(false)
  const [service, setService] = useState('')

  const openPhoto = useCallback((list, index) => setViewer({ list, index }), [])
  const closeViewer = useCallback(() => setViewer(null), [])
  const changeViewer = useCallback((index) => setViewer((v) => (v ? { ...v, index } : v)), [])
  const closeAlbum = useCallback(() => setAlbum(null), [])
  const closeAdmin = useCallback(() => setAdminOpen(false), [])
  const requestService = useCallback((name) => {
    setService(name)
    document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const total = feed.rawStreet.length + feed.rawPortfolio.length

  return (
    <>
      <a className="skip-link" href="#street">Preskoči na galeriju</a>
      <Header />
      <main>
        <Hero />
        <Statement />
        <FilmStrip photos={feed.highlights} loading={feed.loading} />
        <About count={total} />
        <Showcase photos={feed.highlights} onOpen={openPhoto} />
        <Gallery
          id="street"
          eyebrow="Autorski radovi · Street"
          title={<>Ulica ima <em>svoju priču.</em></>}
          text="Svetlo, senke i detalji koji često prođu neprimećeno. Moj pogled na svet — bez scenarija."
          photos={feed.street}
          albums={feed.subAlbums.street}
          loading={feed.loading}
          error={feed.error}
          onOpen={openPhoto}
        />
        <Services photos={feed.portfolio} onRequest={requestService} />
        <Gallery
          id="portfolio"
          tone="light"
          eyebrow="Portfolio"
          title={<>Ljudi, slavlja <em>i emocije.</em></>}
          text="Portreti, rođendani, proslave, krštenja i mature. Prirodno, nenametljivo i sa pažnjom prema svakom detalju."
          photos={feed.portfolio}
          albums={feed.subAlbums.portfolio}
          loading={feed.loading}
          error={feed.error}
          onOpen={openPhoto}
        />
        <Albums albums={feed.albums} onOpenAlbum={setAlbum} />
        <Cameras />
        <Process />
        <Contact service={service} setService={setService} />
      </main>
      <Footer onAdmin={() => setAdminOpen(true)} updatedAt={feed.updatedAt} />

      <AnimatePresence>{album && <AlbumView key="album" album={album} onClose={closeAlbum} onOpen={openPhoto} />}</AnimatePresence>
      <AnimatePresence>{viewer && <Lightbox key="lightbox" viewer={viewer} onClose={closeViewer} onChange={changeViewer} />}</AnimatePresence>
      <AnimatePresence>{adminOpen && <AdminPanel key="admin" feed={feed} onClose={closeAdmin} />}</AnimatePresence>
    </>
  )
}
