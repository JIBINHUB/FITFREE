// A quiet photo banner over a page: a short line on the dark side, the picture on the other.
export default function PageBanner({ img, line, at = '50% 15%' }) {
  return <div className="ff-banner">
    <p>{line}</p>
    <img src={`photos/${img}.jpg`} alt="" decoding="async" style={{ objectPosition: at }} />
  </div>
}
