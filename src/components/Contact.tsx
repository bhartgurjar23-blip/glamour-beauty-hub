import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-soft-white border-t border-luxury-beige/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full h-[400px] bg-luxury-beige/20 mb-16 relative overflow-hidden flex items-center justify-center border border-luxury-beige">
            {/* Fake Map background for visual */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Gurgaon,India&zoom=13&size=1200x400&maptype=roadmap&sensor=false')] bg-cover bg-center mix-blend-multiply"></div>
            
            <div className="relative z-10 bg-glass p-6 md:p-8 text-center max-w-sm shadow-xl border border-luxury-beige/40">
                <h3 className="font-serif text-2xl mb-2">Visit Our Studio</h3>
                <p className="text-sm font-light text-text-dark/80 mb-4">Experience luxury pampering.</p>
                <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-text-dark text-soft-white text-xs uppercase tracking-widest hover:bg-warm-brown transition-colors">
                    <MapPin size={14} /> Get Directions
                </a>
            </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center lg:text-left">
            <div>
                <div className="w-10 h-10 rounded-full bg-primary-bg flex items-center justify-center mb-4 mx-auto lg:mx-0 shadow-sm border border-luxury-beige/50">
                    <Phone className="w-4 h-4 text-warm-brown" />
                </div>
                <h4 className="font-serif text-lg mb-2">Contact</h4>
                <p className="text-sm font-light text-text-dark/70">+91 98765 43210</p>
                <p className="text-sm font-light text-text-dark/70">Bookings via WhatsApp</p>
            </div>
            
            <div>
                <div className="w-10 h-10 rounded-full bg-primary-bg flex items-center justify-center mb-4 mx-auto lg:mx-0 shadow-sm border border-luxury-beige/50">
                    <MapPin className="w-4 h-4 text-warm-brown" />
                </div>
                <h4 className="font-serif text-lg mb-2">Location</h4>
                <p className="text-sm font-light text-text-dark/70">Shiv Colony, Sohna</p>
                <p className="text-sm font-light text-text-dark/70">Gurugram, Haryana</p>
            </div>

            <div>
                <div className="w-10 h-10 rounded-full bg-primary-bg flex items-center justify-center mb-4 mx-auto lg:mx-0 shadow-sm border border-luxury-beige/50">
                    <Clock className="w-4 h-4 text-warm-brown" />
                </div>
                <h4 className="font-serif text-lg mb-2">Timings</h4>
                <p className="text-sm font-light text-text-dark/70">Mon - Sun: 10:00 AM - 8:00 PM</p>
                <p className="text-sm font-light text-text-dark/70">Special hours for Brides</p>
            </div>

            <div>
                <div className="w-10 h-10 rounded-full bg-primary-bg flex items-center justify-center mb-4 mx-auto lg:mx-0 shadow-sm border border-luxury-beige/50">
                    <Mail className="w-4 h-4 text-warm-brown" />
                </div>
                <h4 className="font-serif text-lg mb-2">Email</h4>
                <p className="text-sm font-light text-text-dark/70">info@glamourbeautyhub.in</p>
                <p className="text-sm font-light text-text-dark/70">collaborations@glamourbeautyhub.in</p>
            </div>
        </div>
      </div>
    </section>
  );
}
