/**
 * Faixa navy de introdução das páginas internas — âncora de marca fora da Home.
 */
export default function ChapterBand({
  kicker,
  title,
  lead,
  mark,
  asideLabel,
  children,
}) {
  return (
    <header className="chapter-band">
      <div className="chapter-band__glow" aria-hidden="true" />
      <div className="chapter-band__inner">
        <div className="chapter-band__copy">
          {kicker ? <p className="chapter-band__kicker">{kicker}</p> : null}
          <h1 tabIndex="-1">{title}</h1>
          {lead ? <p className="chapter-band__lead">{lead}</p> : null}
          {children}
        </div>
        {mark || asideLabel ? (
          <aside className="chapter-band__aside" aria-hidden="true">
            {mark ? <p className="chapter-band__mark">{mark}</p> : null}
            {asideLabel ? <p className="chapter-band__aside-label">{asideLabel}</p> : null}
          </aside>
        ) : null}
      </div>
    </header>
  )
}
