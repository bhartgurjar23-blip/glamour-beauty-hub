import { motion } from "motion/react";
import { Instagram as InstaIcon } from "lucide-react";
import interiorImg from "../assets/images/salon_interior_1779790716113.png";
import bridalImg from "../assets/images/bridal_makeup_1779790696596.png";

export function Instagram() {
  const posts = [bridalImg, interiorImg, bridalImg, interiorImg]; // using placeholders

  return (
    <section className="py-24 bg-primary-bg border-t border-luxury-beige/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <InstaIcon className="w-8 h-8 mx-auto mb-4 text-warm-brown" />
          <h2 className="text-3xl font-serif mb-2">@GlamourBeautyHub</h2>
          <p className="text-sm text-text-dark/60 font-light">Follow our latest transformations on Instagram</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {posts.map((src, idx) => (
            <motion.a
              href="#"
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group overflow-hidden block aspect-square"
            >
              <img src={src} alt="Instagram Post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <InstaIcon className="text-soft-white w-8 h-8" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
