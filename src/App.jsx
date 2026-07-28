import { BrowserRouter, Routes, Route } from 'react-router-dom'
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
import './App.css'

function AppRoutes() {
  useFocusOnRouteChange()

  return (
    <>
      <AccessibilityToolbar />
      <div id="route-announcer" className="sr-only" aria-live="polite" />
      <SkipLink />
      <Header />
      <main id="conteudo-principal">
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
