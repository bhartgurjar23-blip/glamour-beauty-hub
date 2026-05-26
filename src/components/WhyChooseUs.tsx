import { motion } from "motion/react";
import { ShieldCheck, Gem, UserCheck, Star, Clock, Heart } from "lucide-react";

export function WhyChooseUs() {
  const reasons = [
    {
      title: "Premium Products",
      desc: "We exclusively use top-tier international brands for makeup and hair care.",
      icon: <Gem className="w-5 h-5 text-[#C8A96B]" />,
    },
    {
      title: "Certified Experts",
      desc: "Our stylists are highly trained professionals with years of industry experience.",
      icon: <UserCheck className="w-5 h-5 text-[#C8A96B]" />,
    },
    {
      title: "Hygienic Environment",
      desc: "We maintain ultra-sanitary conditions, sanitizing tools before every use.",
      icon: <ShieldCheck className="w-5 h-5 text-[#C8A96B]" />,
    },
    {
      title: "Customized Looks",
      desc: "Every face is unique. We tailor our styling to enhance your natural beauty.",
      icon: <Star className="w-5 h-5 text-[#C8A96B]" />,
    },
    {
      title: "Trend-Based Styling",
      desc: "Always up-to-date with modern global beauty and bridal trends.",
      icon: <Clock className="w-5 h-5 text-[#C8A96B]" />,
    },
    {
      title: "Bridal Specialists",
      desc: "Experts in traditional, contemporary, and airbrush HD bridal makeovers.",
      icon: <Heart className="w-5 h-5 text-[#C8A96B]" />,
    },
  ];

  return (
    <section className="py-24 bg-soft-white border-b border-luxury-beige/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="uppercase tracking-[0.4em] text-xs font-bold text-[#C8A96B]">The Glamour Standard</span>
            <div className="hidden md:block w-12 h-[1px] bg-[#C8A96B]"></div>
          </div>
          <h2 className="text-4xl font-serif mb-4 text-[#2B2B2B]">Why Choose Us</h2>
          <p className="text-[#8B5E57]/80 text-lg leading-relaxed">Why hundreds of brides and clients trust us with their most important days.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-6 rounded-3xl shadow-sm border border-[#EADBC8] hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-10 h-10 bg-[#F8F3EE] rounded-full flex items-center justify-center mb-6">
                {reason.icon}
              </div>
              <h3 className="font-serif text-xl text-[#2B2B2B] mb-2">{reason.title}</h3>
              <p className="text-[11px] text-gray-600 uppercase tracking-wider">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
