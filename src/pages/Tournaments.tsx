import { motion } from 'motion/react';
import { Trophy, MapPin, Calendar, DollarSign, ChevronRight, Users } from 'lucide-react';
import { Button, Card } from '../components/UI';
import { tournaments } from '../data/tournaments';

export default function Tournaments() {
  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-16"
      >
        <h1 className="text-6xl font-display mb-2 neon-glow">STREET <span className="text-court-orange">TOURNAMENTS</span></h1>
        <p className="text-white/50 font-display tracking-widest uppercase italic">The road to the Malaysia Streetball Championship</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-8">
        {tournaments.map((tournament, index) => (
          <motion.div
            key={tournament.id}
            initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <Card className="p-0 overflow-hidden group">
              <div className="flex flex-col md:flex-row h-full">
                <div className="md:w-1/3 relative h-64 md:h-auto overflow-hidden">
                  <img 
                    src={tournament.image} 
                    alt={tournament.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-court-orange text-white px-3 py-1 rounded font-display text-lg">
                    {tournament.month}
                  </div>
                </div>
                
                <div className="md:w-2/3 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-4xl font-display text-white group-hover:text-court-orange transition-colors">
                        {tournament.name}
                      </h2>
                      <span className={`px-3 py-1 rounded-full text-xs font-arcade border ${
                        tournament.status === 'Live' ? 'border-malaysia-red text-malaysia-red animate-pulse' : 'border-white/20 text-white/50'
                      }`}>
                        {tournament.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-court-orange">
                          <MapPin size={20} />
                        </div>
                        <div>
                          <p className="text-[10px] text-white/40 uppercase font-display">LOCATION</p>
                          <p className="font-display text-xl">{tournament.city}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-court-orange">
                          <DollarSign size={20} />
                        </div>
                        <div>
                          <p className="text-[10px] text-white/40 uppercase font-display">PRIZE POOL</p>
                          <p className="font-display text-xl text-court-orange">{tournament.prizePool}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <Button className="w-full sm:w-auto">REGISTER NOW <ChevronRight size={20} /></Button>
                    <Button variant="outline" className="w-full sm:w-auto">VIEW BRACKETS</Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Tournament Stats */}
      <section className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="text-center p-8">
          <Trophy className="mx-auto mb-4 text-court-orange" size={48} />
          <h3 className="text-4xl font-display mb-2">RM 100,000+</h3>
          <p className="text-white/50 font-display tracking-widest uppercase italic">Total Prizes Distributed</p>
        </Card>
        <Card className="text-center p-8">
          <Users className="mx-auto mb-4 text-malaysia-blue" size={48} />
          <h3 className="text-4xl font-display mb-2">5,000+</h3>
          <p className="text-white/50 font-display tracking-widest uppercase italic">Active Tournament Players</p>
        </Card>
        <Card className="text-center p-8">
          <Calendar className="mx-auto mb-4 text-malaysia-red" size={48} />
          <h3 className="text-4xl font-display mb-2">12 MONTHS</h3>
          <p className="text-white/50 font-display tracking-widest uppercase italic">Year-Round Streetball Action</p>
        </Card>
      </section>
    </div>
  );
}
