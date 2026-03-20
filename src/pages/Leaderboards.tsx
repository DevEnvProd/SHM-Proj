import { motion } from 'motion/react';
import { Trophy, Users, MapPin, Search, ChevronRight } from 'lucide-react';
import { Button, Card } from '../components/UI';
import { leaderboards } from '../data/leaderboard';
import { useState } from 'react';

export default function Leaderboards() {
  const [activeTab, setActiveTab] = useState('National');
  const tabs = ['National', 'Kuala Lumpur', 'Penang'];

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-16"
      >
        <h1 className="text-6xl font-display mb-2 neon-glow">HALL OF <span className="text-court-orange">FAME</span></h1>
        <p className="text-white/50 font-display tracking-widest uppercase italic">The best streetballers in Malaysia</p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar / Tabs */}
        <div className="lg:w-1/4 space-y-4">
          <h2 className="text-2xl font-display mb-6 flex items-center gap-2">
            <MapPin className="text-court-orange" /> REGIONS
          </h2>
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-6 py-4 rounded-xl font-display text-xl transition-all border-2 ${
                activeTab === tab 
                  ? 'bg-court-orange border-court-orange text-white neon-border' 
                  : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10'
              }`}
            >
              {tab}
            </button>
          ))}
          
          <Card className="mt-8 p-6 bg-malaysia-blue/10 border-malaysia-blue/20">
            <h3 className="text-2xl font-display mb-2 text-malaysia-blue">WEEKLY RESET</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Leaderboards reset every Sunday at 11:59 PM MYT. Keep playing to maintain your rank!
            </p>
          </Card>
        </div>

        {/* Main Leaderboard Table */}
        <div className="lg:w-3/4 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-4xl font-display">{activeTab} <span className="text-court-orange">Rankings</span></h2>
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input 
                type="text" 
                placeholder="Search player..." 
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-court-orange transition-colors font-sans text-sm"
              />
            </div>
          </div>

          <div className="space-y-4">
            {leaderboards[activeTab]?.map((entry, index) => (
              <motion.div
                key={entry.name}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className={`flex items-center justify-between p-4 md:p-6 transition-all border-2 ${
                  index === 0 ? 'border-yellow-500/30 bg-yellow-500/5' : 'border-white/10'
                }`}>
                  <div className="flex items-center gap-4 md:gap-8">
                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-arcade text-xl md:text-2xl font-bold ${
                      index === 0 ? 'bg-yellow-500 text-black' : 
                      index === 1 ? 'bg-gray-400 text-black' : 
                      index === 2 ? 'bg-orange-700 text-white' : 'bg-white/10 text-white/50'
                    }`}>
                      {entry.rank}
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-white/20 hidden sm:block">
                        <img 
                          src={`https://picsum.photos/seed/${entry.name}/100/100`} 
                          alt={entry.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-display">{entry.name}</h3>
                        <p className="text-[10px] md:text-xs text-white/40 uppercase tracking-widest font-display">
                          {entry.character} • {entry.city}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] text-white/40 uppercase font-display mb-1">SCORE</p>
                    <p className="font-arcade text-2xl md:text-3xl text-court-orange neon-glow">
                      {entry.score.toLocaleString()}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">LOAD MORE RANKINGS</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
