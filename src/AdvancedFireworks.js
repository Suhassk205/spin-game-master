import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

// Plays applause.mp3 from public folder when triggered
function useCelebrationSound(shouldCelebrate) {
  useEffect(() => {
    if (shouldCelebrate) {
      const audio = new window.Audio('/applause.mp3');
      audio.volume = 0.85;
      audio.play().catch(() => {});
    }
  }, [shouldCelebrate]);
}

export default function AdvancedFireworks({ shouldCelebrate }) {
  const canvasRef = useRef();
  useCelebrationSound(shouldCelebrate);

  useEffect(() => {
    if (shouldCelebrate && canvasRef.current) {
      const myCanvas = canvasRef.current;
      const myConfetti = confetti.create(myCanvas, {
        resize: true
      });

      // Enhanced celebration sequence
      const duration = 5 * 1000; // Extended to 5 seconds
      const animationEnd = Date.now() + duration;
      
      // Multiple confetti bursts with different effects
      const burstTypes = [
        // Initial burst - gold celebration
        {
          colors: ['#FFD700', '#FFA500', '#FF8C00', '#FF6347'],
          startVelocity: 45,
          spread: 360,
          ticks: 80,
          origin: { x: 0.5, y: 0.6 },
          delay: 0
        },
        // Left side burst
        {
          colors: ['#FF6B6B', '#FF8E8E', '#FFB3B3', '#FFD9D9'],
          startVelocity: 40,
          spread: 180,
          ticks: 70,
          origin: { x: 0.2, y: 0.7 },
          delay: 300
        },
        // Right side burst
        {
          colors: ['#4ECDC4', '#7FDBDA', '#B2E8E7', '#E0F4F3'],
          startVelocity: 40,
          spread: 180,
          ticks: 70,
          origin: { x: 0.8, y: 0.7 },
          delay: 600
        },
        // Center burst - rainbow
        {
          colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57', '#FF9FF3', '#54A0FF'],
          startVelocity: 50,
          spread: 360,
          ticks: 100,
          origin: { x: 0.5, y: 0.5 },
          delay: 900
        },
        // Final burst - stars
        {
          colors: ['#FFD700', '#FFFFFF', '#FFA500', '#FFD700'],
          startVelocity: 35,
          spread: 360,
          ticks: 60,
          origin: { x: 0.5, y: 0.4 },
          delay: 1500
        }
      ];

      // Execute each burst at their specified delays
      burstTypes.forEach((burst, index) => {
        setTimeout(() => {
          myConfetti({
            particleCount: 100,
            angle: 90,
            spread: burst.spread,
            startVelocity: burst.startVelocity,
            ticks: burst.ticks,
            origin: burst.origin,
            colors: burst.colors,
            shapes: index === 4 ? ['star'] : ['circle'], // Last burst uses stars
            gravity: 0.8,
            scalar: 1.2,
            drift: 0.5
          });
        }, burst.delay);
      });

      // Continuous smaller bursts for ongoing celebration
      const continuousInterval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          clearInterval(continuousInterval);
          return;
        }
        
        // Random small bursts
        if (Math.random() > 0.7) {
          myConfetti({
            particleCount: 20 + Math.random() * 30,
            angle: 60 + Math.random() * 60,
            spread: 45 + Math.random() * 90,
            startVelocity: 25 + Math.random() * 20,
            ticks: 40 + Math.random() * 30,
            origin: { x: Math.random(), y: 0.6 + Math.random() * 0.3 },
            colors: ['#FFD700', '#FF6B6B', '#4ECDC4', '#54A0FF', '#FF9FF3'],
            gravity: 0.6,
            scalar: 0.8
          });
        }
      }, 400);

      // Cleanup
      return () => {
        clearInterval(continuousInterval);
      };
    }
  }, [shouldCelebrate]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        pointerEvents: 'none',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        zIndex: 1000
      }}
    />
  );
}
