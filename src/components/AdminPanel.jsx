import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUp, Check, LockKeyhole, X } from 'lucide-react'
import { Chips } from './ui.jsx'

const MAX = 24

export function AdminPanel({ feed, onClose }) {
  const [token, setToken] = useState('')
  const [selected, setSelected] = useState(feed.featuredIds)
  const [tab, setTab] = useState('Street')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(60)
  const [status, setStatus] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  const byId = useMemo(() => new Map([...feed.rawStreet, ...feed.rawPortfolio].map((p) => [p.id, p])), [feed.rawStreet, feed.rawPortfolio])
  const source = tab === 'Street' ? feed.rawStreet : feed.rawPortfolio
  const filtered = source.filter((p) => `${p.name} ${p.album}`.toLowerCase().includes(query.toLowerCase()))

  const toggle = (id) => setSelected((list) => (list.includes(id) ? list.filter((x) => x !== id) : list.length >= MAX ? list : [...list, id]))
  const move = (i, dir) => setSelected((list) => {
    const next = [...list]
    const j = i + dir
    if (j < 0 || j >= next.length) return list
    ;[next[i], next[j]] = [next[j], next[i]]
    return next
  })

  const save = async () => {
    setSaving(true)
    setStatus(null)
    try {
      const response = await fetch('/api/featured', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, ids: selected }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok || !data.ok) throw new Error(data.error || 'Izbor nije sačuvan.')
      setStatus({ ok: true, text: 'Sačuvano. Izmene se na sajtu pojavljuju za najviše 5 minuta.' })
      feed.mutate()
    } catch (error) {
      setStatus({ ok: false, text: error.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <motion.div className="admin" role="dialog" aria-modal="true" aria-labelledby="admin-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="admin-box" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        <div className="admin-head">
          <div>
            <p className="admin-kicker"><LockKeyhole size={14} aria-hidden="true" /> Privatno</p>
            <h2 id="admin-title">Fotografije na vrhu</h2>
            <p>Izaberi do {MAX} fotografija koje idu prve — u izdvojeno, Street i Portfolio. Sve ostale se prikazuju nasumično.</p>
          </div>
          <button type="button" className="lb-btn" onClick={onClose} aria-label="Zatvori administraciju"><X size={18} /></button>
        </div>

        {!feed.adminEnabled && (
          <p className="admin-warn">Čuvanje zahteva povezan Google Apps Script (promenljiva <code>VITE_DRIVE_FEED_URL</code> u Vercel-u). Fotografije se već učitavaju direktno iz Drive-a.</p>
        )}

        <div className="admin-selected">
          <h3>Izabrano · {selected.length}/{MAX}</h3>
          {selected.length === 0 && <p className="admin-muted">Još ništa nije izabrano.</p>}
          <ol>
            {selected.map((id, i) => {
              const photo = byId.get(id)
              if (!photo) return null
              return (
                <li key={id}>
                  <img src={photo.thumb} alt="" referrerPolicy="no-referrer" />
                  <span>{i + 1}. {photo.name}</span>
                  <button type="button" onClick={() => move(i, -1)} aria-label="Pomeri gore"><ArrowUp size={14} /></button>
                  <button type="button" onClick={() => move(i, 1)} aria-label="Pomeri dole"><ArrowDown size={14} /></button>
                  <button type="button" onClick={() => toggle(id)} aria-label="Ukloni"><X size={14} /></button>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="admin-tools">
          <Chips label="admin" options={['Street', 'Portfolio']} value={tab} onChange={(v) => { setTab(v); setLimit(60) }} />
          <label className="sr-only" htmlFor="admin-search">Pretraga fotografija</label>
          <input id="admin-search" className="admin-input" placeholder="Pretraži po nazivu…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>

        <div className="admin-grid">
          {filtered.slice(0, limit).map((photo) => {
            const chosen = selected.includes(photo.id)
            return (
              <button type="button" key={photo.id} className={`admin-photo ${chosen ? 'is-chosen' : ''}`} onClick={() => toggle(photo.id)} aria-pressed={chosen} aria-label={`${chosen ? 'Ukloni' : 'Izaberi'} ${photo.name}`}>
                <img src={photo.thumb} alt="" loading="lazy" referrerPolicy="no-referrer" />
                {chosen && <span className="admin-check"><Check size={14} /></span>}
              </button>
            )
          })}
        </div>
        {limit < filtered.length && <button type="button" className="btn btn-light btn-sm admin-more" onClick={() => setLimit((v) => v + 60)}>Prikaži još ({filtered.length - limit})</button>}

        <div className="admin-save">
          <label className="sr-only" htmlFor="admin-token">Administratorski token</label>
          <input id="admin-token" type="password" className="admin-input" placeholder="Administratorski token (min. 16 znakova)" value={token} onChange={(e) => setToken(e.target.value)} autoComplete="off" />
          <button type="button" className="btn btn-honey" disabled={saving || token.length < 16 || !feed.adminEnabled} onClick={save}>{saving ? 'Čuvam…' : 'Sačuvaj izbor'}</button>
        </div>
        {status && <p className={`admin-status ${status.ok ? 'is-ok' : 'is-err'}`} role="status">{status.text}</p>}
      </motion.div>
    </motion.div>
  )
}
