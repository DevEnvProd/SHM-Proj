import { motion } from 'motion/react';
import { Dribbble as Basketball, MapPin, Zap, Users, ShieldCheck, ShoppingBag } from 'lucide-react';
import { Button, Card } from '../components/UI';
import { courts } from '../data/courts';
import { characters } from '../data/characters';
import { useState } from 'react';

interface LobbyProps {
  onStartGame: (courtId: string, charId: string) => void;
}

export default function Lobby({ onStartGame }: LobbyProps) {
  const [selectedCourt, setSelectedCourt] = useState(courts[0].id);
  const [selectedChar, setSelectedChar] = useState(characters[0].id);

  const currentCourt = courts.find(c => c.id === selectedCourt)!;
  const currentChar = characters.find(c => c.id === selectedChar)!;

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <h1 className="text-6xl font-display mb-2 neon-glow">GAME <span className="text-court-orange">LOBBY</span></h1>
        <p className="text-white/50 font-display tracking-widest uppercase italic">Select your court and character</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Court Selection */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-3xl font-display mb-6 flex items-center gap-2">
              <MapPin className="text-court-orange" /> SELECT COURT
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courts.map((court) => (
                <Card 
                  key={court.id}
                  className={`p-0 overflow-hidden cursor-pointer transition-all border-2 ${
                    selectedCourt === court.id ? 'border-court-orange ring-2 ring-court-orange/50' : 'border-white/10'
                  }`}
                  onClick={() => setSelectedCourt(court.id)}
                >
                  <div className="relative h-40">
                    <img 
                      src={court.image} 
                      alt={court.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-xl font-display">{court.name}</h3>
                      <p className="text-xs text-white/70">{court.city}</p>
                    </div>
                    <div className="absolute top-4 right-4 bg-black/60 px-2 py-1 rounded text-xs font-arcade">
                      {court.difficulty}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-display mb-6 flex items-center gap-2">
              <Users className="text-court-orange" /> SELECT CHARACTER
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {characters.map((char) => (
                <Card 
                  key={char.id}
                  className={`p-4 cursor-pointer transition-all border-2 text-center ${
                    selectedChar === char.id ? 'border-court-orange ring-2 ring-court-orange/50' : 'border-white/10'
                  }`}
                  onClick={() => setSelectedChar(char.id)}
                >
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden border-2 border-white/20">
                    <img 
                      src={char.image} 
                      alt={char.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-lg font-display">{char.name}</h3>
                  <p className="text-[10px] text-white/50 uppercase tracking-tighter">{char.title}</p>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* Summary & Start */}
        <div className="space-y-6">
          <Card className="sticky top-24 bg-court-orange/5 border-court-orange/20">
            <h2 className="text-3xl font-display mb-6 text-center border-b border-white/10 pb-4">MATCH PREVIEW</h2>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg overflow-hidden border border-white/10">
                  <img src={currentChar.image} alt={currentChar.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-display text-xl text-court-orange">{currentChar.name}</h4>
                  <p className="text-xs text-white/50 uppercase">{currentChar.specialMove}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-display tracking-widest text-white/50">
                  <span>SHOOTING</span>
                  <span>{currentChar.stats.shooting}%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${currentChar.stats.shooting}%` }} className="h-full bg-court-orange" />
                </div>
                
                <div className="flex justify-between text-xs font-display tracking-widest text-white/50">
                  <span>SPEED</span>
                  <span>{currentChar.stats.speed}%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${currentChar.stats.speed}%` }} className="h-full bg-malaysia-blue" />
                </div>

                <div className="flex justify-between text-xs font-display tracking-widest text-white/50">
                  <span>DRIBBLING</span>
                  <span>{currentChar.stats.dribbling}%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${currentChar.stats.dribbling}%` }} className="h-full bg-malaysia-red" />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={16} className="text-court-orange" />
                  <span className="font-display text-lg">{currentCourt.name}</span>
                </div>
                <p className="text-xs text-white/50 leading-relaxed italic">"{currentCourt.description}"</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/5 p-3 rounded-lg text-center">
                  <p className="text-[10px] text-white/40 uppercase font-display">Difficulty</p>
                  <p className="font-display text-lg text-white/90">{currentCourt.difficulty}</p>
                </div>
                <div className="bg-white/5 p-3 rounded-lg text-center">
                  <p className="text-[10px] text-white/40 uppercase font-display">High Score</p>
                  <p className="font-display text-lg text-court-orange">{currentCourt.highScore.toLocaleString()}</p>
                </div>
              </div>

              <Button 
                size="lg" 
                className="w-full py-6 text-3xl"
                onClick={() => onStartGame(selectedCourt, selectedChar)}
              >
                START GAME <Basketball className="ml-2" />
              </Button>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card className="text-center p-4">
              <ShoppingBag className="mx-auto mb-2 text-court-orange" size={24} />
              <p className="text-[10px] text-white/50 uppercase font-display">Power-ups</p>
              <p className="font-display text-lg">3 ACTIVE</p>
            </Card>
            <Card className="text-center p-4">
              <ShieldCheck className="mx-auto mb-2 text-malaysia-blue" size={24} />
              <p className="text-[10px] text-white/50 uppercase font-display">Daily Bonus</p>
              <p className="font-display text-lg">READY</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
