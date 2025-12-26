"use client";
import { Globe, BarChart3, Rocket } from "lucide-react"; // Profesyonel ikonlar
import { motion } from "framer-motion";
export default function Services() {
    const services = [
        {
            title: "Web Tasarım",
            desc: "Kullanıcı deneyimi odaklı, hızlı ve tüm cihazlarla uyumlu modern web arayüzleri geliştiriyoruz.",
            icon: <Globe className="w-8 h-8 " />
        },
        {
            title: "SEO Analizi",
            desc: "İşletmenizi Google aramalarında üst sıralara taşıyacak stratejik veri analizi ve optimizasyon.",
            icon: <BarChart3 className="w-8 h-8" />
        },
        {
            title: "Dijital Pazarlama",
            desc: "Hedef kitlenize en doğru kanallardan ulaşmanızı sağlayan kapsamlı reklam yönetimi.",
            icon: <Rocket className="w-8 h-8 " />
        },
    ];

    return (
        <section id="services" className="py-24 bg-slate-50"> {/* Arka planı hafif gri yaparak kartları öne çıkardık */}
            <motion.div
            initial={{ opacity: 0, y: 20 }} // Başlangıçta görünmez ve 20px aşağıda
            whileInView={{ opacity: 1, y: 0 }} // Görünce opaklık 1 ve yerine oturur
            viewport={{ once: true }} // Sadece ilk girişte çalışsın
            transition={{ duration: 0.6 }} // Yarım saniyeden biraz fazla sürsün
            className="max-w-7xl mx-auto px-6">

                {/* Başlık Grubu */}
                <div className="text-center mb-16">
                    <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">Uzmanlık Alanlarımız</h2>
                    <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                        İşinizi Büyüten Çözümler
                    </h3>
                    <div className="mt-4 w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div> {/* Dekoratif çizgi */}
                </div>

                {/* Kartlar */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {services.map((service, index) => (
                      <motion.div 
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.2 }} // 0.2, 0.4, 0.6 saniye bekleyerek sırayla gelir
                      className="group bg-white p-10 ..."
                    >
                            {/* İkon Konteynırı */}
                            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 
                                         group-hover:bg-blue-600 transition-colors duration-300">

                                {/* İkonun Kendisi */}
                                <div className="text-blue-600 group-hover:text-white transition-colors duration-300">
                                    {service.icon}
                                </div>

                            </div>
                            <h4 className="text-2xl font-bold text-slate-800 mb-4">{service.title}</h4>
                            <p className="text-slate-600 leading-relaxed">
                                {service.desc}
                            </p>

                            {/* İnce bir "Daha Fazla" linki ekleyelim, profesyonelliği artırır */}
                            <div className="mt-6 flex items-center text-blue-600 font-semibold cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                                Detaylı Bilgi →
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}