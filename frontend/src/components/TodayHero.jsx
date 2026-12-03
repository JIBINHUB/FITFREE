// FIT FREE's home hero: a large headline, filter pills and today's session as a photo card with a
// frosted label and a round lime button. A photo you have the right to use goes in public/hero.jpg;
// without one the card shows a plain backdrop with the mark.
import { useState } from 'react'
import { t, tn } from '../lib/i18n.js'
import { presetLibrary } from '../lib/library-preset.js'
import { exName } from '../lib/wrapped-cards.js'
import { BrandMark } from './BrandLogo.jsx'
import Icon from './Icon.jsx'

// The photo cards under the hero, each opening the Exercises page narrowed to that kind.
const KINDS = [
  { img: 'strength.jpg', name: 'strength', cat: ['strength'] },
  { img: 'cardio.jpg', name: 'cardio', cat: ['cardio'] },
  { img: 'mobility.jpg', name: 'mobility', cat: ['mobility', 'stretching'] },
]

export default function TodayHero({ title, routines, facts, action, onAction, onTab }) {
  const [photo, setPhoto] = useState(true)
  const ex = routines.flatMap(r => r.ex || [])
  const names = ex.slice(0, 3).map(e => exName(e.id)).join(' · ')
  return <section className="ff-hero" aria-label={t('Today')}>
    <h2 className="ff-headline">{action}</h2>
    <div className="ff-filters">
      <button type="button" className="on" aria-current="page">{t('Today')}</button>
      <button type="button" onClick={() => onTab('/plan')}>{t('Plan')}</button>
      <button type="button" onClick={() => onTab('/stats')}>{t('Stats')}</button>
      <button type="button" onClick={() => onTab('/library')}>{t('Exercises')}</button>
    </div>
    <div className="ff-card">
      <BrandMark height={110} color="#fff" className="ff-card-mark" />
      {photo && <img src="hero.jpg" alt="" onError={() => setPhoto(false)} />}
      <div className="ff-top">
        <span className="ff-pill">{facts[0]}</span>
        {ex.length > 0 && <span className="ff-pill white"><Icon name="clock" />{tn('{0} exercise', '{0} exercises', ex.length)}</span>}
      </div>
      <div className="ff-bottom">
        <div><small>{names || facts[facts.length - 1]}</small><h2>{title}</h2></div>
        <button type="button" className="ff-go" onClick={onAction} aria-label={action}><Icon name="chevronRight" /></button>
      </div>
    </div>
    <div className="ff-kinds">
      {KINDS.map(k => <button key={k.name} type="button" onClick={() => { presetLibrary(k.cat); onTab('/library') }}>
        <img src={k.img} alt="" loading="lazy" decoding="async" />
        <span className="capitalize">{t(k.name)}</span>
      </button>)}
    </div>
  </section>
}
