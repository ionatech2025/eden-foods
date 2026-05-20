"use client";

import Image from "next/image";
import { useState } from "react";

const products = [
    {
        name: "Activated Charcoal Powder",
        weight: "400g",
        price: "10,000",
        category: "Detox & Digestive Health",
        tag: "Bestseller",
        description: "100% natural activated charcoal powder from eucalyptus tree. Traditionally used for occasional bloating and digestive discomfort.",
        image: "/charcoal_powder.png",
    },
    {
        name: "Moringa Powder",
        weight: "250g",
        price: "10,000",
        category: "Detox & Digestive Health",
        tag: null,
        description: "Pure moringa powder packed with nutrients and antioxidants. Great for boosting immunity and energy.",
        image: "/moringa_powder.png",
    },
    {
        name: "Turmeric Powder",
        weight: "250g",
        price: "5,000",
        category: "Herbal Wellness",
        tag: null,
        description: "High-quality turmeric powder with active curcumin. Known for its anti-inflammatory properties.",
        image: "/turmeric_powder.png",
    },
    {
        name: "Ginger Powder",
        weight: "250g",
        price: "5,000",
        category: "Herbal Wellness",
        tag: null,
        description: "Spicy and aromatic ginger powder. Perfect for tea, cooking, and digestive support.",
        image: "/ginger_powder.png",
    },
    {
        name: "Sunflower Oil",
        weight: "1L",
        price: "10,000",
        category: "Natural Oils & Butters",
        tag: null,
        description: "Cold-pressed sunflower oil, pure and unrefined. Ideal for healthy cooking.",
        image: "/sunflower_oil.png",
    },
    {
        name: "Castor Oil",
        weight: "1L",
        price: "40,000",
        category: "Natural Oils & Butters",
        tag: "Premium",
        description: "Pure castor oil for hair and skin care. Rich in fatty acids and nutrients.",
        image: "/castor_oil.png",
    },
    {
        name: "Whole Wheat Flour",
        weight: "1kg",
        price: "4,500",
        category: "Food Products",
        tag: null,
        description: "Pure whole wheat flour, rich in fiber and nutrients. Perfect for baking and cooking.",
        image: "/wheat_flour.png",
    },
    {
        name: "Brown Sugar",
        weight: "1kg",
        price: "10,000",
        category: "Food Products",
        tag: null,
        description: "Natural brown sugar, unrefined to preserve its natural molasses and flavor.",
        image: "/brown_sugar.png",
    },
    {
        name: "Wheat Bran",
        weight: "1kg",
        price: "4,000",
        category: "Food Products",
        tag: null,
        description: "Wheat bran rich in dietary fiber. Great for digestive health and adding to cereals.",
        image: "/wheat_bran.png",
    },
    {
        name: "Wheat Germ",
        weight: "1kg",
        price: "4,000",
        category: "Food Products",
        tag: null,
        description: "Nutrient-dense wheat germ. Excellent source of vitamins, minerals, and healthy fats.",
        image: "/wheat_germ.png",
    },
];

const categories = ["All", "Detox & Digestive Health", "Herbal Wellness", "Natural Oils & Butters", "Food Products"];

const WAIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
);

