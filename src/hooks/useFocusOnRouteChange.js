import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const routeTitles = {
  '/': 'Início',
  '/barreiras': 'Barreiras',
  '/tecnologias-assistivas': 'Tecnologias assistivas',
  '/formulario': 'Formulário',
  '/sobre': 'Sobre o projeto',
}

export default function useFocusOnRouteChange() {
  const { pathname } = useLocation()

  useEffect(() => {
    const pageName = routeTitles[pathname] || 'Nova página'
    document.title = `${pageName} | InclusiWeb`

    const heading = document.querySelector('main h1[tabindex="-1"]')
    if (heading) {
      heading.focus({ preventScroll: false })
    }

    const announcer = document.getElementById('route-announcer')
    if (announcer) {
      announcer.textContent = `Página ${pageName} carregada`
    }
  }, [pathname])
}
