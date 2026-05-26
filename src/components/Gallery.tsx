import { motion } from "motion/react";
import interiorImg from "../assets/images/salon_interior_1779790716113.png";
import bridalImg from "../assets/images/bridal_makeup_1779790696596.png";
import heroImg from "../assets/images/hero_salon_1779790675548.png";

export function Gallery() {
  const images = [
    { src: heroImg, category: "Interior", size: "md:col-span-2 md:row-span-2" },
    { src: bridalImg, category: "Bridal", size: "md:col-span-1 md:row-span-1" },
    { src: interiorImg, category: "Interior", size: "md:col-span-1 md:row-span-2" },
    { src: bridalImg, category: "Makeup", size: "md:col-span-1 md:row-span-1" },
  ];

  return (
    <section id="gallery" className="py-24 bg-soft-white text-text-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[1px] bg-[#C8A96B]"></div>
              <span className="uppercase tracking-[0.4em] text-xs font-bold text-[#C8A96B]">Portfolio</span>
            </div>
            <h2 className="text-4xl font-serif text-[#2B2B2B]">Curated Looks</h2>
          </div>
          <div className="flex gap-4 mt-6 md:mt-0 overflow-x-auto pb-2">
             <button className="text-xs uppercase tracking-widest border-b border-text-dark pb-1 text-nowrap">All</button>
             <button className="text-xs uppercase tracking-widest text-text-dark/50 hover:text-text-dark pb-1 transition-colors text-nowrap">Bridal</button>
             <button className="text-xs uppercase tracking-widest text-text-dark/50 hover:text-text-dark pb-1 transition-colors text-nowrap">Hair</button>
             <button className="text-xs uppercase tracking-widest text-text-dark/50 hover:text-text-dark pb-1 transition-colors text-nowrap">Makeup</button>
             <button className="text-xs uppercase tracking-widest text-text-dark/50 hover:text-text-dark pb-1 transition-colors text-nowrap">Interior</button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[600px]">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`relative group overflow-hidden bg-primary-bg ${img.size}`}
            >
              <img src={img.src} alt="Gallery Image" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-soft-white text-xs uppercase tracking-widest font-medium border border-soft-white/50 px-4 py-2 backdrop-blur-sm">
                  {img.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a href="#" className="inline-block px-8 py-3 border border-text-dark uppercase tracking-widest text-xs hover:bg-text-dark hover:text-soft-white transition-colors">
            View Full Gallery
          </a>
        </div>
      </div>
    </section>
  );
}
