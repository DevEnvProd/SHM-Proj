import { motion } from 'motion/react';
import { Dribbble as Basketball, Trophy, Users, MapPin, Zap, Flame } from 'lucide-react';
import { Button, Card } from '../components/UI';
import { courts } from '../data/courts';
import { leaderboards } from '../data/leaderboard';

interface HomeProps {
  onPlayNow: () => void;
}

export default function Home({ onPlayNow }: HomeProps) {
  const featuredCourt = courts[0];
  const topPlayers = leaderboards['National'].slice(0, 3);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/klskyline/1920/1080?blur=4" 
            alt="KL Skyline" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-7xl md:text-9xl font-display leading-none mb-4 neon-glow">
              STREET <span className="text-court-orange">HOOPZ</span> MY
            </h1>
            <p className="text-xl md:text-3xl font-display text-white/80 mb-8 tracking-widest italic">
              "Bola. Litar. Malaysia."
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Button size="lg" onClick={onPlayNow} className="w-full md:w-auto">
                PLAY NOW <Basketball className="ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="w-full md:w-auto">
                TOURNAMENTS <Trophy className="ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-1/4 left-10 hidden lg:block opacity-50"
        >
          <Basketball size={120} className="text-court-orange/20" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute bottom-1/4 right-10 hidden lg:block opacity-50"
        >
          <Flame size={100} className="text-malaysia-red/20" />
        </motion.div>
      </section>

      {/* Featured Court Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-display mb-6">Featured Court: <span className="text-court-orange">{featuredCourt.city}</span></h2>
            <Card className="p-0 overflow-hidden group">
              <div className="relative h-80">
                <img 
                  src={featuredCourt.image} 
                  alt={featuredCourt.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-3xl font-display">{featuredCourt.name}</h3>
                  <p className="flex items-center gap-1 text-white/70"><MapPin size={16} /> {featuredCourt.city}</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-3xl font-display text-court-orange">KL Street Challenge</h3>
              <p className="text-white/70 text-lg leading-relaxed">
                Experience the heart of Malaysian streetball in the bustling streets of Kuala Lumpur. 
                From the neon-lit alleys of Jalan Alor to the legendary courts of Bukit Jalil, 
                this is where the best players come to prove their worth.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <Zap className="text-court-orange mb-2" />
                <h4 className="font-display text-xl">Difficulty</h4>
                <p className="text-white/50">{featuredCourt.difficulty}</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <Trophy className="text-court-orange mb-2" />
                <h4 className="font-display text-xl">High Score</h4>
                <p className="text-white/50">{featuredCourt.highScore.toLocaleString()}</p>
              </div>
            </div>

            <Button onClick={onPlayNow} className="w-full">CHALLENGE THIS COURT</Button>
          </motion.div>
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display mb-4">National <span className="text-court-orange">Leaderboard</span></h2>
            <p className="text-white/50 text-xl font-display tracking-widest uppercase italic">Who's the king of the court?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topPlayers.map((player, index) => (
              <motion.div
                key={player.name}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center relative">
                  <div className={`absolute -top-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center font-arcade text-2xl font-bold ${
                    index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-700'
                  }`}>
                    {player.rank}
                  </div>
                  <Users className="mx-auto mb-4 text-court-orange" size={48} />
                  <h3 className="text-2xl font-display mb-1">{player.name}</h3>
                  <p className="text-white/50 mb-4 font-display tracking-wider uppercase">{player.city}</p>
                  <div className="font-arcade text-3xl text-court-orange neon-glow">
                    {player.score.toLocaleString()}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline">VIEW ALL RANKINGS</Button>
          </div>
        </div>
      </section>

      {/* Slang Accents */}
      <section className="py-12 overflow-hidden bg-court-orange/10 border-y border-court-orange/20">
        <div className="flex whitespace-nowrap animate-marquee">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-12 mx-6">
              <span className="font-playful text-4xl font-bold italic text-white/20">MANTAP!</span>
              <span className="font-playful text-4xl font-bold italic text-white/20">GEMPAK!</span>
              <span className="font-playful text-4xl font-bold italic text-white/20">BOLA JALANAN!</span>
              <span className="font-playful text-4xl font-bold italic text-white/20">SYOKNYA!</span>
              <span className="font-playful text-4xl font-bold italic text-white/20">POWER LA!</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
