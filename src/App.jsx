import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Aperture, ArrowDown, ArrowRight, Camera, Instagram, Mail, MapPin, Menu, X, Disc3, Focus, ScanLine } from 'lucide-react'

const nav = [{label:'Street',href:'#street'},{label:'Portfolio',href:'#portfolio'},{label:'O meni',href:'#about'},{label:'Kontakt',href:'#contact'}]

function CameraArtwork() {
  return <div className="camera-stage" aria-hidden="true">
    <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
    <div className="camera-shadow"/>
    <div className="camera-body">
      <div className="viewfinder"/><div className="hot-shoe"/>
      <div className="camera-top"><span/><span/><span/></div>
      <div className="camera-grip"/>
      <div className="lens-outer"><div className="lens-ring"><div className="lens-glass"><div className="lens-glint"/></div></div></div>
      <div className="camera-mark">FB<span> / 01</span></div>
    </div>
    <div className="camera-caption"><span>ANALOG SOUL</span><span>35 MM · F/1.8</span></div>
    <div className="floating-dial"><Aperture size={22}/></div>
  </div>
}

function SectionLabel({number,children}) { return <div className="section-label"><span>{number}</span><i/>{children}</div> }

function App() {
  const [menuOpen,setMenuOpen] = useState(false)
  const [activeTab,setActiveTab] = useState('street')
  const closeMenu = () => setMenuOpen(false)
  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#top" onClick={closeMenu}><span className="brand-symbol"><Aperture size={22}/></span><span>FOTO <b>BUMBAR</b><small>PHOTOGRAPHY</small></span></a>
      <nav className="desktop-nav">{nav.map(n=><a key={n.href} href={n.href}>{n.label}</a>)}</nav>
      <a className="nav-cta" href="#contact">Zakaži fotografisanje <ArrowRight size={15}/></a>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Otvori meni">{menuOpen?<X/>:<Menu/>}</button>
    </header>
    <AnimatePresence>{menuOpen&&<motion.nav className="mobile-nav" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>{nav.map(n=><a key={n.href} href={n.href} onClick={closeMenu}>{n.label}<ArrowRight size={17}/></a>)}<a href="#contact" onClick={closeMenu}>Zakaži fotografisanje</a></motion.nav>}</AnimatePresence>}
    <main id="top">
      <section className="hero">
        <div className="hero-grain"/>
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{duration:.7}}><span className="eyebrow-dot"/> FOTOGRAFIJA SA KARAKTEROM <span>ZAJEČAR · SRBIJA</span></motion.div>
          <motion.h1 initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.85,delay:.12}}>Trenuci koji<br/>ostaju <em>zauvek.</em></motion.h1>
          <motion.p className="hero-text" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.25}}>Svet posmatram kroz objektiv. Ljude, ulice, male detalje i velike trenutke — beležim ih onako kako ih osećam.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.4}}><a className="button button-light" href="#portfolio">Pogledaj radove <ArrowRight size={16}/></a><a className="text-link" href="#about">Upoznaj fotografa <span>↗</span></a></motion.div>
          <div className="hero-foot"><span>01 — 06</span><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span></div>
        </div>
        <CameraArtwork/>
        <div className="hero-side-note">SVAKA FOTKA PRIČA VAŠU PRIČU</div>
      </section>
      <section className="intro-strip"><span>NE JURIM SAVRŠEN TRENUTAK.</span><p>ČEKAM ONAJ <i>PRAVI.</i></p><span>EST. WITH PASSION · ZAJEČAR</span></section>
      <section className="work-section section-pad" id="street">
        <SectionLabel number="01">AUTORSKI RADOVI</SectionLabel>
        <div className="section-heading"><div><h2>Ulica ima<br/><em>svoju priču.</em></h2></div><p>Street fotografija, svetlo, senke i detalji koji često prođu neprimećeno. Moj pogled na svet — bez scenarija.</p></div>
        <div className="gallery-placeholder street-placeholder"><div className="placeholder-mark"><Aperture size={35}/></div><div><span>STREET COLLECTION</span><h3>Uskoro otkrivamo<br/>svaki kadar.</h3><p>Galerija autorskih fotografija biće povezana sa mojom kolekcijom.</p></div><div className="placeholder-count">01 / STREET</div></div>
        <a className="under-link" href="#contact">Zanima te određeni kadar? <ArrowRight size={16}/></a>
      </section>
      <section className="portfolio-section section-pad" id="portfolio">
        <SectionLabel number="02">FOTOGRAFISANJA</SectionLabel>
        <div className="section-heading"><div><h2>Vaši trenuci.<br/><em>Moj objektiv.</em></h2></div><p>Od spontanih portreta do događaja koje želite da pamtite. Bez forsiranja — sa osećajem za trenutak.</p></div>
        <div className="portfolio-tabs">{['sve','portreti','proslave','posebni dani'].map(t=><button className={activeTab===t?'selected':''} onClick={()=>setActiveTab(t)} key={t}>{t}</button>)}</div>
        <div className="portfolio-empty"><Camera size={27}/><span>PORTFOLIO SE PRIPREMA</span><p>Ovde će biti fotografije sa portreta, rođendana, krštenja, venčanja, matura i drugih posebnih događaja.</p></div>
      </section>
      <section className="gear-section section-pad">
        <div className="gear-copy"><SectionLabel number="03">IZA OBJEKTIVA</SectionLabel><h2>Mehanika.<br/><em>Magija.</em></h2><p>Volim fotografiju koja ima teksturu, karakter i priču. Od digitalnog senzora do analognog filma — svaki aparat ima svoj način da vidi svet.</p><a className="under-link" href="#about">Više o mom pristupu <ArrowRight size={16}/></a></div>
        <div className="gear-card"><div className="gear-card-top"><span>CAMERA NOTES / 001</span><Disc3 size={18}/></div><div className="gear-illustration"><div className="film-roll"><div className="film-hole"/><div className="film-label">35<br/><small>MM</small></div></div><div className="lens-stand"><div className="lens-top"/><div className="lens-rings"/><div className="lens-bottom"/></div><div className="gear-glow"/></div><div className="gear-card-bottom"><span>ANALOG PHOTOGRAPHY</span><span>LIGHT · TIME · MEMORY</span></div></div>
      </section>
      <section className="about-section section-pad" id="about">
        <SectionLabel number="04">ČOVEK IZA KAMERE</SectionLabel>
        <div className="about-grid"><div className="about-monogram">D<span>V.</span><small>FOTO BUMBAR</small></div><div className="about-copy"><h2>Zdravo, ja sam<br/><em>David.</em></h2><p>Fotografija je za mene mnogo više od pritiskanja okidača. To je način da zastanem, primetim ono što drugi možda ne vide i sačuvam osećaj jednog trenutka.</p><p>Volim autentičnost, prirodno svetlo i fotografije koje ne moraju mnogo da objašnjavaju. Bilo da je u pitanju ulica, portret ili važan porodični događaj — cilj mi je da zabeležim priču, a ne samo prizor.</p><div className="about-signature">David Vlajić <span>— fotograf</span></div></div></div>
      </section>
      <section className="contact-section section-pad" id="contact">
        <SectionLabel number="05">HAJDE DA ZABELEŽIMO NEŠTO</SectionLabel>
        <div className="contact-grid"><div><h2>Svaka priča<br/>počinje <em>jednim</em><br/><em>javljanjem.</em></h2><p>Piši mi o ideji, datumu ili događaju. Dogovorićemo detalje i pronaći pravi način da tvoj trenutak ostane sačuvan.</p><a className="button button-light" href="mailto:foto.d.bumbar@gmail.com?subject=Upit%20za%20fotografisanje">Pošalji upit <ArrowRight size={16}/></a></div><div className="contact-details"><a href="mailto:foto.d.bumbar@gmail.com"><Mail/><span><small>EMAIL</small>foto.d.bumbar@gmail.com</span><ArrowRight/></a><a href="https://instagram.com/foto.bumbar" target="_blank" rel="noreferrer"><Instagram/><span><small>INSTAGRAM</small>@foto.bumbar</span><ArrowRight/></a><div className="contact-detail"><MapPin/><span><small>LOKACIJA</small>Zaječar, Srbija<br/><small>Fotografisanja u Zaječaru i okolini</small></span></div><div className="contact-detail"><Focus/><span><small>CENE I REZERVACIJE</small>Na upit — javi se za ponudu i slobodne termine.</span></div></div></div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#top"><span className="brand-symbol"><Aperture size={21}/></span><span>FOTO <b>BUMBAR</b><small>PHOTOGRAPHY</small></span></a><span>© {new Date().getFullYear()} FOTO BUMBAR · DAVID VLAJIĆ</span><a href="#top">NA VRH ↑</a></footer>
  </div>
}

export default App