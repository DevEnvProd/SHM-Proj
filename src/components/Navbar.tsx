import { motion } from 'motion/react';
import { Dribbble as Basketball, Trophy, ShoppingBag, Users, Info, Home } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'lobby', label: 'Play', icon: Basketball },
    { id: 'tournaments', label: 'Tournaments', icon: Trophy },
    { id: 'shop', label: 'Shop', icon: ShoppingBag },
    { id: 'leaderboards', label: 'Rankings', icon: Users },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-asphalt/80 backdrop-blur-md border-b border-white/10 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onPageChange('home')}
        >
          <Basketball className="text-court-orange w-8 h-8" />
          <span className="font-display text-2xl tracking-tighter neon-glow">
            STREET <span className="text-court-orange">HOOPZ</span> MY
          </span>
        </motion.div>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`flex items-center gap-1.5 font-display text-lg transition-colors hover:text-court-orange ${
                currentPage === item.id ? 'text-court-orange' : 'text-white/70'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onPageChange('lobby')}
          className="bg-court-orange text-white px-6 py-2 rounded-full font-display text-xl neon-border hover:bg-orange-600 transition-colors"
        >
          PLAY NOW
        </motion.button>
      </div>
    </nav>
  );
}
