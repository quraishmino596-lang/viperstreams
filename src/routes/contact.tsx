import { createFileRoute } from '@tanstack/react-router'
import React from 'react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  return (
    <section style={{ maxWidth: '600px', margin: '0 auto', padding: '80px 5%', textAlign: 'center' }}>
      <h1 style={{
        fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
        background: 'linear-gradient(90deg, #fff, #00ff88)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '15px',
      }}>
        Get In Touch
      </h1>
      <p style={{ color: '#ccc', marginBottom: '40px', fontSize: '1.05rem' }}>
        Need a stream link or have a request? Hit us up directly — we reply fast.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
        <a
          href="https://wa.me/256761388814?text=Hi%20VIPER%20STREAMS%2C%20I%20need%20the%20stream%20link%20for%20today"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            padding: '14px 32px',
            border: '1px solid #00ff88',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '8px',
            transition: '0.3s',
            fontSize: '1.05rem',
            minWidth: '220px',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget
            el.style.background = '#00ff88'
            el.style.color = '#000'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget
            el.style.background = 'transparent'
            el.style.color = '#fff'
          }}
        >
          Chat on WhatsApp
        </a>

        <a
          href="https://t.me"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            padding: '14px 32px',
            border: '1px solid #444',
            color: '#ccc',
            textDecoration: 'none',
            borderRadius: '8px',
            transition: '0.3s',
            fontSize: '1.05rem',
            minWidth: '220px',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget
            el.style.background = '#444'
            el.style.color = '#fff'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget
            el.style.background = 'transparent'
            el.style.color = '#ccc'
          }}
        >
          Join on Telegram
        </a>
      </div>

      <p style={{ marginTop: '40px', color: '#666' }}>
        Or call us:{' '}
        <a href="tel:+256761388814" style={{ color: '#00ff88', textDecoration: 'none' }}>
          +256761388814
        </a>
      </p>
    </section>
  )
}
