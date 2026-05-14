import { createFileRoute } from '@tanstack/react-router'
import React from 'react'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <section style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 5%', textAlign: 'center' }}>
      <h1 style={{
        fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
        background: 'linear-gradient(90deg, #fff, #00ff88)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '30px',
      }}>
        About VIPER STREAMS
      </h1>

      <p style={{ color: '#ccc', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '20px' }}>
        VIPER STREAMS is your go-to source for high-quality live sports, esports, and entertainment
        streams. We deliver fast, reliable links directly on WhatsApp and Telegram so you never miss
        a moment.
      </p>

      <p style={{ color: '#ccc', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '40px' }}>
        From Premier League football to UFC fight nights and Champions League knockouts — we've got
        you covered, 24/7. Just hit us up and we'll get you the link before kickoff.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '20px',
        marginTop: '20px',
      }}>
        {[
          { stat: '24/7', label: 'Support Available' },
          { stat: 'HD', label: 'Stream Quality' },
          { stat: 'Fast', label: 'Link Delivery' },
        ].map(({ stat, label }) => (
          <div
            key={label}
            style={{
              border: '1px solid #222',
              borderRadius: '10px',
              padding: '24px',
              transition: '0.3s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#00ff88' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#222' }}
          >
            <div style={{ fontSize: '2rem', color: '#00ff88', fontWeight: 'bold', marginBottom: '6px' }}>
              {stat}
            </div>
            <div style={{ color: '#aaa', fontSize: '0.9rem' }}>{label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
