import { createFileRoute } from '@tanstack/react-router'
import React from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function Btn({ href, children, style }: { href: string; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      style={{
        display: 'inline-block',
        padding: '12px 25px',
        border: '1px solid #00ff88',
        color: '#fff',
        textDecoration: 'none',
        borderRadius: '8px',
        transition: '0.3s',
        ...style,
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
      {children}
    </a>
  )
}

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section style={{
        position: 'relative',
        minHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '60px 5%',
        background: 'linear-gradient(rgba(0,0,0,0.72), rgba(0,0,0,0.92)), url(/poster.jpg) center/cover no-repeat',
      }}>
        <h1 style={{
          fontSize: 'clamp(2rem, 6vw, 3.5rem)',
          background: 'linear-gradient(90deg, #fff, #00ff88)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '15px',
          fontWeight: 900,
          letterSpacing: '2px',
        }}>
          STRIKE EVERY STREAM
        </h1>
        <p style={{ color: '#00ff88', fontSize: '1.2rem', letterSpacing: '2px', marginBottom: '35px' }}>
          Live sports, esports, and entertainment — delivered fast
        </p>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Btn href="/streams">Watch Now</Btn>
          <Btn href="https://wa.me/256761388814?text=Hi%20VIPER%20STREAMS%2C%20I%20need%20the%20stream%20link%20for%20today">
            Chat on WhatsApp
          </Btn>
        </div>
      </section>

      {/* Features */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '60px 5%' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '30px', textAlign: 'center' }}>Why VIPER STREAMS</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
        }}>
          {[
            { title: 'HD Streams', desc: 'Buffer-free streams for football, UFC, F1, esports and more.' },
            { title: 'Instant Links', desc: 'Get working links posted on Telegram & WhatsApp before kickoff.' },
            { title: '24/7 Support', desc: 'Message us anytime. We reply fast on +256761388814.' },
          ].map(({ title, desc }) => (
            <div
              key={title}
              style={{
                border: '1px solid #222',
                padding: '24px',
                borderRadius: '10px',
                transition: '0.3s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#00ff88' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#222' }}
            >
              <h3 style={{ marginBottom: '10px', fontSize: '1.1rem' }}>{title}</h3>
              <p style={{ color: '#aaa', fontSize: '0.95rem' }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social links */}
      <section style={{ textAlign: 'center', padding: '40px 5%' }}>
        <h2 style={{ marginBottom: '20px', fontSize: '1.4rem' }}>Follow Us</h2>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { label: 'YouTube', href: 'https://youtube.com' },
            { label: 'Telegram', href: 'https://t.me' },
            { label: 'WhatsApp', href: 'https://wa.me/256761388814' },
            { label: 'TikTok', href: 'https://tiktok.com' },
          ].map(({ label, href }) => (
            <Btn key={label} href={href}>{label}</Btn>
          ))}
        </div>
      </section>
    </>
  )
}
