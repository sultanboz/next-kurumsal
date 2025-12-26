export default function About() {
    return (
        <section id="about" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 relative">
                        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80"
                                alt="Ekibimiz"
                                className="w-full h-[500px] object-cover"
                            />
                        </div>
                        {/* Dekoratif Arka Plan Kutusu */}
                        <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-blue-600/10 rounded-2xl z-0"></div>
                    </div>
                  {/* Sağ Taraf: Metin Alanı */}
          <div className="flex-1">
            <h2 className="text-blue-600 font-semibold mb-4 text-lg">Biz Kimiz?</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              10 Yıllık Deneyimle Dijital Dönüşüme Liderlik Ediyoruz
            </h3>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Şirketimiz, kurulduğu günden bu yana müşteri odaklı yaklaşımı ve yenilikçi çözümleriyle sektörde fark yaratmaktadır. Sadece teknoloji üretmiyor, işinizi geleceğe taşıyacak stratejiler geliştiriyoruz.
            </p>
            
            {/* Küçük İstatistikler */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-bold text-blue-600">150+</h4>
                <p className="text-slate-500 font-medium">Mutlu Müşteri</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-blue-600">300+</h4>
                <p className="text-slate-500 font-medium">Tamamlanan Proje</p>
              </div>
            </div>
          </div>
                </div>
            </div>
        </section>
    )
}