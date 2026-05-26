import { motion } from "motion/react";
import heroImg from "../assets/images/hero_salon_1779790675548.png";

export function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          src={heroImg}
          alt="Luxury Salon Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-primary-bg/90 via-primary-bg/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[1px] bg-[#C8A96B]"></div>
              <span className="uppercase tracking-[0.4em] text-[#C8A96B] text-xs font-bold">
                Premium Gurgaon Aesthetic
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] text-[#2B2B2B] mb-6">
              Luxury Beauty & <br />
              <span className="italic text-[#8B5E57]">Bridal Makeovers</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-lg text-[#8B5E57]/80 mb-10 leading-relaxed max-w-md"
          >
            Transforming Confidence Through Beauty, Style & Elegance in a World-Class Environment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <a
              href="#book"
              className="px-8 py-4 bg-[#C8A96B] text-white font-bold rounded-sm uppercase text-xs tracking-widest hover:bg-[#b09355] transition-colors duration-300 flex items-center justify-center shadow-lg"
            >
              Book Appointment
            </a>
            <a
              href="#services"
              className="px-8 py-4 border border-[#8B5E57] text-[#8B5E57] bg-white/20 backdrop-blur-md font-bold rounded-sm uppercase text-xs tracking-widest hover:bg-[#8B5E57] hover:text-white transition-colors duration-300 flex items-center justify-center"
            >
              Explore Services
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Appointment Card */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="hidden lg:block absolute right-12 bottom-12 bg-glass p-6 max-w-sm border border-luxury-beige/30 shadow-2xl rounded-sm"
      >
        <h3 className="font-serif text-xl mb-2">Reserve Your Experience</h3>
        <p className="text-sm mb-4 text-text-dark/70">Secure your appointment for bridal or premium beauty services.</p>
        <a href="#book" className="text-warm-brown text-sm uppercase tracking-widest font-medium border-b border-warm-brown hover:text-text-dark transition-colors pb-1">
          Schedule Now &rarr;
        </a>
      </motion.div>
    </section>
  );
}
