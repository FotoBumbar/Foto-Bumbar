import { motion } from 'framer-motion'
import { ArrowUpRight, Briefcase, Cake, Church, GraduationCap, Heart, PartyPopper, ShoppingBag, User } from 'lucide-react'
import { Photo, SectionHead } from './ui.jsx'

export const SERVICES = [
  { name: 'Portreti', icon: User, text: 'Individualni, porodični i parovi — u gradu, prirodi ili na lokaciji po izboru.' },
  { name: 'Rođendani', icon: Cake, text: 'Dečiji i odrasli rođendani, spontane emocije i detalji proslave.' },
  { name: 'Proslave i događaji', icon: PartyPopper, text: 'Žurke, jubileji, koncerti i privatni događaji — nenametljivo i u pokretu.' },
  { name: 'Krštenja', icon: Church, text: 'Diskretno fotografisanje ceremonije i porodičnog slavlja.' },
  { name: 'Venčanja', icon: Heart, text: 'Priča vašeg dana, od pripreme do poslednjeg plesa.' },
  { name: 'Mature', icon: GraduationCap, text: 'Maturske večeri, grupne i individualne fotografije generacije.' },
  { name: 'Poslovni portreti', icon: Briefcase, text: 'Profesionalne fotografije za sajt, LinkedIn i timove.' },
  { name: 'Proizvodi i brendovi', icon: ShoppingBag, text: 'Fotografije za društvene mreže, kataloge i online prodaju.' },
]

export function Services({ photos, onRequest }) {
  return (
    <section className="services" id="usluge">
      <div className="container">
        <SectionHead
          eyebrow="Komercijalna fotografija"
          title={<>Vaši trenuci. <em>Moj objektiv.</em></>}
          text="Portreti ljudi, slavlja i događaji koje želite da pamtite. Cene su na upit — svaka priča je drugačija, pa ponudu pravim po vašoj ideji."
        />
        <div className="services-grid">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            const cover = photos.length ? photos[(i * 7) % photos.length] : null
            return (
              <motion.article
                key={service.name}
                className="service"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="service-media">{cover ? <Photo photo={cover} /> : <div className="service-media-empty" />}</div>
                <div className="service-body">
                  <span className="service-icon"><Icon size={18} aria-hidden="true" /></span>
                  <h3>{service.name}</h3>
                  <p>{service.text}</p>
                  <div className="service-foot">
                    <span>Cena na upit</span>
                    <button type="button" onClick={() => onRequest(service.name)} aria-label={`Pošalji upit za: ${service.name}`}>
                      Upit <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
