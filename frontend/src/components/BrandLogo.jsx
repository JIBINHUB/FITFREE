// The FIT FREE logo: a lifter drawn from a bar, two curves and a dot, with "Fit Free" beside it.
// Never mirrored in RTL.

const SHAPE = <g fill="none" stroke="currentColor" strokeWidth="12">
  <path d="M10 18H90" /><path d="M24 18C24 66 76 66 76 18" /><path d="M28 112C28 66 72 66 72 112" />
  <circle cx="50" cy="35" r="9" fill="currentColor" stroke="none" />
</g>

/** The mark alone, `height` px high (width follows, 80:100). `color` only for a one-colour use. */
export function BrandMark({ height = 24, color = '#e6fb5a', className, style }) {
  return (
    <svg className={className} viewBox="10 12 80 100" width={height * 0.8} height={height}
      aria-hidden="true" focusable="false" style={{ flex: 'none', color, ...style }}>
      {SHAPE}
    </svg>
  )
}

/** The lockup at `size` px type: mark, a gap, "FIT free". */
export default function BrandLogo({ size = 34, as: Tag = 'span', badge = false, className = '', style }) {
  return (
    <Tag className={('brand-lockup ' + (badge ? 'ff-badge ' : '') + className).trim()} dir="ltr" style={{ fontSize: size, ...style }}>
      <svg className="brand-lockup-mark" viewBox="10 12 80 100" aria-hidden="true" focusable="false">{SHAPE}</svg>
      <span className="brand-lockup-open">FIT </span><span className="brand-lockup-gym">free</span>
    </Tag>
  )
}
