import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AccessibilityProvider } from './components/a11y/AccessibilityContext.jsx'
import AccessibilityToolbar from './components/a11y/AccessibilityToolbar.jsx'
import SkipLink from './components/layout/SkipLink.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import Home from './pages/Home.jsx'
import Barreiras from './pages/Barreiras.jsx'
import TecnologiasAssistivas from './pages/TecnologiasAssistivas.jsx'
import Formulario from './pages/Formulario.jsx'
import SobreProjeto from './pages/SobreProjeto.jsx'
import useFocusOnRouteChange from './hooks/useFocusOnRouteChange.js'

function useDocumentPageAttr() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = pathname === '/' ? 'home' : pathname.replace(/^\//, '') || 'home'
    document.documentElement.dataset.page = page
    return () => {
      delete document.documentElement.dataset.page
    }
  }, [pathname])
}

function AppRoutes() {
  useFocusOnRouteChange()
  useDocumentPageAttr()

  return (
    <>
      <SkipLink />
      <AccessibilityToolbar />
      <div id="route-announcer" className="sr-only" aria-live="polite" aria-atomic="true" />
      <Header />
      <main id="conteudo-principal" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/barreiras" element={<Barreiras />} />
          <Route path="/tecnologias-assistivas" element={<TecnologiasAssistivas />} />
          <Route path="/formulario" element={<Formulario />} />
          <Route path="/sobre" element={<SobreProjeto />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <AccessibilityProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AccessibilityProvider>
  )
}

export default App
