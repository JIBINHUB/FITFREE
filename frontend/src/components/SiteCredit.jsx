// The studio credit at the foot of the home page: a card everyone passes, whose button opens the
// studio's site once LEAF_URL is set (the loading screen in index.html names the studio too).
import Icon from './Icon.jsx'

export const LEAF_URL = ''

export default function SiteCredit() {
  const inner = <>
    <span className="ff-credit-t"><small>Designed &amp; developed by</small><b>Leaf <em>Creationism</em></b></span>
    {LEAF_URL && <span className="ff-credit-go">Visit<Icon name="chevronRight" /></span>}
    {/* Cut out of her photo, she rises over the card's top edge; the card's bottom crops her. */}
    <img className="ff-credit-cut" src="photos/credit-photo.png" alt="" loading="lazy" decoding="async" />
  </>
  return LEAF_URL
    ? <a className="ff-credit" href={LEAF_URL} target="_blank" rel="noopener">{inner}</a>
    : <div className="ff-credit">{inner}</div>
}
