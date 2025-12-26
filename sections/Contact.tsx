"use client"; // Form gönderimi ve state yönetimi için gerekli
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Mesajınız alındı! (Bu bir simülasyondur)");
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Başlık Grubu */}
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-semibold uppercase tracking-wider text-sm mb-3">İletişim</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900">Bizimle Bağlantıya Geçin</h3>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto italic">
            Sorularınız mı var? Ekibimiz size yardımcı olmaktan mutluluk duyacaktır.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-100">
          
          {/* Sol Taraf: İletişim Bilgileri */}
          <div className="bg-blue-600 p-12 text-white flex flex-col justify-between">
            <div>
              <h4 className="text-2xl font-bold mb-8 text-white">İletişim Bilgileri</h4>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl border border-white/20">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">Bizi Arayın</p>
                    <p className="text-lg font-medium">+90 (212) 000 00 00</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl border border-white/20">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">E-posta Gönderin</p>
                    <p className="text-lg font-medium">info@sirketiniz.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl border border-white/20">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">Ofisimizi Ziyaret Edin</p>
                    <p className="text-lg font-medium">Levent, Büyükdere Cad. No:123 İstanbul</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sosyal Medya Placeholder */}
            <div className="mt-12 pt-8 border-t border-white/20">
              <p className="text-sm text-blue-100 mb-4">Sosyal Medyada Takip Edin</p>
              <div className="flex gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all cursor-pointer"></div>
                ))}
              </div>
            </div>
          </div>

          {/* Sağ Taraf: Form Alanı */}
          <div className="p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Adınız</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 text-slate-600 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">E-posta</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 text-slate-600 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Konu</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl border text-slate-600 border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                  placeholder="Nasıl yardımcı olabiliriz?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Mesajınız</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl text-slate-600 border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Mesajınızı buraya yazın..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2 group"
              >
                Mesajı Gönder 
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}