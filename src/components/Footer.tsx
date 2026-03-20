import { Dribbble as Basketball, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-asphalt border-t border-white/5 py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Basketball className="text-court-orange w-8 h-8" />
            <span className="font-display text-2xl tracking-tighter neon-glow">
              STREET <span className="text-court-orange">HOOPZ</span> MY
            </span>
          </div>
          <p className="text-white/60 max-w-md mb-6 font-sans leading-relaxed">
            The ultimate Malaysian street basketball arcade experience. 
            Celebrating the culture, the courts, and the legends of Malaysia. 
            Bola. Litar. Malaysia.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/40 hover:text-court-orange transition-colors"><Instagram size={24} /></a>
            <a href="#" className="text-white/40 hover:text-court-orange transition-colors"><Twitter size={24} /></a>
            <a href="#" className="text-white/40 hover:text-court-orange transition-colors"><Facebook size={24} /></a>
            <a href="#" className="text-white/40 hover:text-court-orange transition-colors"><Youtube size={24} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-xl mb-4 text-white/90">Quick Links</h4>
          <ul className="space-y-2 text-white/50 font-sans">
            <li><a href="#" className="hover:text-court-orange transition-colors">Play Now</a></li>
            <li><a href="#" className="hover:text-court-orange transition-colors">Tournaments</a></li>
            <li><a href="#" className="hover:text-court-orange transition-colors">Leaderboards</a></li>
            <li><a href="#" className="hover:text-court-orange transition-colors">Shop</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl mb-4 text-white/90">Community</h4>
          <ul className="space-y-2 text-white/50 font-sans">
            <li><a href="#" className="hover:text-court-orange transition-colors">Guidelines</a></li>
            <li><a href="#" className="hover:text-court-orange transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-court-orange transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-court-orange transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-white/30 text-sm font-sans">
        &copy; {new Date().getFullYear()} STREET HOOPZ MY. All rights reserved. 
        <span className="mx-2">|</span> 
        Made with ❤️ in Malaysia.
      </div>
    </footer>
  );
}
