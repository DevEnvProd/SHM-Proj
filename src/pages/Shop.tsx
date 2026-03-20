import { motion } from 'motion/react';
import { ShoppingBag, Zap, Flame, Trophy, ShoppingCart, Filter, Search } from 'lucide-react';
import { Button, Card } from '../components/UI';
import { shopItems } from '../data/shop';
import { useState } from 'react';

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Shoes', 'Jersey', 'Headband', 'Special'];

  const filteredItems = activeCategory === 'All' 
    ? shopItems 
    : shopItems.filter(item => item.category === activeCategory);

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-16"
      >
        <h1 className="text-6xl font-display mb-2 neon-glow">STREETWEAR <span className="text-court-orange">SHOP</span></h1>
        <p className="text-white/50 font-display tracking-widest uppercase italic">Gear up for the court</p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar / Filters */}
        <div className="lg:w-1/4 space-y-8">
          <section>
            <h2 className="text-2xl font-display mb-6 flex items-center gap-2">
              <Filter className="text-court-orange" /> CATEGORIES
            </h2>
            <div className="space-y-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-6 py-3 rounded-xl font-display text-lg transition-all border-2 ${
                    activeCategory === cat 
                      ? 'bg-court-orange border-court-orange text-white neon-border' 
                      : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </section>

          <Card className="p-6 bg-court-orange/10 border-court-orange/20">
            <h3 className="text-2xl font-display mb-2 text-court-orange">YOUR BALANCE</h3>
            <div className="font-arcade text-3xl mb-4">RM 12,450</div>
            <p className="text-white/50 text-xs leading-relaxed">
              Earn in-game currency by winning matches and completing daily challenges.
            </p>
          </Card>
          
          <div className="space-y-4">
            <h3 className="text-xl font-display text-white/70">PARTNER BRANDS</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer">
                <span className="font-display text-lg tracking-tighter">PLATINUM</span>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer">
                <span className="font-display text-lg tracking-tighter">MY-URBAN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Shop Grid */}
        <div className="lg:w-3/4 space-y-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-4xl font-display">{activeCategory} <span className="text-court-orange">Gear</span></h2>
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input 
                type="text" 
                placeholder="Search gear..." 
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-court-orange transition-colors font-sans text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="p-0 overflow-hidden group h-full flex flex-col">
                  <div className="relative h-64 overflow-hidden bg-white/5">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-black/60 px-2 py-1 rounded text-[10px] font-arcade text-court-orange">
                      {item.category}
                    </div>
                    {item.brand && (
                      <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-2 py-1 rounded text-[10px] font-display text-white/70 uppercase">
                        {item.brand}
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-display mb-2 group-hover:text-court-orange transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-white/50 text-xs mb-4 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="font-arcade text-2xl text-court-orange neon-glow">
                        RM {item.price.toLocaleString()}
                      </div>
                      <Button size="sm" className="px-4">
                        BUY <ShoppingCart size={16} />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">LOAD MORE GEAR</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
