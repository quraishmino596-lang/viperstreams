import { HeadContent, Outlet, Scripts, createRootRoute, Link, useRouterState } from '@tanstack/react-router'
import React, { useState } from 'react'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'VIPER STREAMS' },
      { name: 'description', content: 'Live sports, esports, and entertainment streams — delivered fast' },
    ],
  }),
  component: RootLayout,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const router = useRouterState()
  const isActive = router.location.pathname === to

  return (
    <Link
      to={to}
      style={{
        color: isActive ? '#00ff88' : '#fff',
        textDecoration: 'none',
        marginLeft: '20px',
        transition: '0.3s',
        fontSize: '0.95rem',
      }}
      onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = '#00ff88' }}
      onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = isActive ? '#00ff88' : '#fff' }}
    >
      {children}
    </Link>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 5%',
      borderBottom: '1px solid #00ff88',
      position: 'sticky',
      top: 0,
      background: '#000',
      zIndex: 100,
    }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00ff88', letterSpacing: '2px' }}>
          VIPER STREAMS
        </div>
      </Link>

      {/* Desktop nav */}
      <nav style={{ display: 'flex' }} className="desktop-nav">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/streams">Streams</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="mobile-menu-btn"
        style={{
          background: 'none',
          border: '1px solid #00ff88',
          color: '#00ff88',
          padding: '6px 12px',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '1.2rem',
          display: 'none',
        }}
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: '#000',
          borderBottom: '1px solid #00ff88',
          padding: '20px 5%',
          display: 'flex',
          flexDirection: 'column',
          gap: '15px',
        }} className="mobile-nav">
          {[['/', 'Home'], ['/streams', 'Streams'], ['/about', 'About'], ['/contact', 'Contact']].map(([path, label]) => (
            <Link
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              style={{ color: '#fff', textDecoration: 'none', fontSize: '1.1rem' }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 600px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </header>
  )
}

function Footer() {
  return (
    <footer style={{
      textAlign: 'center',
      padding: '30px 5%',
      borderTop: '1px solid #222',
      color: '#666',
      marginTop: '60px',
    }}>
      © 2026 VIPER STREAMS |{' '}
      <a href="tel:+256761388814" style={{ color: '#00ff88', textDecoration: 'none' }}>
        +256761388814
      </a>
    </footer>
  )
}

function RootLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
