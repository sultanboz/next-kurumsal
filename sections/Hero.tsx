"use client";
import { motion } from "framer-motion"; // Animasyon için (Opsiyonel)

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Arka Plan Görseli veya Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-black/70 z-10" />
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80')" }}
      />
 
      {/* İçerik */}
      <div className="relative z-20 text-center text-white px-4 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Geleceğin Teknolojisiyle <br /> 
          <span className="text-blue-400">İşinizi Büyütün</span>
        </h1>
        <p className="text-lg md:text-xl mb-10 text-gray-200">
          Kurumsal çözümlerimizle dijital dünyada fark yaratın. 
          Sizin için en iyi stratejileri geliştiriyoruz.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="#services" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all">
            Hizmetlerimizi Keşfedin
          </a>
          <a href="#contact" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-full font-semibold transition-all">
            Bizimle İletişime Geçin
          </a>
        </div>
      </div>
      
      {/* Aşağı Kaydır İkonu */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center py-2">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
}