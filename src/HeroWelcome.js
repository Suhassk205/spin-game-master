import React, { useState } from 'react';
import './HeroWelcome.css';
import BlurText from './BlurText';

// Track animation at module scope
let hasAnimatedOnce = false;

export default function HeroWelcome({ onStart }) {
  const [visible, setVisible] = useState(true);

  const handleStart = () => {
    setVisible(false);
    setTimeout(onStart, 500); // match fade duration
  };

  const handleAnimComplete = () => {
    hasAnimatedOnce = true;
    
    // Automatically transition to next component after animation
    setTimeout(() => {
      handleStart();
    }, 1000); // Wait 1 second after animation completes
  };

  return (
    <div className={`hero-welcome-container${visible ? ' fade-in' : ' fade-out'}` }>
      {!hasAnimatedOnce ? (
        <BlurText
          text="Welcome to spin game"
          delay={150}
          animateBy="words"
          direction="top"
          onAnimationComplete={handleAnimComplete}
          className="hero-welcome-title"
        />
      ) : (
        <h1 className="hero-welcome-title">Welcome to spin game</h1>
      )}

    </div>
  );
}
