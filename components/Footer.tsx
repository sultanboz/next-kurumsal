export default function Footer() {
    return (
      <footer className="py-12 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="text-xl font-bold text-blue-400 tracking-tight">KURUMSAL</span>
            <p className="text-slate-400 text-sm mt-2">© 2025 Tüm hakları saklıdır.</p>
          </div>
          
          <div className="flex gap-8 text-sm text-slate-400">
            <a href="#about" className="hover:text-white transition-colors">Hakkımızda</a>
            <a href="#services" className="hover:text-white transition-colors">Hizmetler</a>
            <a href="#contact" className="hover:text-white transition-colors">İletişim</a>
          </div>
        </div>
      </footer>
    );
  }