import { ArrowRight, Instagram, Mail, MapPin, Tag } from 'lucide-react'
import { Reveal, SectionHead } from './ui.jsx'
import { SERVICES } from './Services.jsx'

const EMAIL = 'foto.d.bumbar@gmail.com'

const STEPS = [
  { n: '01', title: 'Upit', text: 'Pošalji ideju, datum i lokaciju.' },
  { n: '02', title: 'Dogovor', text: 'Dogovaramo stil, trajanje i ponudu.' },
  { n: '03', title: 'Fotografisanje', text: 'Opušteno, prirodno, bez poziranja na silu.' },
  { n: '04', title: 'Isporuka', text: 'Obrađene fotografije u online galeriji.' },
]

export function Process() {
  return (
    <section className="process" id="proces">
      <div className="container">
        <SectionHead eyebrow="Kako radimo" tone="dark" title={<>Jednostavno. <em>Od upita do albuma.</em></>} />
        <div className="process-grid">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08} className="step">
              <span>{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact({ service, setService }) {
  const submit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = `Upit: ${form.get('service') || 'fotografisanje'}`
    const body = [
      `Ime: ${form.get('name')}`,
      `Kontakt: ${form.get('reply')}`,
      `Usluga: ${form.get('service')}`,
      `Datum: ${form.get('date') || 'nije određen'}`,
      '',
      form.get('message'),
    ].join('\n')
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="contact" id="kontakt">
      <div className="container contact-grid">
        <div>
          <SectionHead
            eyebrow="Kontakt"
            title={<>Hajde da zabeležimo <em>nešto.</em></>}
            text="Piši mi o ideji, datumu ili događaju. Odgovaram u najkraćem roku sa ponudom i slobodnim terminima."
          />
          <Reveal className="contact-details">
            <a href={`mailto:${EMAIL}`}><Mail size={18} aria-hidden="true" /><span><small>Email</small>{EMAIL}</span></a>
            <a href="https://instagram.com/foto.bumbar" target="_blank" rel="noreferrer"><Instagram size={18} aria-hidden="true" /><span><small>Instagram</small>@foto.bumbar</span></a>
            <a href="https://www.google.com/maps/search/?api=1&query=Zaje%C4%8Dar%2C+Serbia" target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden="true" /><span><small>Lokacija</small>Zaječar, Srbija · dolazim i u okolinu</span></a>
            <div><Tag size={18} aria-hidden="true" /><span><small>Cene</small>Na upit — ponuda po vašoj ideji</span></div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form className="form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="name">Ime i prezime</label>
              <input id="name" name="name" required autoComplete="name" placeholder="Vaše ime" />
            </div>
            <div className="field">
              <label htmlFor="reply">Email ili telefon</label>
              <input id="reply" name="reply" required autoComplete="email" placeholder="Kako da vam odgovorim" />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="service">Usluga</label>
                <select id="service" name="service" value={service} onChange={(e) => setService(e.target.value)} required>
                  <option value="" disabled>Izaberite uslugu</option>
                  {SERVICES.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                  <option value="Nešto drugo">Nešto drugo</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="date">Datum (opciono)</label>
                <input id="date" name="date" type="date" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">Poruka</label>
              <textarea id="message" name="message" rows={5} required placeholder="Ideja, lokacija, broj osoba…" />
            </div>
            <button type="submit" className="btn btn-honey">Pošalji upit <ArrowRight size={16} aria-hidden="true" /></button>
            <p className="form-note">Otvara vašu email aplikaciju sa popunjenom porukom.</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
