import { motion, AnimatePresence } from 'motion/react';
import { Dribbble as Basketball, Timer, Zap, Flame, Trophy, RefreshCw, Home } from 'lucide-react';
import { Button, Card } from '../components/UI';
import { courts } from '../data/courts';
import { characters } from '../data/characters';
import { useState, useEffect, useRef } from 'react';

interface GameProps {
  courtId: string;
  charId: string;
  onGameOver: (score: number) => void;
  onExit: () => void;
}

export default function Game({ courtId, charId, onGameOver, onExit }: GameProps) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [combo, setCombo] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [meterValue, setMeterValue] = useState(0);
  const [meterDirection, setMeterDirection] = useState(1);
  const [shooting, setShooting] = useState(false);
  const [lastShotResult, setLastShotResult] = useState<'perfect' | 'good' | 'miss' | null>(null);
  const [showSlang, setShowSlang] = useState<string | null>(null);

  const currentCourt = courts.find(c => c.id === courtId)!;
  const currentChar = characters.find(c => c.id === charId)!;

  const slangOptions = ["MANTAP!", "GEMPAK!", "POWER LA!", "SYOKNYA!", "BOLA JALANAN!"];

  // Game Loop for Meter
  useEffect(() => {
    if (isGameOver || shooting) return;

    const interval = setInterval(() => {
      setMeterValue(prev => {
        let next = prev + (5 * meterDirection);
        if (next >= 100) {
          setMeterDirection(-1);
          return 100;
        }
        if (next <= 0) {
          setMeterDirection(1);
          return 0;
        }
        return next;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [meterDirection, isGameOver, shooting]);

  // Timer
  useEffect(() => {
    if (isGameOver || timeLeft <= 0) {
      if (timeLeft <= 0 && !isGameOver) {
        setIsGameOver(true);
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isGameOver]);

  const handleShoot = () => {
    if (shooting || isGameOver) return;

    setShooting(true);
    
    // Determine result based on meter value
    // Perfect: 45-55
    // Good: 35-45, 55-65
    // Miss: everything else
    
    let result: 'perfect' | 'good' | 'miss' = 'miss';
    let points = 0;

    if (meterValue >= 45 && meterValue <= 55) {
      result = 'perfect';
      points = 500 * (combo + 1);
      setCombo(prev => prev + 1);
      setShowSlang(slangOptions[Math.floor(Math.random() * slangOptions.length)]);
    } else if (meterValue >= 35 && meterValue <= 65) {
      result = 'good';
      points = 200 * (combo + 1);
      setCombo(prev => prev + 1);
    } else {
      result = 'miss';
      setCombo(0);
    }

    setLastShotResult(result);
    setScore(prev => prev + points);

    // Reset after animation
    setTimeout(() => {
      setShooting(false);
      setLastShotResult(null);
      setShowSlang(null);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-asphalt flex flex-col overflow-hidden">
      {/* HUD Top */}
      <div className="bg-black/40 border-b border-white/10 p-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="text-[10px] text-white/40 uppercase font-display">SCORE</p>
            <p className="font-arcade text-3xl text-court-orange neon-glow">{score.toLocaleString()}</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] text-white/40 uppercase font-display">TIME</p>
            <p className={`font-arcade text-3xl ${timeLeft < 10 ? 'text-malaysia-red animate-pulse' : 'text-white'}`}>
              00:{timeLeft.toString().padStart(2, '0')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] text-white/40 uppercase font-display">COMBO</p>
            <p className="font-arcade text-2xl text-malaysia-blue">x{combo}</p>
          </div>
          <div className="h-12 w-12 rounded-full border-2 border-court-orange overflow-hidden">
            <img src={currentChar.image} alt={currentChar.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>

      {/* Game Field */}
      <div className="flex-1 relative flex flex-col items-center justify-center p-4">
        {/* Background Court */}
        <div className="absolute inset-0 z-0">
          <img 
            src={currentCourt.image} 
            alt={currentCourt.name} 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-transparent to-black/40" />
        </div>

        {/* Hoop */}
        <div className="relative z-10 mb-20">
          <motion.div 
            animate={lastShotResult === 'perfect' ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] } : {}}
            className="relative"
          >
            {/* Backboard */}
            <div className="w-64 h-48 border-4 border-white/30 bg-white/5 backdrop-blur-sm rounded-lg flex items-center justify-center">
              <div className="w-24 h-20 border-2 border-white/20 rounded-sm mt-8" />
            </div>
            {/* Rim */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-32 h-4 bg-orange-600 rounded-full border-2 border-orange-400 shadow-[0_10px_20px_rgba(249,115,22,0.5)]" />
            {/* Net */}
            <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 w-28 h-20 border-x-2 border-b-2 border-white/20 rounded-b-3xl bg-gradient-to-b from-white/10 to-transparent" />
          </motion.div>

          {/* Slang Popups */}
          <AnimatePresence>
            {showSlang && (
              <motion.div
                initial={{ scale: 0, opacity: 0, y: 0 }}
                animate={{ scale: 1.5, opacity: 1, y: -100 }}
                exit={{ scale: 2, opacity: 0, y: -200 }}
                className="absolute top-0 left-1/2 -translate-x-1/2 font-playful text-4xl font-black italic text-court-orange neon-glow whitespace-nowrap pointer-events-none"
              >
                {showSlang}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Meter */}
        <div className="relative z-10 w-full max-w-md space-y-4">
          <div className="relative h-8 bg-white/10 rounded-full overflow-hidden border border-white/20 backdrop-blur-md">
            {/* Perfect Zone */}
            <div className="absolute inset-y-0 left-[45%] right-[45%] bg-court-orange/40 border-x border-court-orange" />
            {/* Good Zone */}
            <div className="absolute inset-y-0 left-[35%] right-[35%] bg-white/5 border-x border-white/10" />
            
            {/* Indicator */}
            <motion.div 
              className="absolute inset-y-0 w-1 bg-white shadow-[0_0_10px_#fff]"
              style={{ left: `${meterValue}%` }}
            />
          </div>
          
          <Button 
            size="lg" 
            className="w-full py-8 text-4xl shadow-2xl"
            onClick={handleShoot}
            disabled={shooting || isGameOver}
          >
            {shooting ? 'SHOOTING...' : 'SHOOT!'}
          </Button>
          <p className="text-center text-white/40 font-display tracking-widest text-sm">TAP WHEN IN THE ORANGE ZONE</p>
        </div>

        {/* Character Animation Mock */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10">
          <motion.div
            animate={shooting ? { y: [0, -50, 0], scale: [1, 1.05, 1] } : { y: [0, 5, 0] }}
            transition={shooting ? { duration: 0.5 } : { duration: 2, repeat: Infinity }}
            className="w-48 h-64 relative"
          >
            <img 
              src={currentChar.image} 
              alt={currentChar.name} 
              className="w-full h-full object-cover rounded-t-3xl border-x-4 border-t-4 border-court-orange/30"
              referrerPolicy="no-referrer"
            />
            {shooting && (
              <motion.div
                initial={{ y: 0, x: 0 }}
                animate={{ y: -400, x: [0, 20, -20, 0] }}
                className="absolute top-0 left-1/2 -translate-x-1/2"
              >
                <Basketball className="text-court-orange fill-court-orange" size={40} />
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Game Over Modal */}
      <AnimatePresence>
        {isGameOver && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="max-w-md w-full text-center space-y-8"
            >
              <h2 className="text-7xl font-display text-court-orange neon-glow italic">GAME OVER</h2>
              
              <div className="space-y-2">
                <p className="text-white/50 font-display tracking-widest text-xl">FINAL SCORE</p>
                <p className="text-8xl font-arcade neon-glow">{score.toLocaleString()}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4">
                  <p className="text-[10px] text-white/40 uppercase font-display">Best Combo</p>
                  <p className="font-arcade text-2xl text-malaysia-blue">x{combo}</p>
                </Card>
                <Card className="p-4">
                  <p className="text-[10px] text-white/40 uppercase font-display">Court Bonus</p>
                  <p className="font-arcade text-2xl text-malaysia-red">+10%</p>
                </Card>
              </div>

              <div className="space-y-4 pt-8">
                <Button size="lg" className="w-full" onClick={() => window.location.reload()}>
                  PLAY AGAIN <RefreshCw className="ml-2" />
                </Button>
                <Button variant="ghost" className="w-full" onClick={onExit}>
                  EXIT TO LOBBY <Home className="ml-2" />
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
