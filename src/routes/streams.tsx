import { createFileRoute } from '@tanstack/react-router'
import React, { useEffect, useState } from 'react'

export const Route = createFileRoute('/streams')({
  component: StreamsPage,
})

const WHATSAPP_NUMBER = '256761388814'
// Replace this with your published Google Sheet CSV URL
const SHEET_URL = 'PASTE_YOUR_PUBLISHED_CSV_LINK_HERE'

interface StreamEntry {
  event: string
  time: string
  league: string
  link: string
}

function parseCSV(csv: string): StreamEntry[] {
  return csv
    .split('\n')
    .slice(1) // skip header row
    .filter((row) => row.trim())
    .map((row) => {
      const [event = '', time = '', league = '', link = ''] = row
        .split(',')
        .map((s) => s.trim().replace(/^"|"$/g, ''))
      return { event, time, league, link }
    })
}

function Btn({
  href,
  children,
  secondary,
}: {
  href: string
  children: React.ReactNode
  secondary?: boolean
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'inline-block',
        padding: '10px 18px',
        border: `1px solid ${secondary ? '#444' : '#00ff88'}`,
        color: secondary ? '#ccc' : '#fff',
        textDecoration: 'none',
        borderRadius: '8px',
        transition: '0.3s',
        fontSize: '0.9rem',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        el.style.background = secondary ? '#444' : '#00ff88'
        el.style.color = secondary ? '#fff' : '#000'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.background = 'transparent'
        el.style.color = secondary ? '#ccc' : '#fff'
      }}
    >
      {children}
    </a>
  )
}

function StreamsPage() {
  const [streams, setStreams] = useState<StreamEntry[]>([])
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error' | 'unconfigured'>('loading')

  useEffect(() => {
    if (SHEET_URL === 'PASTE_YOUR_PUBLISHED_CSV_LINK_HERE') {
      setStatus('unconfigured')
      return
    }

    fetch(SHEET_URL)
      .then((res) => res.text())
      .then((csv) => {
        const rows = parseCSV(csv)
        setStreams(rows)
        setStatus('loaded')
      })
      .catch(() => setStatus('error'))
  }, [])

  return (
    <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '60px 5%' }}>
      <h1 style={{
        fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
        marginBottom: '10px',
        background: 'linear-gradient(90deg, #fff, #00ff88)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}>
        Live &amp; Upcoming Streams
      </h1>
      <p style={{ color: '#666', marginBottom: '30px' }}>
        Get links on{' '}
        <a href="https://wa.me/256761388814" style={{ color: '#00ff88', textDecoration: 'none' }}>
          WhatsApp
        </a>{' '}
        before kickoff.
      </p>

      {status === 'loading' && (
        <p style={{ textAlign: 'center', color: '#666', marginTop: '40px' }}>Loading streams…</p>
      )}

      {status === 'error' && (
        <p style={{ textAlign: 'center', color: '#666', marginTop: '40px' }}>
          Couldn't load streams. Check back soon or{' '}
          <a href="https://wa.me/256761388814" style={{ color: '#00ff88', textDecoration: 'none' }}>
            message us on WhatsApp
          </a>
          .
        </p>
      )}

      {status === 'unconfigured' && (
        <div style={{
          border: '1px solid #333',
          borderRadius: '10px',
          padding: '30px',
          textAlign: 'center',
          color: '#666',
        }}>
          <p style={{ marginBottom: '10px', color: '#00ff88', fontWeight: 'bold' }}>
            Stream schedule not connected yet
          </p>
          <p style={{ fontSize: '0.9rem' }}>
            Replace <code style={{ color: '#00ff88' }}>SHEET_URL</code> in{' '}
            <code style={{ color: '#00ff88' }}>src/routes/streams.tsx</code> with your Google Sheet
            CSV link to show live schedules here.
          </p>
        </div>
      )}

      {status === 'loaded' && streams.length === 0 && (
        <p style={{ textAlign: 'center', color: '#666', marginTop: '40px' }}>
          No streams right now. Check back soon!
        </p>
      )}

      {status === 'loaded' && streams.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px',
        }}>
          {streams.map((stream, i) => {
            const requestMsg = encodeURIComponent(
              `Hi VIPER STREAMS, I need the link for: ${stream.event}`
            )
            return (
              <div
                key={i}
                style={{
                  border: '1px solid #222',
                  padding: '20px',
                  borderRadius: '10px',
                  transition: '0.3s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#00ff88' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#222' }}
              >
                <h3 style={{ marginBottom: '6px' }}>{stream.event}</h3>
                <p style={{ color: '#aaa', marginBottom: '4px' }}>{stream.time}</p>
                <p style={{ color: '#00ff88', fontSize: '0.85rem', marginBottom: '15px' }}>
                  {stream.league}
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {stream.link?.startsWith('http') && (
                    <Btn href={stream.link}>Watch</Btn>
                  )}
                  <Btn
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${requestMsg}`}
                    secondary
                  >
                    Request Stream
                  </Btn>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
