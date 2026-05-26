import { motion } from "motion/react";
import bridalImg1 from "../assets/images/bridal_makeup_1779790696596.png";

export function BridalShowcase() {
  return (
    <section id="bridal" className="py-24 bg-luxury-beige/20 border-y border-luxury-beige/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[1px] bg-[#C8A96B]"></div>
              <span className="uppercase tracking-[0.4em] text-xs font-bold text-[#C8A96B]">The Brides of Glamour</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif mb-4 text-[#2B2B2B]">Bridal Elegance</h2>
            <p className="text-[#8B5E57]/80 text-lg leading-relaxed">
              Crafting timeless memories with our premium bridal makeovers. We ensure you look absolutely radiant on your special day.
            </p>
          </div>
          <a href="#gallery" className="hidden md:inline-block border-b border-[#2B2B2B] pb-1 text-xs uppercase tracking-widest hover:text-[#C8A96B] hover:border-[#C8A96B] transition-colors mb-2 font-bold text-[#2B2B2B]">
            View Lookbook
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-auto md:h-[600px]">
          {/* Main Feature */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-8 bg-[#D8B4A0] rounded-[40px] relative group overflow-hidden"
          >
            <img src={bridalImg1} alt="Premium Bridal Makeup" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-soft-white">
              <span className="bg-soft-white/20 backdrop-blur-sm px-3 py-1 text-xs uppercase tracking-widest mb-3 inline-block">HD Bridal</span>
              <h3 className="text-2xl font-serif">The Royal Indian Bride</h3>
            </div>
          </motion.div>

          <div className="md:col-span-4 grid grid-rows-2 gap-4">
             {/* We can use the hero or interior image with different object position as a filler, or just styled boxes */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl relative group overflow-hidden border border-[#EADBC8] flex items-center justify-center p-8 shadow-sm"
            >
               <div className="text-center">
                  <h3 className="font-serif text-xl mb-2 text-[#2B2B2B]">Engagement Makeovers</h3>
                  <p className="text-[11px] text-[#8B5E57] uppercase tracking-wider">Soft glam aesthetics.</p>
               </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#EADBC8]/30 rounded-3xl relative group overflow-hidden flex items-center justify-center text-[#2B2B2B] p-8 border border-white"
            >
               <div className="text-center relative z-10">
                  <h3 className="font-serif text-xl mb-2 text-[#8B5E57]">Pre-Bridal Packages</h3>
                  <a href="#contact" className="text-[10px] uppercase tracking-[0.2em] font-bold border-b border-[#2B2B2B]/50 pb-1 mt-4 inline-block hover:border-[#8B5E57] transition-colors">Enquire Now</a>
               </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
