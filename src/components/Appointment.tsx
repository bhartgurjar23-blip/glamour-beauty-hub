import { motion } from "motion/react";

export function Appointment() {
  return (
    <section id="book" className="py-24 bg-text-dark relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-text-dark to-transparent"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-soft-white p-8 md:p-12 rounded-sm shadow-2xl flex flex-col lg:flex-row gap-12">
          
          <div className="lg:w-1/2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[1px] bg-[#C8A96B]"></div>
              <span className="uppercase tracking-[0.4em] text-xs font-bold text-[#C8A96B]">Reservation</span>
            </div>
            <h2 className="text-4xl font-serif mb-6 text-[#2B2B2B]">Book Your <br/>Premium Experience</h2>
            <p className="text-[#8B5E57]/80 leading-relaxed mb-8">
              Secure your appointment for expert styling, bridal makeovers, or rejuvenating skin therapies. Our booking manager will confirm your slot via WhatsApp.
            </p>
            
            <div className="bg-primary-bg p-6 border-l-4 border-warm-brown">
              <h4 className="font-medium text-sm mb-2 uppercase tracking-wider">Fast Track via WhatsApp</h4>
              <p className="text-sm font-light text-text-dark/70 mb-4">In a hurry? Directly chat with our front desk.</p>
              <button className="px-6 py-2 bg-[#25D366] text-soft-white text-sm uppercase tracking-wider hover:bg-[#1ebd5b] transition-colors rounded-sm flex items-center gap-2">
                WhatsApp Us
              </button>
            </div>
          </div>

          <div className="lg:w-1/2">
            <form className="space-y-4 text-sm font-light">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="fname" className="text-xs uppercase tracking-widest text-text-dark/70">First Name</label>
                  <input type="text" id="fname" className="w-full bg-primary-bg border border-luxury-beige p-3 outline-none focus:border-warm-brown transition-colors" />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="lname" className="text-xs uppercase tracking-widest text-text-dark/70">Last Name</label>
                  <input type="text" id="lname" className="w-full bg-primary-bg border border-luxury-beige p-3 outline-none focus:border-warm-brown transition-colors" />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="phone" className="text-xs uppercase tracking-widest text-text-dark/70">Phone Number</label>
                <input type="tel" id="phone" className="w-full bg-primary-bg border border-luxury-beige p-3 outline-none focus:border-warm-brown transition-colors" />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="service" className="text-xs uppercase tracking-widest text-text-dark/70">Required Service</label>
                <select id="service" defaultValue="" className="w-full bg-primary-bg border border-luxury-beige p-3 outline-none focus:border-warm-brown transition-colors appearance-none text-text-dark">
                  <option value="" disabled>Select a Service</option>
                  <option value="bridal">Bridal Makeup</option>
                  <option value="party">Party / HD Makeup</option>
                  <option value="hair">Hair Styling & Color</option>
                  <option value="skin">Skin Treatments & Facials</option>
                  <option value="nails">Nail Extensions</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4 pb-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="date" className="text-xs uppercase tracking-widest text-text-dark/70">Preferred Date</label>
                  <input type="date" id="date" className="w-full bg-primary-bg border border-luxury-beige p-3 outline-none focus:border-warm-brown transition-colors text-text-dark/80" />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="time" className="text-xs uppercase tracking-widest text-text-dark/70">Preferred Time</label>
                  <input type="time" id="time" className="w-full bg-primary-bg border border-luxury-beige p-3 outline-none focus:border-warm-brown transition-colors text-text-dark/80" />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-text-dark text-soft-white py-4 uppercase tracking-widest font-medium text-sm hover:bg-warm-brown transition-colors duration-300"
              >
                Request Appointment
              </motion.button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
