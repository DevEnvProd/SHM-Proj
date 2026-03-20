import { motion } from 'motion/react';
import { Dribbble as Basketball, Users, Trophy, MapPin, Mail, MessageSquare, Heart } from 'lucide-react';
import { Button, Card } from '../components/UI';

export default function About() {
  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-16"
      >
        <h1 className="text-6xl font-display mb-2 neon-glow">ABOUT <span className="text-court-orange">STREET HOOPZ MY</span></h1>
        <p className="text-white/50 font-display tracking-widest uppercase italic">The story behind the game</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-display mb-6">Our <span className="text-court-orange">Mission</span></h2>
          <p className="text-white/70 text-lg leading-relaxed mb-6">
            STREET HOOPZ MY was born out of a deep love for Malaysian streetball culture. 
            We wanted to create a platform that celebrates the unique energy of our local courts, 
            the grit of our players, and the vibrant communities that form around the hoop.
          </p>
          <p className="text-white/70 text-lg leading-relaxed mb-8">
            Whether you're a weekend warrior at Bukit Jalil or a long-range specialist in Penang, 
            this game is for you. We aim to bring the Malaysian streetball experience to the digital world, 
            one shot at a time.
          </p>
          <div className="flex items-center gap-4">
            <Button size="lg">JOIN THE COMMUNITY</Button>
            <Button variant="outline" size="lg">CONTACT US</Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-court-orange/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-malaysia-blue/20 rounded-full blur-3xl" />
          <Card className="p-0 overflow-hidden relative z-10">
            <img 
              src="https://picsum.photos/seed/streetballhistory/800/600" 
              alt="Streetball History" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <h3 className="text-3xl font-display">Est. 2024</h3>
              <p className="text-white/50 font-display tracking-widest uppercase italic">Kuala Lumpur, Malaysia</p>
            </div>
          </Card>
        </motion.div>
      </div>

      <section className="py-24 border-y border-white/5 mb-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-display mb-4">The <span className="text-court-orange">Team</span></h2>
          <p className="text-white/50 text-xl font-display tracking-widest uppercase italic">The legends behind the code</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Zack', role: 'Lead Developer', city: 'KL' },
            { name: 'Sarah', role: 'Art Director', city: 'Penang' },
            { name: 'Aiman', role: 'Game Designer', city: 'Johor' }
          ].map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-court-orange/20">
                  <img src={`https://picsum.photos/seed/${member.name}/200/200`} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-3xl font-display mb-1">{member.name}</h3>
                <p className="text-court-orange font-display tracking-widest uppercase mb-4">{member.role}</p>
                <p className="text-white/50 flex items-center justify-center gap-1"><MapPin size={14} /> {member.city}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="text-center max-w-2xl mx-auto">
        <h2 className="text-5xl font-display mb-6">Get In <span className="text-court-orange">Touch</span></h2>
        <p className="text-white/50 text-lg mb-12">
          Have feedback, suggestions, or want to collaborate? 
          We'd love to hear from you. Mantap!
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="flex items-center gap-4 p-6">
            <Mail className="text-court-orange" size={32} />
            <div className="text-left">
              <p className="text-[10px] text-white/40 uppercase font-display">EMAIL US</p>
              <p className="font-display text-xl">hello@streethoopz.my</p>
            </div>
          </Card>
          <Card className="flex items-center gap-4 p-6">
            <MessageSquare className="text-court-orange" size={32} />
            <div className="text-left">
              <p className="text-[10px] text-white/40 uppercase font-display">DISCORD</p>
              <p className="font-display text-xl">STREETHOOPZ_MY</p>
            </div>
          </Card>
        </div>
        <div className="mt-16 flex items-center justify-center gap-2 text-white/30 font-display text-xl">
          MADE WITH <Heart className="text-malaysia-red fill-malaysia-red" size={20} /> IN MALAYSIA
        </div>
      </section>
    </div>
  );
}
