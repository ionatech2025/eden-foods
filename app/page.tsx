import Image from "next/image";

export default function Home() {
  return (
    <div
      className="bg-[#0E1A0F] text-[#F0EBE0] font-sans antialiased"
      style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

        :root {
          --cream: #F0EBE0;
          --green-deep: #0E1A0F;
          --green-mid: #1C3B20;
          --green-accent: #3D7A4A;
          --green-bright: #6DB876;
          --gold: #C8943A;
          --gold-light: #E8B96A;
          --sand: #D4C4A8;
          --muted: #8A9E8C;
        }

        * { box-sizing: border-box; }

        .sans { font-family: 'DM Sans', sans-serif; }

        .grain::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 1;
        }

        .hero-text-reveal {
          animation: revealUp 1s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .hero-text-reveal-2 { animation-delay: 0.15s; }
        .hero-text-reveal-3 { animation-delay: 0.3s; }
        .hero-text-reveal-4 { animation-delay: 0.45s; }

        @keyframes revealUp {
          from { opacity: 0; transform: translateY(32px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .marquee-track {
          display: flex;
          gap: 3rem;
          animation: marquee 28s linear infinite;
          white-space: nowrap;
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .card-hover {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease;
        }
        .card-hover:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 48px rgba(0,0,0,0.4);
        }

        .btn-primary {
          display: inline-block;
          background: var(--gold);
          color: var(--green-deep);
          padding: 14px 36px;
          border-radius: 2px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          font-size: 14px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: background 0.25s, transform 0.2s;
          text-decoration: none;
          text-align: center;
        }
        .btn-primary:hover { background: var(--gold-light); transform: translateY(-1px); }

        .btn-outline {
          display: inline-block;
          border: 1px solid rgba(240,235,224,0.35);
          color: var(--cream);
          padding: 14px 36px;
          border-radius: 2px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 400;
          font-size: 14px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: background 0.25s, border-color 0.25s;
          text-decoration: none;
          text-align: center;
        }
        .btn-outline:hover { background: rgba(240,235,224,0.08); border-color: rgba(240,235,224,0.6); }

        .divider-leaf {
          display: flex;
          align-items: center;
          gap: 16px;
          margin: 0 auto;
          width: fit-content;
        }
        .divider-leaf::before,
        .divider-leaf::after {
          content: '';
          display: block;
          width: 48px;
          height: 1px;
          background: var(--gold);
          opacity: 0.5;
        }

        .stat-number {
          font-family: 'DM Serif Display', Georgia, serif;
          font-size: clamp(40px, 6vw, 72px);
          font-style: italic;
          color: var(--gold-light);
          line-height: 1;
        }

        .section-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--gold);
        }

        .process-number {
          font-family: 'DM Serif Display', serif;
          font-size: 120px;
          font-style: italic;
          color: var(--green-mid);
          line-height: 1;
          position: absolute;
          top: -24px;
          left: -16px;
          pointer-events: none;
          user-select: none;
        }

        .contact-field {
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(240,235,224,0.2);
          color: var(--cream);
          padding: 12px 0;
          width: 100%;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          outline: none;
          transition: border-color 0.3s;
        }
        .contact-field::placeholder { color: var(--muted); }
        .contact-field:focus { border-color: var(--gold); }
      `}</style>


      {/* ── HERO ── */}
      <section className="relative grain" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: 'var(--green-deep)' }}>
        {/* Background image with overlay */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <Image
            src="/hero_products.png"
            alt=""
            fill
            className="object-cover"
            priority
            style={{ opacity: 0.22 }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(14,26,15,0.9) 40%, rgba(14,26,15,0.5) 100%)' }} />
        </div>

        {/* Decorative circle */}
        <div style={{ position: 'absolute', right: '-5%', top: '50%', transform: 'translateY(-50%)', width: '600px', height: '600px', borderRadius: '50%', border: '1px solid rgba(200,148,58,0.15)', zIndex: 1 }} />
        <div style={{ position: 'absolute', right: '3%', top: '50%', transform: 'translateY(-50%)', width: '480px', height: '480px', borderRadius: '50%', border: '1px solid rgba(200,148,58,0.1)', zIndex: 1 }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 2, width: '100%', paddingTop: '80px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <div>
              <p className="section-label hero-text-reveal">Pure & Natural · Elgon Highlands</p>
              <h1 className="hero-text-reveal hero-text-reveal-2"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 'clamp(42px, 5.5vw, 72px)', lineHeight: 1.1, marginTop: '20px', fontWeight: 400 }}>
                Nature's Finest,<br />
                <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Unadulterated.</em>
              </h1>
              <p className="sans hero-text-reveal hero-text-reveal-3"
                style={{ marginTop: '24px', fontSize: '16px', lineHeight: 1.8, color: 'var(--sand)', maxWidth: '420px', fontWeight: 300 }}>
                Pure, naturally processed products sourced from the Elgon region — carefully prepared on volcanic soils to preserve every nutrient, aroma, and traditional wellness benefit.
              </p>
              <div className="hero-text-reveal hero-text-reveal-4" style={{ marginTop: '40px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <a href="/products" className="btn-primary">Browse Products</a>
                <a href="#about" className="btn-outline">Our Story</a>
              </div>
            </div>

            {/* Hero image card */}
            <div style={{ position: 'relative' }}>
              <div className="card-hover" style={{ position: 'relative', borderRadius: '4px', overflow: 'hidden', aspectRatio: '3/4', boxShadow: '0 40px 80px rgba(0,0,0,0.6)' }}>
                <Image
                  src="/hero_products.png"
                  alt="Natural agricultural products from the Elgon highlands"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Overlay badge */}
                <div style={{ position: 'absolute', bottom: '24px', left: '24px', right: '24px', background: 'rgba(14,26,15,0.85)', backdropFilter: 'blur(8px)', padding: '16px 20px', borderRadius: '2px', borderLeft: '2px solid var(--gold)' }}>
                  <p className="sans" style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '4px' }}>Zero Additives</p>
                  <p className="sans" style={{ fontSize: '14px', color: 'var(--cream)', fontWeight: 300 }}>No preservatives. No fillers. Just nature.</p>
                </div>
              </div>
              {/* Floating stat */}
              <div style={{ position: 'absolute', top: '40px', right: '-32px', background: 'var(--gold)', padding: '20px 24px', borderRadius: '2px', boxShadow: '0 12px 32px rgba(200,148,58,0.35)' }}>
                <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: '36px', color: 'var(--green-deep)', lineHeight: 1 }}>100%</p>
                <p className="sans" style={{ fontSize: '11px', color: 'var(--green-deep)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '4px', opacity: 0.7 }}>Natural</p>
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div style={{ marginTop: '80px', paddingTop: '40px', borderTop: '1px solid rgba(240,235,224,0.08)', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
            {[
              { num: '10+', label: 'Natural Products' },
              { num: 'Elgon', label: 'Highland Sourced' },
              { num: '0', label: 'Chemical Additives' },
            ].map((s, i) => (
              <div key={i} style={{ borderLeft: i > 0 ? '1px solid rgba(240,235,224,0.08)' : 'none', paddingLeft: i > 0 ? '32px' : '0' }}>
                <p className="stat-number">{s.num}</p>
                <p className="sans" style={{ fontSize: '13px', color: 'var(--muted)', letterSpacing: '0.06em', marginTop: '8px' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="sans" style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--muted)', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', zIndex: 2 }}>
          <span>Scroll</span>
          <div style={{ width: '1px', height: '32px', background: 'linear-gradient(to bottom, var(--muted), transparent)', animation: 'revealUp 1.5s ease infinite' }} />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ background: 'var(--gold)', padding: '14px 0', overflow: 'hidden' }}>
        <div className="marquee-track">
          {Array(2).fill(['Moringa Powder', 'Activated Charcoal', 'Dried Herbs', 'Turmeric Root', 'Natural Wellness', 'Zero Additives', 'Elgon Highlands', 'Low-Heat Dried']).flat().map((t, i) => (
            <span key={i} className="sans" style={{ fontSize: '13px', fontWeight: 500, color: 'var(--green-deep)', letterSpacing: '0.12em', textTransform: 'uppercase', flexShrink: 0 }}>
              {t} <span style={{ margin: '0 12px', opacity: 0.5 }}>◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── ABOUT / PROCESS ── */}
      <section id="about" style={{ background: 'var(--green-deep)', padding: '120px 32px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
            {/* Left: story */}
            <div>
              <div className="divider-leaf">
                <p className="section-label">Our Story</p>
              </div>
              <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(32px, 4vw, 52px)', marginTop: '24px', lineHeight: 1.2, fontWeight: 400 }}>
                Rooted in the<br />
                <em style={{ color: 'var(--gold-light)' }}>Elgon Highlands</em>
              </h2>
              <p className="sans" style={{ marginTop: '24px', fontSize: '15px', lineHeight: 1.9, color: 'var(--sand)', fontWeight: 300 }}>
                The Elgon highlands rise above Uganda's eastern horizon on ancient volcanic rock, creating some of the most fertile growing ground on the continent. Our partners — small family farms — have cultivated these slopes for generations.
              </p>
              <p className="sans" style={{ marginTop: '16px', fontSize: '15px', lineHeight: 1.9, color: 'var(--sand)', fontWeight: 300 }}>
                We take what these soils produce and do as little to it as possible. Low-heat drying. Stone grinding. No shortcuts that would rob the plant of what makes it valuable.
              </p>
              <div style={{ marginTop: '40px', padding: '28px', borderLeft: '2px solid var(--gold)', background: 'rgba(200,148,58,0.04)' }}>
                <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: '20px', fontStyle: 'italic', lineHeight: 1.6, color: 'var(--cream)' }}>
                  "We use low-heat drying and grinding methods to preserve nutrients, natural color, and active compounds."
                </p>
              </div>
            </div>

            {/* Right: process steps */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {[
                { n: '01', title: 'Natural Sourcing', body: 'Grown on fertile volcanic soils using traditional, chemical-free methods handed down through generations.' },
                { n: '02', title: 'Careful Processing', body: 'Low-heat drying preserves the vital nutrients, active compounds, and natural aroma of every herb and root.' },
                { n: '03', title: 'Zero Additives', body: 'No chemical preservatives, artificial fillers, or synthetic colors — ever. What you receive is exactly what grew.' },
              ].map((step, i) => (
                <div key={i} style={{ position: 'relative', padding: '40px 0 40px 60px', borderBottom: i < 2 ? '1px solid rgba(240,235,224,0.06)' : 'none' }}>
                  <span className="process-number">{step.n}</span>
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '22px', fontWeight: 400, color: 'var(--cream)' }}>{step.title}</h3>
                    <p className="sans" style={{ marginTop: '12px', fontSize: '14px', lineHeight: 1.8, color: 'var(--muted)', fontWeight: 300 }}>{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CATALOG BANNER ── */}
      <section style={{ background: 'var(--green-mid)', padding: '100px 32px', position: 'relative', overflow: 'hidden' }}>
        {/* decorative */}
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '360px', height: '360px', borderRadius: '50%', border: '1px solid rgba(200,148,58,0.12)' }} />
        <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '280px', height: '280px', borderRadius: '50%', border: '1px solid rgba(200,148,58,0.08)' }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <div>
            <p className="section-label">Explore the Catalog</p>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(32px, 4vw, 52px)', marginTop: '16px', lineHeight: 1.2, fontWeight: 400 }}>
              From Charcoal<br />to <em style={{ color: 'var(--gold-light)' }}>Pure Moringa.</em>
            </h2>
            <p className="sans" style={{ marginTop: '20px', fontSize: '15px', lineHeight: 1.8, color: 'var(--sand)', fontWeight: 300, maxWidth: '380px' }}>
              Find the perfect support for your nutrition and wellness from our growing range of highland botanical products.
            </p>
            <div style={{ marginTop: '36px' }}>
              <a href="/products" className="btn-primary">View All Products</a>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {['Moringa Powder', 'Activated Charcoal', 'Dried Turmeric', 'Wild Herbs'].map((product, i) => (
              <a href="/products" key={i} className="card-hover" style={{
                display: 'block',
                textDecoration: 'none',
                background: i === 0 ? 'var(--gold)' : 'rgba(240,235,224,0.04)',
                border: '1px solid rgba(240,235,224,0.08)',
                padding: '28px 24px',
                borderRadius: '2px',
              }}>
                <div style={{ width: '32px', height: '2px', background: i === 0 ? 'var(--green-deep)' : 'var(--gold)', marginBottom: '20px' }} />
                <p style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: '17px',
                  color: i === 0 ? 'var(--green-deep)' : 'var(--cream)',
                  fontWeight: 400,
                  lineHeight: 1.3
                }}>{product}</p>
                <p className="sans" style={{ marginTop: '8px', fontSize: '12px', color: i === 0 ? 'rgba(14,26,15,0.6)' : 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>View →</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ background: 'var(--green-deep)', padding: '120px 32px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '72px' }}>
            <div className="divider-leaf">
              <p className="section-label">Get in Touch</p>
            </div>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(32px, 4vw, 52px)', marginTop: '20px', fontWeight: 400 }}>
              Let's Talk <em style={{ color: 'var(--gold-light)' }}>Wellness.</em>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
            {/* Info */}
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                {[
                  { icon: '☎', label: 'Call Us', value: '0786 074 259 / 0704 349 251', sub: null },
                  { icon: '✉', label: 'Email Us', value: 'gregorydan2005@gmail.com', sub: null },
                  { icon: '◎', label: 'Visit Us', value: 'Wandegeya Market, South Wing', sub: 'Wandegeya, Kampala' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '2px', border: '1px solid rgba(200,148,58,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--gold)', fontSize: '18px' }}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="section-label" style={{ fontSize: '10px' }}>{item.label}</p>
                      <p className="sans" style={{ marginTop: '6px', fontSize: '15px', color: 'var(--cream)', fontWeight: 400 }}>{item.value}</p>
                      {item.sub && <p className="sans" style={{ fontSize: '14px', color: 'var(--muted)' }}>{item.sub}</p>}
                    </div>
                  </div>
                ))}
              </div>

              {/* Hours & Delivery */}
              <div style={{ marginTop: '56px', padding: '32px', background: 'rgba(240,235,224,0.03)', border: '1px solid rgba(240,235,224,0.08)', borderRadius: '2px' }}>
                <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: '18px', marginBottom: '20px', color: 'var(--gold-light)' }}>Delivery & Hours</p>
                <div className="sans" style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px', fontWeight: 300 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: '1px solid rgba(240,235,224,0.06)' }}>
                    <span style={{ color: 'var(--muted)' }}>Kampala delivery</span>
                    <span style={{ color: 'var(--sand)' }}>Fee by distance</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: '1px solid rgba(240,235,224,0.06)' }}>
                    <span style={{ color: 'var(--muted)' }}>Upcountry orders</span>
                    <span style={{ color: 'var(--sand)' }}>Bus / taxi · MoMo first</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--muted)' }}>Open hours</span>
                    <span style={{ color: 'var(--sand)' }}>Sun – Fri · 8 AM – 7 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Message form */}
            <div style={{ padding: '48px 40px', border: '1px solid rgba(240,235,224,0.08)', borderRadius: '2px', background: 'rgba(240,235,224,0.02)' }}>
              <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: '24px', marginBottom: '36px', fontStyle: 'italic' }}>Send a Message</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                <div>
                  <label className="sans" style={{ display: 'block', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '4px' }}>Full Name</label>
                  <input type="text" placeholder="Your name" className="contact-field" />
                </div>
                <div>
                  <label className="sans" style={{ display: 'block', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '4px' }}>Phone / Email</label>
                  <input type="text" placeholder="How to reach you" className="contact-field" />
                </div>
                <div>
                  <label className="sans" style={{ display: 'block', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '4px' }}>Message</label>
                  <textarea placeholder="Your enquiry or order details..." className="contact-field" rows={4} style={{ resize: 'none' }} />
                </div>
                <button className="btn-primary" style={{ width: '100%', marginTop: '8px', cursor: 'pointer', border: 'none' }}>
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: 'var(--green-mid)', borderTop: '1px solid rgba(240,235,224,0.06)', padding: '48px 32px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: '22px', letterSpacing: '0.04em' }}>
              Elgon<span style={{ color: 'var(--gold)' }}>Root</span>
            </p>
            <p className="sans" style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '6px', fontWeight: 300 }}>Natural Agricultural Products · Wandegeya, Kampala</p>
          </div>
          <div className="sans" style={{ display: 'flex', gap: '32px', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <a href="#about" style={{ color: 'var(--muted)', textDecoration: 'none' }}>About</a>
            <a href="/products" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Products</a>
            <a href="#contact" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Contact</a>
          </div>
          <p className="sans" style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: 300 }}>© 2025 ElgonRoot. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}