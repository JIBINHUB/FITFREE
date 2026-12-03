// The home page's photo gallery: each picture opens the Exercises page narrowed to what it shows.
import { t } from '../lib/i18n.js'
import Icon from './Icon.jsx'

const SHOTS = [
  { img: 'squat', name: 'Legs', preset: { bp: 'upper legs' }, at: '50% 22%' },
  { img: 'row', name: 'Back', preset: { bp: 'back' }, at: '50% 15%' },
  { img: 'kettlebell', name: 'Shoulders', preset: { bp: 'shoulders' }, at: '50% 12%' },
  { img: 'arms', name: 'Arms', preset: { bp: 'upper arms' }, at: '50% 30%' },
  { img: 'core', name: 'Core', preset: { bp: 'waist' }, at: '50% 15%' },
  { img: 'power', name: 'Power', preset: { cat: ['plyometrics'] }, at: '50% 25%' },
  { img: 'dumbbells', name: 'Strength', preset: { cat: ['strength'] }, at: '50% 12%' },
]

export default function Showcase({ onOpen }) {
  return <div className="ff-show">
    <div className="ff-show-head"><h3>{t('Train with intent.')}</h3><p>{t('Pick a focus.')}</p></div>
    <div className="ff-show-grid">
      {SHOTS.map((s, i) => <button key={s.img} type="button" onClick={() => onOpen(s.preset)}>
        <img src={`photos/${s.img}.jpg`} alt="" loading="lazy" decoding="async" style={{ objectPosition: s.at }} />
        <span><small>{String(i + 1).padStart(2, '0')}</small>{t(s.name)}<b><Icon name="chevronRight" /></b></span>
      </button>)}
    </div>
  </div>
}
