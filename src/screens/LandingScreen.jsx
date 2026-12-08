import { C } from '../theme.js'

const FONT = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"

const STEPS = [
  { e: '📸', t: 'List what you own', d: 'Snap a photo of the drill, ladder or pressure washer sitting in your garage. Takes 30 seconds.' },
  { e: '🤝', t: 'Lend to neighbors you trust', d: 'Share with your street, HOA or a private group. You approve every request.' },
  { e: '🔁', t: 'Borrow instead of buying', d: 'Need a tile saw for one weekend? Borrow it from two houses down and keep the $300.' },
]

const FAQ = [
  { q: 'How much does it cost?', a: 'Creating an account, listing your tools and browsing your neighborhood are free.' },
  { q: 'What if something breaks?', a: 'Each loan starts with a handshake: both sides confirm the condition with photos before and after.' },
  { q: 'Who can see my tools?', a: 'Only the neighbors and groups you choose. Your tools are not on a public marketplace.' },
]

export default function LandingScreen({ onStart }) {
  const btn = {
    background: C.blue, color: '#fff', border: 'none', borderRadius: 14, padding: '14px 28px',
    fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: FONT,
  }
  return (
    <div style={{ height: '100%', overflowY: 'auto', background: C.bg, fontFamily: FONT, color: C.t1 }}>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 20px' }}>
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 0' }}>
          <span style={{ fontWeight: 800, fontSize: 20 }}>🏗️ OpenShed</span>
          <button onClick={onStart} style={{ ...btn, background: 'transparent', color: C.blue, padding: '8px 12px', fontSize: 15 }}>Log in</button>
        </header>

        <section style={{ textAlign: 'center', padding: '48px 0 40px' }}>
          <div style={{ display: 'inline-block', background: C.blueL, color: C.blueD, borderRadius: 999, padding: '6px 14px', fontSize: 13, fontWeight: 600 }}>
            Your neighborhood's digital shed
          </div>
          <h1 style={{ fontSize: 'clamp(34px, 6vw, 56px)', fontWeight: 800, lineHeight: 1.08, margin: '18px auto 0', maxWidth: 720, letterSpacing: '-0.02em' }}>
            Borrow tools from neighbors. Stop buying things you use once.
          </h1>
          <p style={{ fontSize: 18, color: C.t2, maxWidth: 560, margin: '16px auto 0', lineHeight: 1.5 }}>
            Most tools sit in a garage all year. OpenShed lets your street share the ones it already has.
          </p>
          <div style={{ marginTop: 28 }}>
            <button onClick={onStart} style={btn}>Join your neighborhood</button>
          </div>
        </section>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14, paddingBottom: 48 }}>
          {STEPS.map(s => (
            <div key={s.t} style={{ background: C.card, borderRadius: 18, padding: 22, border: `1px solid ${C.brd}` }}>
              <div style={{ fontSize: 30 }}>{s.e}</div>
              <div style={{ fontWeight: 700, fontSize: 17, marginTop: 10 }}>{s.t}</div>
              <div style={{ color: C.t2, fontSize: 14, marginTop: 6, lineHeight: 1.5 }}>{s.d}</div>
            </div>
          ))}
        </section>

        <section style={{ paddingBottom: 48 }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, textAlign: 'center' }}>Questions</h2>
          <div style={{ maxWidth: 640, margin: '16px auto 0', display: 'grid', gap: 10 }}>
            {FAQ.map(f => (
              <div key={f.q} style={{ background: C.card, borderRadius: 14, padding: 18, border: `1px solid ${C.brd}` }}>
                <div style={{ fontWeight: 700 }}>{f.q}</div>
                <div style={{ color: C.t2, fontSize: 14, marginTop: 4, lineHeight: 1.5 }}>{f.a}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <button onClick={onStart} style={btn}>Get started</button>
          </div>
        </section>

        <footer style={{ borderTop: `1px solid ${C.brd}`, padding: '20px 0 32px', color: C.t3, fontSize: 13 }}>
          © {new Date().getFullYear()} OpenShed
        </footer>
      </div>
    </div>
  )
}
