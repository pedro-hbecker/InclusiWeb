import { useEffect, useId, useRef, useState } from 'react'
import { useAccessibility } from './AccessibilityContext.jsx'

function pressedLabel(active) {
  return active ? 'ativado' : 'desativado'
}

export default function AccessibilityToolbar() {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const buttonRef = useRef(null)
  const panelRef = useRef(null)
  const {
    fontScale,
    highContrast,
    extraSpacing,
    reduceMotion,
    increaseFontScale,
    decreaseFontScale,
    toggleHighContrast,
    toggleExtraSpacing,
    toggleReduceMotion,
    resetPreferences,
  } = useAccessibility()

  const percent = Math.round(fontScale * 100)

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    panelRef.current?.querySelector('button')?.focus()
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="a11y-dock">
        <button
          ref={buttonRef}
          type="button"
          className="a11y-dock__trigger"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label="Acessibilidade"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="a11y-dock__glyph" aria-hidden="true">
            Aa
          </span>
          <span className="a11y-dock__text">Acessibilidade</span>
        </button>

      <section
        id={panelId}
        ref={panelRef}
        className={`a11y-dock__panel ${open ? 'a11y-dock__panel--open' : ''}`}
        aria-label="Configurações de acessibilidade"
        hidden={!open}
      >
        <div className="a11y-dock__head">
          <h2 className="a11y-dock__title">Preferências</h2>
          <button
            type="button"
            className="a11y-dock__close"
            aria-label="Fechar painel de acessibilidade"
            onClick={() => {
              setOpen(false)
              buttonRef.current?.focus()
            }}
          >
            Fechar
          </button>
        </div>

        <fieldset className="a11y-dock__group">
          <legend>Tamanho do texto</legend>
          <div className="a11y-dock__scale-row">
            <button
              type="button"
              aria-label={`Diminuir tamanho da fonte. Atual: ${percent}%`}
              onClick={decreaseFontScale}
              disabled={fontScale <= 0.8}
            >
              A−
            </button>
            <span aria-live="polite" aria-atomic="true">
              {percent}%
            </span>
            <button
              type="button"
              aria-label={`Aumentar tamanho da fonte. Atual: ${percent}%`}
              onClick={increaseFontScale}
              disabled={fontScale >= 1.6}
            >
              A+
            </button>
          </div>
        </fieldset>

        <div className="a11y-dock__toggles">
          <button
            type="button"
            aria-pressed={highContrast}
            aria-label={`Alto contraste, ${pressedLabel(highContrast)}`}
            onClick={toggleHighContrast}
          >
            Alto contraste
          </button>
          <button
            type="button"
            aria-pressed={extraSpacing}
            aria-label={`Mais espaçamento, ${pressedLabel(extraSpacing)}`}
            onClick={toggleExtraSpacing}
          >
            Mais espaçamento
          </button>
          <button
            type="button"
            aria-pressed={reduceMotion}
            aria-label={`Reduzir movimento, ${pressedLabel(reduceMotion)}`}
            onClick={toggleReduceMotion}
          >
            Reduzir movimento
          </button>
        </div>

        <button type="button" className="a11y-dock__reset" onClick={resetPreferences}>
          Restaurar padrão
        </button>
      </section>
    </div>
  )
}
