import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const routeTitles = {
  '/': 'Início',
  '/barreiras': 'Barreiras',
  '/tecnologias-assistivas': 'Tecnologias Assistivas',
  '/formulario': 'Formulário',
  '/sobre': 'Sobre',
}

export default function useFocusOnRouteChange() {
  const { pathname } = useLocation()

  useEffect(() => {
    const heading = document.querySelector('main h1[tabindex="-1"]')
    if (heading) {
      heading.focus()
    }

    const announcer = document.getElementById('route-announcer')
    if (announcer) {
      const name = routeTitles[pathname] || 'nova página'
      announcer.textContent = `Página ${name} carregada`
    }
  }, [pathname])
}
