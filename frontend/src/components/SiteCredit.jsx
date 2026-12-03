// The studio credit at the foot of the home page: a card everyone passes, whose button opens the
// studio's site once LEAF_URL is set (the loading screen in index.html names the studio too).
import Icon from './Icon.jsx'

export const LEAF_URL = ''

export default function SiteCredit() {
  const inner = <>
    <span className="ff-credit-t"><small>Designed &amp; developed by</small><b>Leaf Creationism</b></span>
    {LEAF_URL && <span className="ff-credit-go">Visit<Icon name="chevronRight" /></span>}
  </>
  return LEAF_URL
    ? <a className="ff-credit" href={LEAF_URL} target="_blank" rel="noopener">{inner}</a>
    : <div className="ff-credit">{inner}</div>
}
