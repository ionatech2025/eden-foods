import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import Image from "next/image";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Eden Foods & Health Products",
  description:
    "Pure, naturally processed agricultural products sourced from the Elgon highlands of Uganda. Zero additives. Maximum nutrition.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerif.variable} h-full`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col antialiased"
        style={{
          background: "#0E1A0F",
          color: "#F0EBE0",
          fontFamily: "var(--font-dm-sans), sans-serif",
        }}
      >
        <style>{`
          :root {
            --cream: #F0EBE0;
            --green-deep: #0E1A0F;
            --green-mid: #1C3B20;
            --green-accent: #3D7A4A;
            --gold: #C8943A;
            --gold-light: #E8B96A;
            --sand: #D4C4A8;
            --muted: #8A9E8C;
          }

          * { box-sizing: border-box; margin: 0; padding: 0; }

          /* Nav link hover */
          .nav-link {
            color: var(--green-deep);
            text-decoration: none;
            font-size: 12px;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            font-weight: 500;
            transition: color 0.2s;
            font-family: var(--font-dm-sans), sans-serif;
          }
          .nav-link:hover { color: var(--gold); }


          /* Nav scroll effect */
          .site-nav {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 100;
            padding: 20px 32px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            transition: background 0.4s, padding 0.4s, border-color 0.4s;
            border-bottom: 1px solid transparent;
            background: rgba(240, 235, 224, 0.9);
            backdrop-filter: blur(12px);
          }
          .site-nav.scrolled {
            background: rgba(240, 235, 224, 0.97);
            padding-top: 14px;
            padding-bottom: 14px;
            border-color: rgba(14, 26, 15, 0.06);
          }

          /* WhatsApp pulse */
          @keyframes wa-pulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.4); }
            50% { box-shadow: 0 0 0 10px rgba(37, 211, 102, 0); }
          }
          .wa-fab {
            animation: wa-pulse 2.5s ease infinite;
          }
          .wa-fab:hover {
            animation: none;
            transform: scale(1.08);
          }

          /* Mobile menu */
          @media (max-width: 768px) {
            .nav-links { display: none !important; }
            .mobile-menu-btn { display: flex !important; }
          }

          /* WhatsApp CTA Button */
          .btn-nav-wa {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: var(--gold);
            color: var(--green-deep);
            padding: 10px 22px;
            border-radius: 2px;
            font-family: var(--font-dm-sans), sans-serif;
            font-size: 12px;
            font-weight: 500;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            text-decoration: none;
            transition: background 0.25s, transform 0.2s;
            flex-shrink: 0;
          }
          .btn-nav-wa:hover {
            background: #E8B96A;
          }
        `}</style>

        {/* ── NAVIGATION ── */}
        <nav className="site-nav" id="site-nav" suppressHydrationWarning>
          {/* Brand */}
          <a
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontFamily: "var(--font-dm-serif), Georgia, serif",
              fontSize: "22px",
              letterSpacing: "0.04em",
              color: "var(--cream)",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <div style={{ width: "80px", height: "80px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Image src="/logo.png" alt="Eden Foods & Health Products Logo" width={80} height={80} style={{ objectFit: "contain" }} />
            </div>
            <span style={{ color: "var(--gold)" }}>
              Eden Foods </span><span style={{ color: "var(--green-deep)" }}> & Health Products</span>
          </a>

          {/* Desktop links */}
          <div
            className="nav-links"
            style={{ display: "flex", alignItems: "center", gap: "40px" }}
          >
            <a href="/#about" className="nav-link">About</a>
            <a href="/products" className="nav-link">Products</a>
            <a href="/#contact" className="nav-link">Contact</a>

            {/* Divider */}
            <div
              style={{
                width: "1px",
                height: "16px",
                background: "rgba(240,235,224,0.15)",
              }}
            />

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/256704349251"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-nav-wa"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Order on WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="mobile-menu-btn"
            style={{
              display: "none",
              background: "none",
              border: "1px solid rgba(240,235,224,0.15)",
              color: "var(--cream)",
              padding: "8px 10px",
              borderRadius: "2px",
              cursor: "pointer",
              flexDirection: "column",
              gap: "4px",
            }}
            aria-label="Open menu"
          >
            <span style={{ display: "block", width: "20px", height: "1px", background: "var(--cream)" }} />
            <span style={{ display: "block", width: "14px", height: "1px", background: "var(--cream)" }} />
            <span style={{ display: "block", width: "20px", height: "1px", background: "var(--cream)" }} />
          </button>
        </nav>

        {/* Nav scroll script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var nav = document.getElementById('site-nav');
                if (!nav) return;
                function onScroll() {
                  if (window.scrollY > 60) nav.classList.add('scrolled');
                  else nav.classList.remove('scrolled');
                }
                window.addEventListener('scroll', onScroll, { passive: true });
              })();
            `,
          }}
        />

        {/* ── MAIN CONTENT ── */}
        <main style={{ flex: 1 }}>{children}</main>

        {/* ── FOOTER ── */}
        <footer
          style={{
            background: "var(--cream)",
            borderTop: "1px solid rgba(14,26,15,0.06)",
            padding: "56px 32px",
          }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
              gap: "32px",
            }}
          >
            {/* Brand */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontFamily: "var(--font-dm-serif), Georgia, serif",
                  fontSize: "20px",
                  letterSpacing: "0.04em",
                  color: "var(--green-deep)",
                }}
              >
                <div style={{ width: "80px", height: "80px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Image src="/logo.png" alt="Eden Foods & Health Products Logo" width={80} height={80} style={{ objectFit: "contain" }} />
                </div>
                <span style={{ color: "var(--gold)" }}>
                  Eden Foods </span><span style={{ color: "var(--green-deep)" }}> & Health Products</span>
              </div>
              <p
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontSize: "12px",
                  color: "var(--muted)",
                  marginTop: "6px",
                  fontWeight: 300,
                  letterSpacing: "0.05em",
                }}
              >
                Natural Agricultural Products
              </p>
            </div>

            {/* Center: links */}
            <div
              style={{
                display: "flex",
                gap: "32px",
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontSize: "11px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              <a href="/#about" className="nav-link">About</a>
              <a href="/products" className="nav-link">Products</a>
              <a href="/#contact" className="nav-link">Contact</a>
            </div>

            {/* Right: origin + copyright */}
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontSize: "11px",
                  color: "var(--gold)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                Elgon Region, Uganda
              </p>
              <p
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  fontSize: "11px",
                  color: "var(--muted)",
                  marginTop: "6px",
                  fontWeight: 300,
                }}
              >
                © {new Date().getFullYear()} Eden Foodss & Health Products
              </p>
            </div>
          </div>

          {/* Bottom rule */}
          <div
            style={{
              maxWidth: "1200px",
              margin: "40px auto 0",
              paddingTop: "32px",
              borderTop: "1px solid rgba(240,235,224,0.05)",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-dm-sans), sans-serif",
                fontSize: "11px",
                color: "var(--muted)",
                fontWeight: 300,
                letterSpacing: "0.06em",
                fontStyle: "italic",
              }}
            >
              Sourced from volcanic soils. Dried with care. Delivered with integrity.
            </p>
          </div>
        </footer>

        {/* ── FLOATING WHATSAPP ── */}
        <a
          href="https://wa.me/256704349251"
          target="_blank"
          rel="noopener noreferrer"
          className="wa-fab"
          aria-label="Chat on WhatsApp"
          style={{
            position: "fixed",
            bottom: "28px",
            right: "28px",
            width: "52px",
            height: "52px",
            borderRadius: "2px",
            background: "#25D366",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 24px rgba(37,211,102,0.35)",
            zIndex: 200,
            transition: "transform 0.2s",
            textDecoration: "none",
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </body>
    </html>
  );
}