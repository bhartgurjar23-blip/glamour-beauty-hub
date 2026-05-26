export function Footer() {
  return (
    <footer className="bg-[#2B2B2B] text-white/70 py-12 border-t border-white/10 uppercase tracking-[0.2em] text-[10px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-center border-b border-white/10 pb-8 mb-8">
            <div className="text-center md:text-left">
                <h2 className="font-serif text-2xl tracking-tight text-white mb-2">Glamour <span className="text-[#C8A96B] italic">Beauty Hub</span></h2>
                <p className="opacity-80">Luxury Beauty Studio & Academy</p>
            </div>
            
            <div className="flex justify-center gap-6">
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">Facebook</a>
                <a href="#" className="hover:text-white transition-colors">WhatsApp</a>
            </div>
            
            <div className="text-center md:text-right flex items-center justify-center md:justify-end gap-6">
                 <div className="w-[1px] h-4 bg-white/20 hidden md:block"></div>
                <span className="text-[#C8A96B] font-bold tracking-widest hidden lg:block">Official Partner: Geetanjali Luxe</span>
                <a href="#book" className="inline-block border border-[#C8A96B] text-[#C8A96B] px-6 py-2 uppercase font-bold hover:bg-[#C8A96B] hover:text-[#2B2B2B] transition-colors">Book Now</a>
            </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 font-light text-white/40">
            <p>&copy; {new Date().getFullYear()} Glamour Beauty Hub. All Rights Reserved.</p>
            <div className="flex gap-4">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
        </div>
      </div>
    </footer>
  );
}
