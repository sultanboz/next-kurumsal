'use client';
export default function Navbar() {
    const menuItems = [
        { name: "Ana Sayfa", href: "#home" },
        { name: "Hakkımızda", href: "#about" },
        { name: "Hizmetler", href: "#services" },
        { name: "İletişim", href: "#contact" },
      ];
    return (
        <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo Alanı */}
          <div className="text-2xl font-bold text-blue-600">
            LOGO
          </div>
  
          {/* Menü Linkleri */}
          <div className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
              >
                {item.name}
              </a>
            ))}
          </div>
  
          {/* Mobil Menü Butonu (Şimdilik sadece görsel) */}
          <button className="md:hidden p-2 text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </nav>
    )
}