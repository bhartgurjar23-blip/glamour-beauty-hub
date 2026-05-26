import { motion } from "motion/react";
import { Sparkles, Scissors, Droplets, Paintbrush, Flower2 } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "Bridal & HD Makeup",
      desc: "Flawless, long-lasting premium bridal looks.",
      icon: <Sparkles className="w-5 h-5 text-[#C8A96B]" />,
    },
    {
      title: "Hair Styling & Coloring",
      desc: "Balayage, global color, and modern cuts.",
      icon: <Scissors className="w-5 h-5 text-[#C8A96B]" />,
    },
    {
      title: "Hair Spa & Keratin",
      desc: "Rejuvenating treatments for silky smooth hair.",
      icon: <Droplets className="w-5 h-5 text-[#C8A96B]" />,
    },
    {
      title: "Skin Treatments",
      desc: "Advanced facials, cleanups, and glowing skin prep.",
      icon: <Flower2 className="w-5 h-5 text-[#C8A96B]" />,
    },
    {
      title: "Nail Extensions",
      desc: "Acrylic, gel, and modern nail art designs.",
      icon: <Paintbrush className="w-5 h-5 text-[#C8A96B]" />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-primary-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="uppercase tracking-[0.4em] text-xs font-bold text-[#C8A96B]">Our Expertise</span>
            <div className="hidden md:block w-12 h-[1px] bg-[#C8A96B]"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-[#2B2B2B]">Signature Services</h2>
          <p className="text-[#8B5E57]/80 text-lg leading-relaxed max-w-md mx-auto">Experience luxury treatments crafted exclusively for you using premium international products.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const isAlternate = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group p-6 rounded-3xl flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                  isAlternate
                    ? "bg-[#EADBC8]/30 border border-white"
                    : "bg-white shadow-sm border border-[#EADBC8]"
                }`}
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${
                  isAlternate ? "bg-white" : "bg-[#F8F3EE]"
                }`}>
                  {service.icon}
                </div>
                <div>
                  <h3 className={`font-serif text-xl mb-1 ${
                    isAlternate ? "text-[#8B5E57]" : "text-[#2B2B2B]"
                  }`}>{service.title}</h3>
                  <p className="text-[11px] text-gray-600 uppercase tracking-wider mb-6">{service.desc}</p>
                </div>
                
                <a href="#book" className={`text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 transition-colors ${
                  isAlternate ? "text-[#8B5E57]" : "text-[#C8A96B]"
                }`}>
                  Book Now <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
                </a>
              </motion.div>
            );
          })}
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="group bg-[#D8B4A0] p-6 rounded-3xl flex flex-col justify-center items-center text-center relative overflow-hidden h-full min-h-[220px]"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B2B2B]/60 to-transparent"></div>
            <h3 className="font-serif text-2xl text-white mb-4 relative z-10">View Full Menu</h3>
            <a href="#contact" className="px-6 py-3 border border-white text-white text-[10px] tracking-widest uppercase transition-colors relative z-10 hover:bg-white hover:text-[#8B5E57]">
              Download PDF
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
