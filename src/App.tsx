import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Lobby from './pages/Lobby';
import Game from './pages/Game';
import Tournaments from './pages/Tournaments';
import Leaderboards from './pages/Leaderboards';
import Shop from './pages/Shop';
import About from './pages/About';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [gameConfig, setGameConfig] = useState<{ courtId: string; charId: string } | null>(null);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleStartGame = (courtId: string, charId: string) => {
    setGameConfig({ courtId, charId });
    setCurrentPage('game');
  };

  const handleGameOver = (score: number) => {
    console.log('Game Over! Score:', score);
    // In a real app, we'd save the score here
  };

  const handleExitGame = () => {
    setGameConfig(null);
    setCurrentPage('lobby');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onPlayNow={() => setCurrentPage('lobby')} />;
      case 'lobby':
        return <Lobby onStartGame={handleStartGame} />;
      case 'game':
        if (!gameConfig) return <Lobby onStartGame={handleStartGame} />;
        return (
          <Game 
            courtId={gameConfig.courtId} 
            charId={gameConfig.charId} 
            onGameOver={handleGameOver}
            onExit={handleExitGame}
          />
        );
      case 'tournaments':
        return <Tournaments />;
      case 'leaderboards':
        return <Leaderboards />;
      case 'shop':
        return <Shop />;
      case 'about':
        return <About />;
      default:
        return <Home onPlayNow={() => setCurrentPage('lobby')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-asphalt text-white selection:bg-court-orange selection:text-white overflow-x-hidden">
      {currentPage !== 'game' && (
        <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      )}
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {currentPage !== 'game' && <Footer />}
    </div>
  );
}
