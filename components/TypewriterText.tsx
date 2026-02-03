
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TypewriterTextProps {
  lines: string[];
  onComplete?: () => void;
}

const TypewriterText: React.FC<TypewriterTextProps> = ({ lines, onComplete }) => {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [visibleChars, setVisibleChars] = useState<number>(0);

  useEffect(() => {
    // Reset when lines change
    setVisibleLines(0);
    setVisibleChars(0);
  }, [lines]);

  useEffect(() => {
    if (visibleLines >= lines.length) {
      onComplete?.();
      return;
    }

    const currentLine = lines[visibleLines];
    
    if (visibleChars < currentLine.length) {
      const timeout = setTimeout(() => {
        setVisibleChars(prev => prev + 1);
      }, 50); // Typing speed
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setVisibleLines(prev => prev + 1);
        setVisibleChars(0);
      }, 600); // Pause between lines
      return () => clearTimeout(timeout);
    }
  }, [visibleLines, visibleChars, lines, onComplete]);

  return (
    <div className="space-y-4 max-w-2xl px-6">
      {lines.map((line, lIdx) => {
        if (lIdx > visibleLines) return null;
        
        const isCurrentLine = lIdx === visibleLines;
        const textToShow = isCurrentLine ? line.slice(0, visibleChars) : line;

        return (
          <motion.p
            key={lIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`min-h-[1.5em] tracking-wide text-lg md:text-xl font-light ${line === "" ? "h-4" : ""}`}
          >
            {textToShow}
            {isCurrentLine && visibleChars < line.length && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="inline-block w-2 h-5 ml-1 bg-stone-400 align-middle"
              />
            )}
          </motion.p>
        );
      })}
    </div>
  );
};

export default TypewriterText;
