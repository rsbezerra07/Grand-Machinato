import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { useEffect } from 'react'

export function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); document.getElementById('main')?.focus() }, [pathname])
  return <>
    <a href="#main" className="skip-link">Skip to main content</a>
    <Header />
    <main id="main" tabIndex={-1}><Outlet /></main>
    <Footer />
  </>
}
