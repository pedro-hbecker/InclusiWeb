import { useId } from 'react'
import { HANDS_PATH, HEART_PATH, ICON_VIEWBOX } from './brandPaths.js'

/**
 * Ícone SVG vetorial InclusiWeb (mãos + coração).
 * Cores adaptáveis via CSS: .brand-mark__hands / .brand-mark__heart
 */
export default function BrandMark({ className = '', title = 'InclusiWeb' }) {
  const titleId = useId()

  return (
    <svg
      className={className}
      viewBox={ICON_VIEWBOX}
      width="40"
      height="40"
      role="img"
      aria-labelledby={titleId}
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
    >
      <title id={titleId}>{title}</title>
      <path className="brand-mark__hands" fill="currentColor" d={HANDS_PATH} />
      <path className="brand-mark__heart" d={HEART_PATH} />
    </svg>
  )
}
