import React, { useState, useEffect } from "react";
import AdvancedFireworks from "./AdvancedFireworks";
import LightRays from "./LightRays";

export default function Result({ finalNumber, finalSum, selectedRange, onReset, playCount, maxPlays }) {
  const [showCelebration, setShowCelebration] = useState(false);
  const [showFloatingElements, setShowFloatingElements] = useState(false);
  


  useEffect(() => {
    setShowCelebration(true);
    // Show floating elements after a short delay
    setTimeout(() => setShowFloatingElements(true), 500);
  }, []);



  return (
    <>
      {/* Simple CSS Background for Result Page - No WebGL crashes */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 1,
        pointerEvents: 'none',
        background: 'linear-gradient(135deg, #1a0f3a 0%, #2D1B69 50%, #1a0f3a 100%)',
        opacity: 0.3
      }} />
      
      <AdvancedFireworks shouldCelebrate={showCelebration} />
      
      {/* LightRays Component - Appears from top */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 2,
        pointerEvents: 'none'
      }}>
        <LightRays />
      </div>
      


      {/* Enhanced floating particles background */}
      {showFloatingElements && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 500
        }}>
          {[...Array(30)].map((_, i) => {
            const size = 3 + Math.random() * 4;
            const color = ['#8B5CF6', '#EC4899', '#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'][i % 7];
            const delay = Math.random() * 3;
            const duration = 5 + Math.random() * 4;
            
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: color,
                  borderRadius: '50%',
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animation: `floatParticle ${duration}s ease-in-out infinite`,
                  animationDelay: `${delay}s`,
                  opacity: 0.6 + Math.random() * 0.4,
                  boxShadow: `0 0 ${size * 2}px ${color}`,
                  filter: `blur(${Math.random() * 1}px)`
                }}
              />
            );
          })}
        </div>
      )}



      {/* Confetti celebration effect */}
      {showFloatingElements && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 700
        }}>
          {[...Array(25)].map((_, i) => {
            const size = 8 + Math.random() * 12;
            const color = ['#8B5CF6', '#EC4899', '#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#A855F7', '#06B6D4'][i % 8];
            const delay = Math.random() * 2;
            const duration = 3 + Math.random() * 2;
            const left = Math.random() * 100;
            const top = -20 + Math.random() * 20;
            
            return (
              <div
                key={`confetti-${i}`}
                style={{
                  position: 'absolute',
                  width: `${size}px`,
                  height: `${size * 0.3}px`,
                  backgroundColor: color,
                  left: `${left}%`,
                  top: `${top}%`,
                  animation: `confettiFall ${duration}s linear infinite`,
                  animationDelay: `${delay}s`,
                  opacity: 0.8,
                  borderRadius: '2px',
                  transform: `rotate(${Math.random() * 360}deg)`,
                  boxShadow: `0 0 ${size}px ${color}`
                }}
              />
            );
          })}
        </div>
      )}

      {/* Light rays effect */}
      {showFloatingElements && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 800
        }}>
          {[...Array(8)].map((_, i) => {
            const angle = (i * 45) + Math.random() * 20;
            const delay = i * 0.2;
            
            return (
              <div
                key={`ray-${i}`}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: '2px',
                  height: '100vh',
                  background: `linear-gradient(to bottom, transparent, rgba(139, 92, 246, 0.3), transparent)`,
                  transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                  animation: `lightRay ${4}s ease-in-out infinite`,
                  animationDelay: `${delay}s`,
                  opacity: 0.6
                }}
              />
            );
          })}
        </div>
      )}

      {/* Play Count Display */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        zIndex: 1000,
        background: 'rgba(0, 0, 0, 0.95)',
        padding: '20px 25px',
        borderRadius: '20px',
        border: '3px solid #FFD700',
        color: '#FFD700',
        textAlign: 'center',
        boxShadow: '0 8px 32px rgba(255, 215, 0, 0.5)',
        backdropFilter: 'blur(15px)'
      }}>
        <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '5px' }}>
          Plays: {playCount}/{maxPlays}
        </div>
        <div style={{ fontSize: '14px', color: '#fff' }}>
          {playCount >= maxPlays ? 'Game Complete!' : `${maxPlays - playCount} plays remaining`}
        </div>
      </div>

      {/* Bright Result Display */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '80vh', 
        width: '100%',
        position: 'relative',
        zIndex: 10
      }}>
        {/* Professional Result Display */}
        <div style={{
          textAlign: 'center',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          {/* Final Sum Display */}
          <div style={{
            fontSize: 'clamp(4rem, 8vw, 7rem)',
            fontWeight: '300',
            color: '#FFD700',
            marginBottom: '20px',
            letterSpacing: '8px',
            fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
            textShadow: '0 4px 8px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 215, 0, 0.5)',
            animation: 'numberFadeIn 1.5s ease-out',
            position: 'relative'
          }}>
            {finalSum || "🎉"}
            {/* Glowing effect around the number */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '120%',
              height: '120%',
              background: 'radial-gradient(circle, rgba(255, 215, 0, 0.1) 0%, transparent 70%)',
              borderRadius: '50%',
              animation: 'pulse 2s ease-in-out infinite',
              zIndex: -1
            }} />
          </div>
          
          {/* Selected Range Display */}
          {selectedRange && (
            <div style={{
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              fontWeight: '400',
              color: '#10B981',
              marginBottom: '15px',
              letterSpacing: '2px',
              fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
              animation: 'textSlideUp 1.6s ease-out'
            }}>
              Range: {selectedRange}
            </div>
          )}
          
          {/* Final Number Display */}
          {finalNumber && (
            <div style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
              fontWeight: '400',
              color: '#3B82F6',
              marginBottom: '20px',
              letterSpacing: '2px',
              fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
              animation: 'textSlideUp 1.7s ease-out'
            }}>
              Number: {finalNumber}
            </div>
          )}
          
          {/* Enhanced Play Again Button */}
          {playCount < maxPlays && (
            <button
              onClick={onReset}
              style={{
                padding: '18px 36px',
                fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                fontWeight: '500',
                background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
                border: 'none',
                borderRadius: '25px',
                color: '#FFFFFF',
                cursor: 'pointer',
                boxShadow: '0 8px 25px rgba(59, 130, 246, 0.4), 0 0 20px rgba(59, 130, 246, 0.2)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
                letterSpacing: '0.5px',
                position: 'relative',
                overflow: 'hidden',
                animation: 'buttonSlideUp 2.1s ease-out'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-3px) scale(1.02)';
                e.target.style.boxShadow = '0 12px 35px rgba(59, 130, 246, 0.5), 0 0 30px rgba(59, 130, 246, 0.3)';
                // Trigger shine effect
                const shineElement = e.target.querySelector('div');
                if (shineElement) {
                  shineElement.style.animation = 'buttonShine 0.6s ease-out';
                  setTimeout(() => {
                    shineElement.style.animation = '';
                  }, 600);
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.4), 0 0 20px rgba(59, 130, 246, 0.2)';
              }}
            >
              <span style={{ position: 'relative', zIndex: 2 }}>
                Continue Playing ({maxPlays - playCount} attempts remaining)
              </span>
              {/* Button shine effect */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
                transition: 'left 0.5s ease',
                zIndex: 1
              }} />
            </button>
          )}
          
          {/* Game Complete Message */}
          {playCount >= maxPlays && (
            <div style={{
              fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
              fontWeight: '500',
              color: '#10B981',
              textAlign: 'center',
              padding: '24px 32px',
              background: 'rgba(16, 185, 129, 0.1)',
              borderRadius: '12px',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              boxShadow: '0 4px 12px rgba(16, 185, 129, 0.1)',
              fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
              animation: 'gameCompleteFade 2.4s ease-out'
            }}>
              🏆 Game Session Complete 🏆
            </div>
          )}
        </div>
      </div>



      {/* Add CSS animations */}
      <style>{`


        @keyframes confettiFall {
          0% {
            transform: translateY(-20px) rotate(0deg);
            opacity: 0.8;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        @keyframes lightRay {
          0%, 100% {
            opacity: 0.3;
            transform: translate(-50%, -50%) rotate(var(--angle)) scaleY(0.8);
          }
          50% {
            opacity: 0.8;
            transform: translate(-50%, -50%) rotate(var(--angle)) scaleY(1.2);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.1;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.1);
            opacity: 0.2;
          }
        }

        @keyframes buttonShine {
          0% {
            left: -100%;
          }
          100% {
            left: 100%;
          }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.2); }
          100% { transform: rotate(360deg) scale(1); }
        }
        
        @keyframes wave {
          0%, 100% { transform: translateY(0) rotate(-5deg); }
          25% { transform: translateY(-20px) rotate(5deg); }
          50% { transform: translateY(-10px) rotate(0deg); }
          75% { transform: translateY(-25px) rotate(-3deg); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 1; }
          50% { transform: scale(1.3) rotate(10deg); opacity: 0.8; }
        }
        
        @keyframes floatParticle {
          0% { transform: translateY(0px) scale(1); opacity: 0.7; }
          50% { transform: translateY(-100px) scale(1.5); opacity: 1; }
          100% { transform: translateY(-200px) scale(0.5); opacity: 0; }
        }
        
        @keyframes numberFadeIn {
          0% { 
            opacity: 0;
            transform: translateY(20px) scale(0.9);
          }
          100% { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes textSlideUp {
          0% { 
            opacity: 0;
            transform: translateY(30px);
          }
          100% { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes buttonSlideUp {
          0% { 
            opacity: 0;
            transform: translateY(40px);
          }
          100% { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes gameCompleteFade {
          0% { 
            opacity: 0;
            transform: translateY(20px);
          }
          100% { 
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}

