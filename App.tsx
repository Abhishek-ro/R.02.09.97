
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Snowfall from './components/Snowfall';
import GrainOverlay from './components/GrainOverlay';
import CursorTrail from './components/CursorTrail';
import TypewriterText from './components/TypewriterText';
import ProceduralTrees from './components/ProceduralTrees';
import { NARRATIVE } from './constants';

const App: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [showAlways, setShowAlways] = useState(false);
  const [isFormingHeart, setIsFormingHeart] = useState(false);
  const lastScrollTime = useRef(0);

  const isLastScreen = currentIdx === NARRATIVE.length - 1;

  const handleNext = useCallback(() => {
    // Prevent skipping if we are on the final payoff phase
    if (isFormingHeart) return;

    if (!isTypingComplete) return;
    
    if (currentIdx < NARRATIVE.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setIsTypingComplete(false);
      setShowAlways(false);
    }
  }, [currentIdx, isTypingComplete, isFormingHeart]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        handleNext();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      // Simple debounce for wheel events to maintain intentional pace
      if (e.deltaY > 50 && now - lastScrollTime.current > 1000) {
        handleNext();
        lastScrollTime.current = now;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [handleNext]);

  useEffect(() => {
    if (isLastScreen && isTypingComplete) {
      // Step 1: Wait for the "— always." text
      const alwaysTimer = setTimeout(() => {
        setShowAlways(true);
      }, 2500);

      // Step 2: Trigger heart formation shortly after
      const heartTimer = setTimeout(() => {
        setIsFormingHeart(true);
      }, 3500);

      // Step 3: Heart visibility duration
      const hideTimer = setTimeout(() => {
        setIsFormingHeart(false);
      }, 15000);

      return () => {
        clearTimeout(alwaysTimer);
        clearTimeout(heartTimer);
        clearTimeout(hideTimer);
      };
    }
  }, [isLastScreen, isTypingComplete]);

  const currentScreen = NARRATIVE[currentIdx];

  return (
    <div 
      className="relative w-screen h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0b10]"
      onClick={handleNext}
    >
      {/* Layer 1: Procedural Tree Background (Distant framing) */}
      <ProceduralTrees />
      
      {/* Layer 2: Falling snow */}
      <Snowfall isFormingHeart={isFormingHeart} />
      
      {/* Layer 3: Interactive and subtle texture elements */}
      <CursorTrail />
      <GrainOverlay />

      {/* Layer 4: Narrative Text - Always dominant, centered and framed by trees */}
      <div className="z-10 w-full flex flex-col items-center select-none pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 2.0, ease: "easeInOut" }}
            className="w-full flex flex-col items-center justify-center text-stone-200 drop-shadow-[0_2px_15px_rgba(0,0,0,0.9)]"
          >
            <div className="relative pointer-events-auto">
              <TypewriterText 
                lines={currentScreen.text} 
                onComplete={() => setIsTypingComplete(true)} 
              />
              
              <AnimatePresence>
                {showAlways && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 3, ease: "easeInOut" }}
                    className="mt-8 text-stone-400 font-light text-lg tracking-[0.3em] pl-6 italic"
                  >
                    — always.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isTypingComplete && !isLastScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="fixed bottom-12 text-stone-500 font-mono text-[9px] tracking-[0.5em] uppercase z-20"
          >
            [ Scroll or Click to continue ]
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isLastScreen && showAlways && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            transition={{ delay: 2, duration: 4 }}
            className="fixed bottom-12 text-stone-600 font-mono text-[10px] italic tracking-[0.2em] z-20"
          >
            Quiet strength is consistent.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Topmost vignette for depth focus */}
      <div className="fixed inset-0 pointer-events-none z-[1] shadow-[inset_0_0_350px_rgba(0,0,0,1)]" />
    </div>
  );
};

export default App;
