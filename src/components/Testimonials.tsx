import { motion } from "motion/react";
import { Star } from "lucide-react";
import { useState, useEffect } from "react";

export function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Simran K.",
      role: "Bride",
      content: "The team at Glamour Beauty Hub made me feel like royalty on my wedding day. The HD makeup was flawless and lasted completely through my reception. Highly recommended for Gurgaon and Sohna brides!",
      rating: 5,
    },
    {
      id: 2,
      name: "Priyanka S.",
      role: "Regular Client",
      content: "I've been coming here for my keratin treatments and haircuts for over a year. The ambience is incredibly luxurious and the staff is so warm and professional.",
      rating: 5,
    },
    {
      id: 3,
      name: "Aarti M.",
      role: "Bride",
      content: "Absolutely stunning engagement makeup. They understood exactly what I wanted - a soft glam look that wasn't over the top. The salon is pristine and elegant.",
      rating: 5,
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <section className="py-24 bg-primary-bg overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-nude-pink/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-luxury-beige/20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="uppercase tracking-[0.4em] text-xs font-bold text-[#C8A96B]">Client Diaries</span>
            <div className="hidden md:block w-12 h-[1px] bg-[#C8A96B]"></div>
          </div>
          <h2 className="text-4xl font-serif text-[#2B2B2B]">Words of Love</h2>
        </div>

        <div className="relative h-[250px]">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ 
                opacity: activeIndex === idx ? 1 : 0,
                x: activeIndex === idx ? 0 : -50,
                pointerEvents: activeIndex === idx ? "auto" : "none"
              }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-soft-white p-8 md:p-12 shadow-lg rounded-sm text-center flex flex-col items-center justify-center border border-luxury-beige/50"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-warm-brown text-warm-brown" />
                ))}
              </div>
              <p className="text-lg md:text-xl font-serif italic text-text-dark mb-8 leading-relaxed">
                "{review.content}"
              </p>
              <div>
                <h4 className="font-medium text-sm tracking-wider uppercase">{review.name}</h4>
                <span className="text-xs text-text-dark/50 tracking-widest uppercase">{review.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="flex justify-center gap-2 mt-8">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${activeIndex === idx ? "bg-warm-brown w-6" : "bg-luxury-beige"}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
