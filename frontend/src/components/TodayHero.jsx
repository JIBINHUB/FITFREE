// FIT FREE's home hero: a full-width sky photo with the header on it, a dotted arc of three goals,
// a short lime headline and the day's one action. Under it, the photo gallery (Showcase.jsx).
import { t } from '../lib/i18n.js'
import { presetLibrary } from '../lib/library-preset.js'
import Icon from './Icon.jsx'
import Showcase from './Showcase.jsx'

export default function TodayHero({ header, action, onAction, onTab }) {
  const toKind = preset => () => { presetLibrary(preset); onTab('/library') }
  const goals = [
    [t('Strength'), toKind({ cat: ['strength'] })],
    [t('Mobility'), toKind({ cat: ['mobility', 'stretching'] })],
    [t('Progress'), () => onTab('/stats')],
  ]
  const opts = [
    ['dumbbell', t('Exercises'), t('5,600+ moves'), '/library'],
    ['calendar', t('Plan'), t('Your week'), '/plan'],
    ['trophy', t('Programmes'), t('Guided blocks'), '/plan/programmes'],
    ['chart', t('Progress'), t('Stats & records'), '/stats'],
  ]
  return <section className="ff-hero" aria-label={t('Today')}>
    <div className="ff-sky">
      <img className="ff-sky-photo" src="hero-stretch.jpg" alt="" />
      {header}
      <div className="ff-arc">
        <svg viewBox="0 0 300 600" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M290 6C130 6 10 138 10 300s120 294 280 294" /></svg>
        {goals.map(([name, go], i) => <button key={name} type="button" className={'g' + i} onClick={go}><i />{name}</button>)}
      </div>
      {/* Depth: the headline sits on the sky, and the cut-out of her (same size and crop as the
          photo) lies over it, so her raised arms pass in front of the words. */}
      <div className="ff-sky-title">
        <h2>{t('Feel stronger.')}</h2>
      </div>
      <img className="ff-sky-photo ff-sky-cut" src="hero-stretch-cut.png" alt="" aria-hidden="true" />
      <div className="ff-sky-fade" aria-hidden="true" />
      <div className="ff-sky-copy">
        <button type="button" className="ff-cta" onClick={onAction}>{action}<span><Icon name="chevronRight" /></span></button>
        <div className="ff-opts">
          {opts.map(([icon, name, sub, to]) => <button key={to} type="button" onClick={() => onTab(to)}>
            <Icon name={icon} /><b>{name}</b><small>{sub}</small>
          </button>)}
        </div>
      </div>
    </div>
    <Showcase onOpen={preset => toKind(preset)()} />
  </section>
}
