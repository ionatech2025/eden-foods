import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#FDFBF7] text-[#332211] font-sans antialiased">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#F4EAE0] py-20 lg:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#2C5E3B] rounded-full filter blur-3xl"></div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#D4A373] rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold text-[#D4A373] tracking-widest uppercase">Pure & Natural</span>
              <h1 className="mt-4 text-4xl lg:text-5xl font-extrabold text-[#2C5E3B] leading-tight">
                Natural Agricultural Products for Nutrition & Wellness
              </h1>
              <p className="mt-6 text-lg text-[#5C4D3C] leading-relaxed">
                Pure, naturally processed products sourced from the Elgon region and carefully prepared to preserve their nutritional and traditional wellness benefits.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <a href="/products" className="bg-[#2C5E3B] text-white px-6 py-3 rounded-full font-medium hover:bg-[#1E4327] transition shadow-lg shadow-[#2C5E3B]/20 text-center">
                  Browse Products
                </a>
                <a href="#about" className="bg-white text-[#2C5E3B] border border-[#2C5E3B] px-6 py-3 rounded-full font-medium hover:bg-[#FDFBF7] transition text-center">
                  Our Story
                </a>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="/hero_products.png" 
                alt="Natural agricultural products" 
                fill 
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm font-semibold text-[#D4A373] tracking-widest uppercase">Our Process</span>
            <h2 className="mt-2 text-3xl lg:text-4xl font-bold text-[#2C5E3B]">Sourced from the Elgon Highlands</h2>
            <p className="mt-4 text-lg text-[#5C4D3C]">
              Our products come from trusted farms in the Elgon highlands, benefiting from rich volcanic soils and clean air. We use low-heat drying and grinding methods to preserve nutrients, natural color, and active compounds.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-[#EADCC6] hover:shadow-lg transition">
              <div className="w-12 h-12 bg-[#F4EAE0] rounded-xl flex items-center justify-center text-[#2C5E3B]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2.935M16 20.25a7.5 7.5 0 115.5-13.5M12 22a10 10 0 110-20 10 10 0 010 20z"></path></svg>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-[#2C5E3B]">Natural Sourcing</h3>
              <p className="mt-2 text-[#5C4D3C]">Grown on fertile volcanic soils using traditional, chemical-free methods.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-[#EADCC6] hover:shadow-lg transition">
              <div className="w-12 h-12 bg-[#F4EAE0] rounded-xl flex items-center justify-center text-[#2C5E3B]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-[#2C5E3B]">Careful Processing</h3>
              <p className="mt-2 text-[#5C4D3C]">Low-heat drying preserves the vital nutrients and aroma of our herbs.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-[#EADCC6] hover:shadow-lg transition">
              <div className="w-12 h-12 bg-[#F4EAE0] rounded-xl flex items-center justify-center text-[#2C5E3B]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-[#2C5E3B]">Zero Additives</h3>
              <p className="mt-2 text-[#5C4D3C]">No chemical preservatives, artificial fillers, or artificial colors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Banner */}
      <section className="py-16 bg-[#2C5E3B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">Explore Our Natural Catalog</h2>
          <p className="mt-4 text-lg text-[#F4EAE0]/80">From activated charcoal to pure moringa, find the perfect support for your wellness.</p>
          <div className="mt-8">
            <a href="/products" className="bg-white text-[#2C5E3B] px-8 py-3 rounded-full font-medium hover:bg-[#FDFBF7] transition inline-block">
              View All Products
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="text-sm font-semibold text-[#D4A373] tracking-widest uppercase">Contact Us</span>
              <h2 className="mt-2 text-3xl lg:text-4xl font-bold text-[#2C5E3B]">Get in Touch</h2>
              <p className="mt-4 text-lg text-[#5C4D3C]">
                Have questions or want to place an order? Contact us directly or visit our shop in Wandegeya.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-[#F4EAE0] rounded-full flex items-center justify-center text-[#2C5E3B]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.686l1.514 2.21a1 1 0 01-.25 1.285L8.59 5.82a1 1 0 00-.61.63L7.5 7.5a1 1 0 00.32 1l3.5 3.5a1 1 0 001 .32l.68-.42a1 1 0 00.63-.61l1.54 1.54a1 1 0 011.285-.25l2.21 1.514a1 1 0 01.686.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                  <div>
                    <p className="text-sm text-[#D4A373] font-medium">Call Us</p>
                    <p className="text-[#332211]">0786074259 / 0704349251</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-[#F4EAE0] rounded-full flex items-center justify-center text-[#2C5E3B]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <p className="text-sm text-[#D4A373] font-medium">Email Us</p>
                    <p className="text-[#332211]">gregorydan2005@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-[#F4EAE0] rounded-full flex items-center justify-center text-[#2C5E3B]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <div>
                    <p className="text-sm text-[#D4A373] font-medium">Visit Us</p>
                    <p className="text-[#332211]">Wandegeya Market, South Wing, Wandegeya</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#F4EAE0]/50 p-8 rounded-2xl border border-[#EADCC6]">
              <h3 className="text-xl font-bold text-[#2C5E3B]">Delivery Information</h3>
              <div className="mt-4 space-y-4 text-sm text-[#5C4D3C]">
                <div>
                  <p className="font-semibold text-[#332211]">Kampala Orders</p>
                  <p>Deliveries within Kampala are available at a fee depending on distance.</p>
                </div>
                <div>
                  <p className="font-semibold text-[#332211]">Upcountry Orders</p>
                  <p>Sent via bus or taxi. Mobile money payment is required before dispatch.</p>
                </div>
                <div>
                  <p className="font-semibold text-[#332211]">Operating Hours</p>
                  <p>Sunday – Friday: 8:00 AM – 7:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
