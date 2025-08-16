import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import LightRays from './LightRays';
import './SpinNowGlareButton.css';
import Counter from './Counter';
import Orb from './Orb';
import SpinningWheel from './SpinningWheel';
import Result from './Result';
import HeroWelcome from './HeroWelcome';
import './HeroWelcome.css';
import Silk from './Silk';



// Add keyframes for luck text animation
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes luckGlow {
    0%, 100% {
      filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
    }
    50% {
      filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 30px rgba(255, 215, 0, 0.3));
    }
  }
`;
document.head.appendChild(styleSheet);

export default function Success() {
  const navigate = useNavigate();
  const [showWelcome, setShowWelcome] = useState(true);
  const [timeLeft, setTimeLeft] = useState(10); // 10 seconds
  const [isRunning, setIsRunning] = useState(false);
  const [showLightRays, setShowLightRays] = useState(false);
  const [playCount, setPlayCount] = useState(0); // Track number of plays
  const [maxPlays] = useState(3); // Maximum number of plays allowed
  const [backgroundOpacity, setBackgroundOpacity] = useState(1); // Silk background opacity
  const [orbOpacity, setOrbOpacity] = useState(0); // Orb background opacity
  const [isTimerCompleted, setIsTimerCompleted] = useState(false); // New state for timer completion

  const [showWheel, setShowWheel] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultNumber, setResultNumber] = useState(null);





  const toggleTimer = () => {
    const newRunningState = !isRunning;
    setIsRunning(newRunningState);
    
    if (newRunningState) {
      // Reset timer and start countdown
      setTimeLeft(10);
      // Fade out Silk background and fade in Orb
      setBackgroundOpacity(0);
      setOrbOpacity(1);
    } else {
      // Pause timer - fade in Silk background and fade out Orb
      setBackgroundOpacity(1);
      setOrbOpacity(0);
    }
  };

  // Handle timer completion
  const handleTimerComplete = useCallback(() => {
    // Play Mac startup sound when timer reaches zero
    try {
      const audio = new Audio('/MacStartUp.mp3');
      audio.volume = 0.7; // Set volume to 70%
      
      // Preload the audio for better performance
      audio.load();
      
      // Play the sound
      audio.play().catch(error => {
        console.log('Audio playback failed:', error);
      });
    } catch (error) {
      console.log('Audio creation failed:', error);
    }
    
    // Gradually fade out Orb and fade in Silk background
    setOrbOpacity(0);
    setBackgroundOpacity(1);
    setIsRunning(false);
    setIsTimerCompleted(true); // Set timer completion state
    // Don't reset timeLeft - keep it at 0
  }, []);

  // Timer countdown effect
  useEffect(() => {
    let interval = null;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            // Timer completed
            handleTimerComplete();
            
            // Wait 2 seconds after timer reaches zero before navigating
            setTimeout(() => {
              setIsTimerCompleted(false); // Reset completion state
              navigate('/spinning-wheel');
            }, 2000); // Increased from 1000ms to 2000ms (2 seconds)
            
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning, timeLeft, handleTimerComplete, navigate]);



  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    // Return numerical value for Counter animation (e.g., 5:00 = 500, 4:59 = 459)
    return minutes * 100 + remainingSeconds;
  };



  // Handle result from SpinningWheel
  function handleResult(number) {
    setShowResult(true);
    setResultNumber(number);
    setPlayCount(prev => prev + 1); // Increment play count
  }

  // Reset everything for a new round
  function handleResetAll() {
    // Check if maximum plays reached
    if (playCount >= maxPlays) {
      // Show alert that game is complete
      alert('🎉 Game Complete! You have played the maximum number of times. Thanks for playing!');
      return;
    }
    
    setShowResult(false);
    setResultNumber(null);
    setShowWheel(false);
    setTimeLeft(10);
    setIsRunning(false);
    setShowLightRays(false);
    setIsTimerCompleted(false); // Reset timer completion state
  }

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      position: 'relative', 
      background: '#000',
      margin: 0,
      padding: 0,
      overflow: 'hidden'
    }}>
      {/* Silk Background - Always present, fades when timer starts */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 1,
        opacity: backgroundOpacity,
        transition: 'opacity 1.5s ease-in-out',
        pointerEvents: 'none'
      }}>
        <Silk
          speed={5}
          scale={1}
          color="#2D1B69"
          noiseIntensity={1.5}
          rotation={0}
        />
      </div>

      {/* Hero Welcome Section */}
      {showWelcome && <HeroWelcome onStart={() => {
        setShowWelcome(false);
        // Don't auto-start timer, let user click start button
      }} />}

            {/* Orb Background Effect - Always present, controlled by opacity */}
      <div style={{ 
        width: '100vw', 
        height: '100vh', 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        zIndex: 2,
        opacity: orbOpacity,
        transition: 'opacity 1.5s ease-in-out',
        pointerEvents: 'none'
      }}>
        <Orb
          hoverIntensity={0.2}
          rotateOnHover={false}
          hue={0}
          forceHoverState={false}
        />
      </div>
      
      {/* Logo Section - Top Left */}
      <div style={{
        position: 'fixed',
        top: '15px',
        left: '15px',
        zIndex: 10,
        textAlign: 'center'
      }}>
        {/* Logo SVG */}
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="50" 
          height="50" 
          viewBox="25 15 50 50" 
          fill="none"
          style={{
            width: '50px',
            height: '50px',
            flexShrink: 0,
            marginBottom: '2px'
          }}
        >
          <path d="M33.0552 45.6055H37.2544L50.2915 25L63.4263 45.6055H67.7231L50.2915 18.4082L33.0552 45.6055Z" fill="#FF6B00" stroke="black"/>
          <path d="M33.5464 54.3457H38.8687L50.3921 36.5234L56.105 45.5078L62.1108 54.3457H67.2378L50.2456 28.0762L41.7495 41.2109L33.5464 54.3457Z" fill="#00BF00" stroke="black"/>
          <path d="M41.4062 56.0547H49.707L48.6816 54.4922L50.4883 52.002L52.1973 54.4922L51.2695 56.0547H59.5215L55.5176 50.2441L54.834 51.4648L50.4883 45.4102L46.1426 51.4648L45.3125 50.2441L41.4062 56.0547Z" fill="#213242" stroke="black"/>
        </svg>
        
        {/* Company Name */}
        <div style={{
          fontSize: '12px',
          fontWeight: 'bold',
          color: '#fff',
          marginBottom: '2px',
          textShadow: '0 0 5px rgba(255, 255, 255, 0.5)'
        }}>
          AARADHYA
        </div>
        
        {/* Horizontal Line with GROUP Text */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '2px'
        }}>
          <div style={{
            width: '8px',
            height: '1px',
            backgroundColor: '#fff'
          }}></div>
          <div style={{
            fontSize: '9px',
            fontWeight: 'normal',
            color: '#fff',
            textShadow: '0 0 5px rgba(255, 255, 255, 0.5)'
          }}>
            GROUP
          </div>
          <div style={{
            width: '8px',
            height: '1px',
            backgroundColor: '#fff'
          }}></div>
        </div>
      </div>



      {/* Timer Section with Counter Component */}
      {!showWelcome && (
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
        textAlign: 'center'
      }}>
        {/* Timer Display or Spinning Wheel */}
        {!showWheel ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px'
          }}>
            <Counter
              value={formatTime(timeLeft)}
              places={[100, 10, 1]}
              fontSize={120}
              padding={8}
              gap={15}
              textColor="white"
              fontWeight={800}
              separator=":"
              separatorIndex={0}
              gradientFrom="transparent"
              gradientTo="transparent"
              gradientHeight={20}
              onComplete={handleTimerComplete}
              counterStyle={{
                fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif',
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
                fontSize: 'clamp(80px, 8vw, 120px)'
              }}
            />
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '15px'
            }}>
              <button
                onClick={toggleTimer}
                style={{
                  padding: 'clamp(12px, 3vw, 20px) clamp(24px, 5vw, 40px)',
                  fontSize: 'clamp(16px, 4vw, 28px)',
                  fontWeight: '800',
                  backgroundColor: isRunning ? '#ff4757' : '#8B5CF6',
                  color: 'white',
                  border: 'none',
                  borderRadius: 'clamp(20px, 4vw, 30px)',
                  cursor: 'pointer',
                  boxShadow: isRunning ? '0 4px 8px rgba(255, 71, 87, 0.3)' : '0 8px 16px rgba(139, 92, 246, 0.4)',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  minWidth: 'clamp(100px, 20vw, 160px)',
                  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif',
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
                }}
              >
                {isRunning ? 'Pause' : 'Start Timer'}
              </button>
              {!isRunning && !isTimerCompleted && (
                <div style={{
                  fontSize: '14px',
                  color: '#ccc',
                  textAlign: 'center',
                  maxWidth: '200px',
                  lineHeight: '1.4'
                }}>
                  Click Start to begin the countdown
                </div>
              )}
              

              
              {/* Last Play Warning */}
              {playCount === maxPlays - 1 && (
                <div style={{
                  fontSize: '16px',
                  color: '#FFD700',
                  textAlign: 'center',
                  maxWidth: '250px',
                  lineHeight: '1.4',
                  fontWeight: 'bold',
                  textShadow: '0 0 10px rgba(255, 215, 0, 0.5)',
                  animation: 'pulse 2s ease-in-out infinite'
                }}>
                  ⚠️ This is your LAST PLAY! ⚠️
                </div>
              )}
            </div>
          </div>
        ) : (
          !showResult ? (
            <SpinningWheel onResult={handleResult} />
          ) : (
            <Result 
              finalNumber={resultNumber} 
              onReset={handleResetAll} 
              playCount={playCount}
              maxPlays={maxPlays}
            />
          )
        )}
      </div>
      )}

      {/* Light Rays Effect */}
      {showLightRays && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 5
        }}>
          <LightRays />
        </div>
      )}

      {/* CSS Animations and Global Styles */}
      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { 
            transform: scale(1);
            opacity: 1;
          }
          50% { 
            transform: scale(1.05);
            opacity: 0.8;
          }
        }
        
        body, html {
          margin: 0 !important;
          padding: 0 !important;
          overflow: hidden !important;
          width: 100vw !important;
          height: 100vh !important;
        }
        
        #root {
          margin: 0 !important;
          padding: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
        }
      `}</style>
    </div>
  );
}

