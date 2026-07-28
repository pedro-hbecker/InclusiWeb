import { useAccessibility } from './AccessibilityContext.jsx'

export default function AccessibilityToolbar() {
  const {
    fontScale,
    highContrast,
    extraSpacing,
    increaseFontScale,
    decreaseFontScale,
    toggleHighContrast,
    toggleExtraSpacing,
    resetPreferences,
  } = useAccessibility()

  return (
    <div className="accessibility-toolbar" role="region" aria-label="Configurações de acessibilidade">
      <button
        type="button"
        aria-label="Diminuir tamanho da fonte"
        onClick={decreaseFontScale}
        disabled={fontScale <= 0.8}
      >
        A−
      </button>
      <button
        type="button"
        aria-label="Aumentar tamanho da fonte"
        onClick={increaseFontScale}
        disabled={fontScale >= 1.6}
      >
        A+
      </button>
      <button
        type="button"
        aria-pressed={highContrast}
        onClick={toggleHighContrast}
      >
        Alto contraste
      </button>
      <button
        type="button"
        aria-pressed={extraSpacing}
        onClick={toggleExtraSpacing}
      >
        Mais espaçamento
      </button>
      <button type="button" onClick={resetPreferences}>
        Restaurar padrão
      </button>
    </div>
  )
}
