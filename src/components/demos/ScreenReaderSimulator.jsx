import { useEffect, useState } from 'react'

export default function ScreenReaderSimulator({ text }) {
  const [supported, setSupported] = useState(false)
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    setSupported(typeof window !== 'undefined' && 'speechSynthesis' in window)
  }, [])

  useEffect(() => {
    if (!supported) return

    const handleEnd = () => setSpeaking(false)
    window.speechSynthesis.addEventListener('end', handleEnd)

    return () => {
      window.speechSynthesis.removeEventListener('end', handleEnd)
    }
  }, [supported])

  const handleSpeak = () => {
    if (!supported) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'pt-BR'
    utterance.onend = () => setSpeaking(false)
    setSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }

  const handleStop = () => {
    if (!supported) return
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }

  return (
    <section aria-labelledby="screen-reader-simulator-title" className="demo-card screen-reader-simulator">
      <h3 id="screen-reader-simulator-title">Simulador de leitor de tela</h3>
      <p className="demo-card__hint">
        Experimente como leitores de tela interpretam o conteúdo usando síntese de voz do navegador.
      </p>
      {supported ? (
        <div className="screen-reader-controls">
          <button type="button" onClick={handleSpeak} disabled={speaking} aria-pressed={speaking}>
            Ouvir
          </button>
          <button type="button" onClick={handleStop} disabled={!speaking}>
            Parar
          </button>
        </div>
      ) : (
        <p>Seu navegador não suporta a Web Speech API, então não é possível reproduzir o áudio aqui.</p>
      )}
    </section>
  )
}
