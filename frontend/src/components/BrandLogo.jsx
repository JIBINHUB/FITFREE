// The FIT FREE logo: the mark (two F letters made of plain rectangles, 320x212) and the lockup
// (mark, then "FIT" plus "FREE" in brand green). Never mirrored in RTL.

const RECTS = [[96, 150, 44, 212], [140, 150, 96, 42], [140, 236, 76, 42], [276, 150, 44, 212], [320, 150, 96, 42], [320, 236, 76, 42]]

/** The mark alone, `height` px high (width follows, 352:174). `color` only for a one-colour use. */
export function BrandMark({ height = 24, color = '#1677ff', className, style }) {
  return (
    <svg className={className} viewBox="96 150 320 212" width={height * 320 / 212} height={height}
      fill={color} aria-hidden="true" focusable="false" style={{ flex: 'none', ...style }}>
      {RECTS.map(([x, y, w, h]) => <rect key={x + '-' + y} x={x} y={y} width={w} height={h} />)}
    </svg>
  )
}

/**
 * The lockup at `size` px type: mark 1.07× the type high, a gap of 0.2×, the mark's middle at
 * 0.36× above the baseline (opengym-logo-dark.svg). "open" follows the theme (index.css .brand-lockup).
 */
export default function BrandLogo({ size = 34, as: Tag = 'span', className = '', style }) {
  return (
    <Tag className={('brand-lockup ' + className).trim()} dir="ltr" style={{ fontSize: size, ...style }}>
      <svg className="brand-lockup-mark" viewBox="96 150 320 212" aria-hidden="true" focusable="false">
        {RECTS.map(([x, y, w, h]) => <rect key={x + '-' + y} x={x} y={y} width={w} height={h} />)}
      </svg>
      <span className="brand-lockup-open">Fit </span><span className="brand-lockup-gym">Free</span>
    </Tag>
  )
}