export default function ProductsPage() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredProducts = selectedCategory === "All"
        ? products
        : products.filter(p => p.category === selectedCategory);

    return (
        <div style={{ background: "var(--green-deep)", minHeight: "100vh" }}>
            <style>{`
        .product-card {
          background: var(--green-mid);
          border: 1px solid rgba(240,235,224,0.07);
          border-radius: 2px;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), border-color 0.3s, box-shadow 0.4s;
          display: flex;
          flex-direction: column;
        }
        .product-card:hover {
          transform: translateY(-6px);
          border-color: rgba(200,148,58,0.3);
          box-shadow: 0 24px 48px rgba(0,0,0,0.5);
        }
        .product-card:hover .card-img {
          transform: scale(1.06);
        }
        .card-img {
          transition: transform 0.6s cubic-bezier(0.16,1,0.3,1);
        }

        .order-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 13px 20px;
          background: transparent;
          border: 1px solid rgba(200,148,58,0.4);
          color: var(--gold);
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 2px;
          transition: background 0.25s, border-color 0.25s, color 0.25s;
          cursor: pointer;
        }
        .order-btn:hover {
          background: var(--gold);
          border-color: var(--gold);
          color: var(--green-deep);
        }

        .filter-btn {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 8px 20px;
          border-radius: 2px;
          border: 1px solid rgba(240,235,224,0.12);
          background: transparent;
          color: var(--muted);
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, color 0.2s;
        }
        .filter-btn:hover,
        .filter-btn.active {
          background: rgba(200,148,58,0.12);
          border-color: rgba(200,148,58,0.4);
          color: var(--gold-light);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 1024px) {
          .products-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .products-grid { grid-template-columns: 1fr; }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up {
          animation: fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both;
        }
      `}</style>

            {/* ── PAGE HEADER ── */}
            <div
                style={{
                    paddingTop: "140px",
                    paddingBottom: "80px",
                    paddingLeft: "32px",
                    paddingRight: "32px",
                    borderBottom: "1px solid rgba(240,235,224,0.06)",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Decorative rings */}
                <div style={{ position: "absolute", top: "-120px", right: "-120px", width: "500px", height: "500px", borderRadius: "50%", border: "1px solid rgba(200,148,58,0.08)", pointerEvents: "none" }} />
                <div style={{ position: "absolute", top: "-60px", right: "-60px", width: "360px", height: "360px", borderRadius: "50%", border: "1px solid rgba(200,148,58,0.05)", pointerEvents: "none" }} />

                <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
                    {/* Breadcrumb */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "32px" }}>
                        <a href="/" style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "12px", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", transition: "color 0.2s" }}>Home</a>
                        <span style={{ color: "var(--gold)", opacity: 0.5, fontSize: "12px" }}>›</span>
                        <span style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "12px", color: "var(--gold)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Catalog</span>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "flex-end", gap: "32px" }}>
                        <div>
                            <p style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "11px", color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "16px" }}>
                                Health Products
                            </p>
                            <h1
                                style={{
                                    fontFamily: "var(--font-dm-serif), Georgia, serif",
                                    fontSize: "clamp(36px, 5vw, 64px)",
                                    fontWeight: 400,
                                    lineHeight: 1.1,
                                    color: "var(--cream)",
                                }}
                            >
                                The Full<br />
                                <em style={{ color: "var(--gold-light)" }}>Catalog.</em>
                            </h1>
                        </div>
                        <div style={{ textAlign: "right", paddingBottom: "8px" }}>
                            <p style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "13px", color: "var(--muted)", fontWeight: 300 }}>
                                {filteredProducts.length} products · Wandegeya Market
                            </p>
                            <p style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "13px", color: "var(--sand)", marginTop: "4px", fontWeight: 300 }}>
                                Zero additives, pure from source
                            </p>
                        </div>
                    </div>

                    {/* Category filters */}
                    <div style={{ display: "flex", gap: "10px", marginTop: "48px", flexWrap: "wrap" }}>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`filter-btn${cat === selectedCategory ? " active" : ""}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── PRODUCT GRID ── */}
            <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 32px 120px" }}>
                <div className="products-grid">
                    {filteredProducts.map((product, index) => (
                        <div
                            key={index}
                            className="product-card fade-up"
                            style={{ animationDelay: `${index * 0.07}s` }}
                        >
                            {/* Image */}
                            <div style={{ position: "relative", height: "260px", overflow: "hidden", flexShrink: 0 }}>
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="card-img"
                                    style={{ objectFit: "cover" }}
                                />
                                {/* Dark overlay at bottom for legibility */}
                                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(14,26,15,0.7) 0%, transparent 50%)" }} />

                                {/* Category pill */}
                                <div style={{ position: "absolute", top: "16px", left: "16px", background: "rgba(14,26,15,0.75)", backdropFilter: "blur(6px)", border: "1px solid rgba(240,235,224,0.12)", padding: "5px 12px", borderRadius: "2px" }}>
                                    <span style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "10px", color: "var(--muted)", letterSpacing: "0.14em", textTransform: "uppercase" }}>{product.category}</span>
                                </div>

                                {/* Tag badge */}
                                {product.tag && (
                                    <div style={{ position: "absolute", top: "16px", right: "16px", background: "var(--gold)", padding: "5px 12px", borderRadius: "2px" }}>
                                        <span style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "10px", color: "var(--green-deep)", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 500 }}>{product.tag}</span>
                                    </div>
                                )}

                                {/* Weight pill at bottom */}
                                <div style={{ position: "absolute", bottom: "16px", right: "16px" }}>
                                    <span style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "12px", color: "var(--sand)", letterSpacing: "0.06em" }}>{product.weight}</span>
                                </div>
                            </div>

                            {/* Content */}
                            <div style={{ padding: "28px 24px 24px", display: "flex", flexDirection: "column", flex: 1 }}>
                                {/* Name + price */}
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                                    <h3
                                        style={{
                                            fontFamily: "var(--font-dm-serif), Georgia, serif",
                                            fontSize: "20px",
                                            fontWeight: 400,
                                            color: "var(--cream)",
                                            lineHeight: 1.25,
                                            flex: 1,
                                        }}
                                    >
                                        {product.name}
                                    </h3>
                                    <div style={{ flexShrink: 0, textAlign: "right" }}>
                                        <p
                                            style={{
                                                fontFamily: "var(--font-dm-serif), Georgia, serif",
                                                fontSize: "22px",
                                                fontStyle: "italic",
                                                color: "var(--gold-light)",
                                                lineHeight: 1,
                                            }}
                                        >
                                            {product.price}
                                        </p>
                                        <p style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "10px", color: "var(--muted)", letterSpacing: "0.1em", marginTop: "2px" }}>UGX</p>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div style={{ width: "32px", height: "1px", background: "var(--gold)", opacity: 0.4, margin: "16px 0" }} />

                                {/* Description */}
                                <p
                                    style={{
                                        fontFamily: "var(--font-dm-sans), sans-serif",
                                        fontSize: "13px",
                                        lineHeight: 1.85,
                                        color: "var(--muted)",
                                        fontWeight: 300,
                                        flex: 1,
                                    }}
                                >
                                    {product.description}
                                </p>

                                {/* CTA */}
                                <div style={{ marginTop: "24px" }}>
                                    <a
                                        href={`https://wa.me/256704349251?text=Hello,%20I%20would%20like%20to%20order%20${encodeURIComponent(product.name)}%20(${encodeURIComponent(product.weight)})`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="order-btn"
                                    >
                                        <WAIcon />
                                        Order on WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── BOTTOM CTA ── */}
                <div
                    style={{
                        marginTop: "96px",
                        padding: "56px 48px",
                        border: "1px solid rgba(200,148,58,0.2)",
                        borderRadius: "2px",
                        background: "rgba(200,148,58,0.04)",
                        display: "grid",
                        gridTemplateColumns: "1fr auto",
                        gap: "32px",
                        alignItems: "center",
                    }}
                >
                    <div>
                        <p
                            style={{
                                fontFamily: "var(--font-dm-serif), Georgia, serif",
                                fontSize: "clamp(22px, 3vw, 32px)",
                                fontWeight: 400,
                                color: "var(--cream)",
                                lineHeight: 1.3,
                            }}
                        >
                            Can't find what you're looking for?<br />
                            <em style={{ color: "var(--gold-light)" }}>We may have it in stock.</em>
                        </p>
                        <p style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "14px", color: "var(--muted)", marginTop: "12px", fontWeight: 300 }}>
                            Message us directly — we source a wider range than what's listed here.
                        </p>
                    </div>
                    <a
                        href="https://wa.me/256704349251?text=Hello,%20I%20have%20a%20custom%20enquiry"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            background: "var(--gold)",
                            color: "var(--green-deep)",
                            padding: "14px 28px",
                            borderRadius: "2px",
                            fontFamily: "var(--font-dm-sans), sans-serif",
                            fontSize: "12px",
                            fontWeight: 500,
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            textDecoration: "none",
                            whiteSpace: "nowrap",
                            transition: "background 0.25s",
                            flexShrink: 0,
                        }}
                    >
                        <WAIcon />
                        Chat with Us
                    </a>
                </div>
            </div>
        </div>
    );
}