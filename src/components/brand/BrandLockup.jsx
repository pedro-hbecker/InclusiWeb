import BrandMark from './BrandMark.jsx'

/**
 * Logotipo InclusiWeb: ícone SVG + wordmark tipográfico.
 * Letra "i" real da Nunito; círculo terracota cobre o tittle nativo.
 */
export default function BrandLockup({ className = '', showTagline = false }) {
  return (
    <span className={`brand-lockup ${className}`.trim()}>
      <span className="brand-lockup__main">
        <BrandMark className="brand-mark" title="InclusiWeb" />
        <span className="brand-name" aria-label="InclusiWeb">
          <span aria-hidden="true">
            Inclus
            <span className="brand-i">
              i
              <span className="brand-i__dot" />
            </span>
            Web
          </span>
        </span>
      </span>
      {showTagline ? (
        <span className="brand-tagline">Acessibilidade na prática</span>
      ) : null}
    </span>
  )
}
