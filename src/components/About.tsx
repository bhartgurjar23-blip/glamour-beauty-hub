import { motion } from "motion/react";
import interiorImg from "../assets/images/salon_interior_1779790716113.png";
import buildId from "../assets/images/bridal_makeup_1779790696596.png";

export function About() {
  return (
    <section id="about" className="py-24 bg-soft-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="w-12 h-[1px] bg-[#C8A96B]"></div>
              <span className="uppercase tracking-[0.4em] text-xs font-bold text-[#C8A96B]">About Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-[#2B2B2B]">
              A Sanctuary of <br /> <span className="italic text-[#8B5E57]">Modern Elegance</span>
            </h2>
            <p className="text-[#8B5E57]/80 leading-relaxed mb-6">
              Welcome to Glamour Beauty Hub, where luxury meets artistry. Inspired by the premium salon aesthetics of Gurgaon and top-tier beauty studios, we provide an unparalleled grooming and bridal experience.
            </p>
            <p className="text-[#8B5E57]/80 leading-relaxed mb-10">
              Our expert stylists and makeup artists specialize in HD bridal makeup, contemporary hair styling, and rejuvenating skin treatments in a warm, hygienic, and relaxing environment. We believe in transforming not just your look, but your confidence.
            </p>

            <div className="flex flex-wrap gap-8 md:gap-12 pt-6 mt-4 border-t border-[#EADBC8]">
              <div>
                <p className="text-3xl font-serif text-[#C8A96B] mb-1">5,000+</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-500">Happy Clients</p>
              </div>
              <div className="hidden md:block w-[1px] h-10 bg-[#EADBC8]"></div>
              <div>
                <p className="text-3xl font-serif text-[#C8A96B] mb-1">1,200+</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-500">Bridal Bookings</p>
              </div>
              <div className="hidden md:block w-[1px] h-10 bg-[#EADBC8]"></div>
              <div>
                <p className="text-3xl font-serif text-[#C8A96B] mb-1">Elite</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-500">Master Stylists</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 w-4/5 ml-auto">
              <img
                src={interiorImg}
                alt="Glamour Salon Interior"
                className="w-full h-[500px] object-cover shadow-2xl rounded-t-full"
              />
            </div>
            <div className="absolute bottom-10 left-0 w-2/3 z-20 border-4 border-soft-white rounded-t-full overflow-hidden shadow-2xl">
              <img
                src={buildId}
                alt="Bridal Makeup Artistry"
                className="w-full h-64 object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute top-10 right-10 w-full h-full border border-gold-accent flex items-center justify-center p-4 -z-10 rounded-t-full opacity-30 transform translate-x-4 -translate-y-4"></div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
