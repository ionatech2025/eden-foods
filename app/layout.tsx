import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gidongo - Natural Wellness",
  description: "Natural agricultural products for nutrition and wellness from the Elgon region.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FDFBF7] text-[#332211] font-sans">
        {/* Sticky Navigation */}
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#EADCC6] shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <a href="/" className="flex items-center">
                  <span className="text-2xl font-bold text-[#2C5E3B]">Gidongo</span>
                  <span className="ml-2 text-sm text-[#D4A373] hidden sm:block">Natural Wellness</span>
                </a>
              </div>
              <div className="hidden md:flex space-x-8">
                <a href="/#about" className="hover:text-[#2C5E3B] font-medium transition">About</a>
                <a href="/products" className="hover:text-[#2C5E3B] font-medium transition">Products</a>
                <a href="/#contact" className="hover:text-[#2C5E3B] font-medium transition">Contact</a>
              </div>
              <div className="flex items-center space-x-4">
                <a href="https://wa.me/256704349251" target="_blank" rel="noopener noreferrer" className="bg-[#2C5E3B] text-white px-4 py-2 rounded-full font-medium hover:bg-[#1E4327] transition flex items-center space-x-2">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.301-.15-.178-.225-.751-.525-.15-.075-.824-.407-.975-.458-.15-.052-.26-.075-.371.075-.111.15-.429.525-.525.637-.096.112-.193.127-.494-.022-.301-.15-1.272-.469-2.419-1.493-.896-.796-1.5-.178-1.78-.178-.282 0-.429-.127-.525-.022-.096.112-.429.525-.525.637-.096.112-.193.127-.494-.022-.301-.15-1.272-.469-2.419-1.493-.896-.796-1.5-.178-1.78-.178-.282 0-.429-.127-.525-.022" />
                  </svg>
                  <span>Order Now</span>
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-[#2C5E3B] text-[#F4EAE0] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm">&copy; {new Date().getFullYear()} Gidongo Natural Wellness. All rights reserved.</p>
            <p className="text-xs mt-2 text-[#D4A373]">Sourced from the Elgon Region, Uganda.</p>
          </div>
        </footer>

        {/* Floating WhatsApp Button */}
        <a 
          href="https://wa.me/256704349251" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition duration-300 z-50 flex items-center justify-center"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.480 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.301-.15-.178-.225-.751-.525-.15-.075-.824-.407-.975-.458-.15-.052-.26-.075-.371.075-.111.15-.429.525-.525.637-.096.112-.193.127-.494-.022-.301-.15-1.272-.469-2.419-1.493-.896-.796-1.5-.178-1.78-.178-.282 0-.429-.127-.525-.022" />
          </svg>
        </a>
      </body>
    </html>
  );
}
