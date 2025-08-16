import React, { useState, useEffect, useCallback, useRef } from "react";
import { ChevronRight, PartyPopper, Volume2, VolumeX, Star } from "lucide-react";
import * as Tone from "tone";
import AwesomeButton from "./AwesomeButton";
import "./SpinningWheel.css";
import Silk from "./Silk";

// Audio configuration
const AUDIO_CONFIG = {
  click: { note: "C4", duration: "8n" },
  spin: { note: "C5", duration: "4n" },
  winner: { note: "C6", duration: "2n" },
  rangeSelected: { note: "E5", duration: "8n" }
};

// Wheel configuration - both wheels now have identical design structure
const WHEEL_CONFIG = {
  mainWheel: {
    size: 600, // Increased from 450 to 600 for larger first wheel
    segments: [
      { range: "1-10", color: "#8B5CF6", gradient: "linear-gradient(135deg, #8B5CF6, #7C3AED)" },
      { range: "11-20", color: "#6366F1", gradient: "linear-gradient(135deg, #6366F1, #4F46E5)" },
      { range: "21-30", color: "#EC4899", gradient: "linear-gradient(135deg, #EC4899, #DB2777)" },
      { range: "31-40", color: "#F59E0B", gradient: "linear-gradient(135deg, #F59E0B, #D97706)" },
      { range: "41-50", color: "#10B981", gradient: "linear-gradient(135deg, #10B981, #059669)" },
      { range: "51-60", color: "#3B82F6", gradient: "linear-gradient(135deg, #3B82F6, #2563EB)" },
      { range: "61-70", color: "#8B5CF6", gradient: "linear-gradient(135deg, #8B5CF6, #7C3AED)" },
      { range: "71-80", color: "#6366F1", gradient: "linear-gradient(135deg, #6366F1, #4F46E5)" },
      { range: "81-90", color: "#EC4899", gradient: "linear-gradient(135deg, #EC4899, #DB2777)" },
      { range: "91-100", color: "#F59E0B", gradient: "linear-gradient(135deg, #F59E0B, #D97706)" },
      { range: "101-110", color: "#10B981", gradient: "linear-gradient(135deg, #10B981, #059669)" },
      { range: "111-120", color: "#3B82F6", gradient: "linear-gradient(135deg, #3B82F6, #2563EB)" },
      { range: "121-130", color: "#8B5CF6", gradient: "linear-gradient(135deg, #8B5CF6, #7C3AED)" },
      { range: "131-140", color: "#6366F1", gradient: "linear-gradient(135deg, #6366F1, #4F46E5)" },
      { range: "141-150", color: "#EC4899", gradient: "linear-gradient(135deg, #EC4899, #DB2777)" },
      { range: "151-160", color: "#F59E0B", gradient: "linear-gradient(135deg, #F59E0B, #D97706)" },
      { range: "161-170", color: "#10B981", gradient: "linear-gradient(135deg, #10B981, #059669)" },
      { range: "171-180", color: "#3B82F6", gradient: "linear-gradient(135deg, #3B82F6, #2563EB)" },
      { range: "181-190", color: "#8B5CF6", gradient: "linear-gradient(135deg, #8B5CF6, #7C3AED)" },
      { range: "191-200", color: "#6366F1", gradient: "linear-gradient(135deg, #6366F1, #4F46E5)" }
    ]
  },
  numberWheel: {
    size: 450, // Keep second wheel at 450 for good proportion
    segments: [
      { range: "1", color: "#8B5CF6", gradient: "linear-gradient(135deg, #8B5CF6, #7C3AED)" },
      { range: "2", color: "#6366F1", gradient: "linear-gradient(135deg, #6366F1, #4F46E5)" },
      { range: "3", color: "#EC4899", gradient: "linear-gradient(135deg, #EC4899, #DB2777)" },
      { range: "4", color: "#F59E0B", gradient: "linear-gradient(135deg, #F59E0B, #D97706)" },
      { range: "5", color: "#10B981", gradient: "linear-gradient(135deg, #10B981, #059669)" },
      { range: "6", color: "#3B82F6", gradient: "linear-gradient(135deg, #3B82F6, #2563EB)" },
      { range: "7", color: "#8B5CF6", gradient: "linear-gradient(135deg, #8B5CF6, #7C3AED)" },
      { range: "8", color: "#6366F1", gradient: "linear-gradient(135deg, #6366F1, #4F46E5)" },
      { range: "9", color: "#EC4899", gradient: "linear-gradient(135deg, #EC4899, #DB2777)" },
      { range: "10", color: "#F59E0B", gradient: "linear-gradient(135deg, #F59E0B, #D97706)" }
    ]
  }
};

// Enhanced confetti component with better physics and multiple layers
function EnhancedConfetti({ show, count = 75 }) {
  if (!show) return null;

  const confettiColors = [
    '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', 
    '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd', '#FFD700', '#FFA500'
  ];

  const confettiShapes = ['circle', 'square', 'triangle'];

  return (
    <div className="confetti-container" aria-hidden="true">
      {/* Multiple layers of confetti for depth */}
      {[...Array(3)].map((_, layer) => (
        <div key={layer} style={{ position: 'absolute', width: '100%', height: '100%' }}>
          {[...Array(Math.floor(count / 3))].map((_, i) => {
            const shape = confettiShapes[Math.floor(Math.random() * confettiShapes.length)];
            const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            const size = 6 + Math.random() * 12;
            const delay = Math.random() * 3;
            const duration = 3 + Math.random() * 2;
            
            return (
              <div
                key={`${layer}-${i}`}
                className="confetti-piece"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${delay}s`,
                  animationDuration: `${duration}s`,
                  backgroundColor: color,
                  transform: `rotate(${Math.random() * 360}deg)`,
                  width: `${size}px`,
                  height: `${size}px`,
                  borderRadius: shape === 'circle' ? '50%' : '0',
                  clipPath: shape === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none',
                  zIndex: 1000 + layer,
                  filter: `blur(${layer * 0.5}px)`,
                  opacity: 1 - layer * 0.2
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

// Physics-based wheel component with realistic spinning
function PhysicsWheel({ 
  segments, 
  selectedSegment, 
  isSpinning, 
  onSpin, 
  size = 300,
  type = "main",
  ariaLabel 
}) {
  const [rotation, setRotation] = useState(0);
  const [isSpinningLocal, setIsSpinningLocal] = useState(false);
  const wheelRef = useRef(null);
  const animationRef = useRef(null);
  const spinStartRef = useRef(null);
  
  // Physics variables for realistic spinning - using refs to persist across renders
  // Reduced timing for faster spins
  const physicsRef = useRef({
    maxSpeed: Math.PI / segments.length, // Base speed per segment
    upDuration: 300, // Reduced from 1000ms to 300ms
    downDuration: 600, // Reduced from 2000ms to 600ms
    upTime: segments.length * 300, // Total acceleration time
    downTime: segments.length * 600, // Total deceleration time
    angleCurrent: 0,
    angleDelta: 0,
    frames: 0
  });

  // Physics-based spinning function
  const startPhysicsSpin = useCallback(() => {
    if (isSpinningLocal) return;
    
    setIsSpinningLocal(true);
    spinStartRef.current = new Date().getTime();
    physicsRef.current.angleCurrent = rotation * Math.PI / 180; // Convert current rotation to radians
    physicsRef.current.frames = 0;
    
    const animate = () => {
      physicsRef.current.frames++;
      
      const duration = new Date().getTime() - spinStartRef.current;
      let progress = 0;
      let finished = false;

      // Physics calculations for smooth acceleration and deceleration
      if (duration < physicsRef.current.upTime) {
        // Acceleration phase
        progress = duration / physicsRef.current.upTime;
        physicsRef.current.angleDelta = physicsRef.current.maxSpeed * Math.sin((progress * Math.PI) / 2);
      } else {
        // Deceleration phase
        progress = (duration - physicsRef.current.upTime) / physicsRef.current.downTime;
        physicsRef.current.angleDelta = physicsRef.current.maxSpeed * Math.sin((progress * Math.PI) / 2 + Math.PI / 2);
        
        if (progress >= 1) finished = true;
      }

      // Update current angle
      physicsRef.current.angleCurrent += physicsRef.current.angleDelta;
      
      // Keep angle within 2π bounds
      while (physicsRef.current.angleCurrent >= Math.PI * 2) {
        physicsRef.current.angleCurrent -= Math.PI * 2;
      }
      
      // Convert back to degrees for display
      const currentRotationDegrees = (physicsRef.current.angleCurrent * 180) / Math.PI;
      setRotation(currentRotationDegrees);
      
      if (!finished) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        // Spin finished - wait a moment for user to see the result
        setTimeout(() => {
          setIsSpinningLocal(false);
          // Call onSpin after animation is completely done and user has seen the result
          onSpin();
        }, 500); // Reduced from 1000ms to 500ms
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
  }, [isSpinningLocal, rotation, onSpin]);

  // Clean up animation on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Start spinning when triggered
  useEffect(() => {
    if (isSpinning && !isSpinningLocal) {
      startPhysicsSpin();
    }
  }, [isSpinning, isSpinningLocal, startPhysicsSpin]);

  const radius = size / 2 - 20;
  const center = size / 2;

  return (
    <div className={`wheel-container ${type}-wheel-container ${isSpinningLocal ? 'spinning' : ''}`}>
      <svg
        ref={wheelRef}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`${type}-wheel ${isSpinningLocal ? 'spinning' : ''}`}
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: isSpinningLocal ? 'none' : 'transform 0.1s ease-out'
        }}
        aria-label={ariaLabel}
        role="img"
      >
        <defs>
          <linearGradient id={`${type}WheelGradient`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#667eea" />
            <stop offset="100%" stopColor="#764ba2" />
          </linearGradient>
          {segments.map((segment, index) => (
            <linearGradient key={index} id={`${type}Segment${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={segment.color} />
              <stop offset="100%" stopColor={segment.color} stopOpacity="0.8" />
            </linearGradient>
          ))}
        </defs>
        
        {segments.map((segment, index) => {
          const angle = (360 / segments.length);
          const startAngle = index * angle;
          const endAngle = startAngle + angle;
          const startRad = (startAngle - 90) * Math.PI / 180;
          const endRad = (endAngle - 90) * Math.PI / 180;
          
          const x1 = center + radius * Math.cos(startRad);
          const y1 = center + radius * Math.sin(startRad);
          const x2 = center + radius * Math.cos(endRad);
          const y2 = center + radius * Math.sin(endRad);
          
          const largeArcFlag = angle > 180 ? 1 : 0;
          
          const pathData = [
            `M ${center} ${center}`,
            `L ${x1} ${y1}`,
            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
            'Z'
          ].join(' ');
          
          const textRadius = radius * 0.7;
          const textAngle = startAngle + angle/2 - 90;
          const textX = center + textRadius * Math.cos(textAngle * Math.PI / 180);
          const textY = center + textRadius * Math.sin(textAngle * Math.PI / 180);
          
          // Calculate text rotation to align with segment
          const textRotation = textAngle;
          
          return (
            <g key={index}>
              <path
                d={pathData}
                fill={`url(#${type}Segment${index})`}
                stroke={selectedSegment === index ? "#FFD700" : "#fff"}
                strokeWidth={selectedSegment === index ? 4 : 2}
                opacity={selectedSegment === index ? 1 : 1}
                className="wheel-segment"
                style={{
                  filter: selectedSegment === index ? "drop-shadow(0 0 15px rgba(255, 215, 0, 0.8))" : "none"
                }}
              />
              <text
                x={textX}
                y={textY}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={selectedSegment === index ? "#FFD700" : "white"}
                fontSize="14"
                fontWeight="bold"
                className="segment-text"
                transform={`rotate(${textRotation}, ${textX}, ${textY})`}
                style={{
                  textShadow: selectedSegment === index ? "0 0 10px rgba(255,215,0,0.8), 2px 2px 4px rgba(0,0,0,0.7)" : "2px 2px 4px rgba(0,0,0,0.7)",
                  filter: selectedSegment === index ? "drop-shadow(0 0 8px rgba(255,215,0,0.8))" : "none"
                }}
              >
                {segment.range}
              </text>
            </g>
          );
        })}
        
        <circle 
          cx={center} 
          cy={center} 
          r={20} 
          fill={`url(#${type}WheelGradient)`} 
          stroke="#fff" 
          strokeWidth="3" 
        />
        <circle 
          cx={center} 
          cy={center} 
          r={8} 
          fill="#fff" 
        />
      </svg>
      
      <div className={`${type}-pointer wheel-pointer`}>
        <ChevronRight size={24} color="#fff" />
      </div>
    </div>
  );
}



// Main component
export default function SpinningWheel({ onResult }) {
  const [gameState, setGameState] = useState({
    stage: 1,
    isSpinning: false,
    selectedSegment: null,
    selectedRange: null,
    finalNumber: null,
    finalSum: null,
    showResult: false,
    showConfetti: false,
    soundEnabled: true,
    isWaitingForUser: false // New state to track waiting period
  });

  const hasSpunMainWheelRef = useRef(false);
  const hasSpunNumberWheelRef = useRef(false);
  const audioContextRef = useRef(null);

  // Audio initialization
  useEffect(() => {
    const initAudio = async () => {
      try {
        await Tone.start();
        audioContextRef.current = Tone.context;
        console.log('Audio initialized successfully');
      } catch (error) {
        console.warn('Audio initialization failed:', error);
      }
    };

    const handleUserInteraction = () => {
      initAudio();
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
    };

    // Initialize audio immediately if possible
    initAudio();
    
    // Also listen for user interactions as fallback
    document.addEventListener('click', handleUserInteraction);
    document.addEventListener('keydown', handleUserInteraction);

    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
    };
  }, []);

  // Audio functions
  const playSound = useCallback((type) => {
    if (!gameState.soundEnabled) return;
    
    try {
      // Ensure audio context is running
      if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }
      
      const synth = new Tone.Synth().toDestination();
      const config = AUDIO_CONFIG[type];
      synth.triggerAttackRelease(config.note, config.duration);
      console.log(`Playing sound: ${type}`);
    } catch (error) {
      console.warn('Sound playback failed:', error);
    }
  }, [gameState.soundEnabled]);

  // Game logic functions
  const handleMainWheelSpin = useCallback(() => {
    if (gameState.isSpinning || hasSpunMainWheelRef.current) return;
    
    hasSpunMainWheelRef.current = true;
    playSound('click');
    
    setGameState(prev => ({ ...prev, isSpinning: true }));
    playSound('spin');
    
    // Physics-based spinning will handle the timing automatically
    // The onSpin callback will be called after the animation completes
    // and the user has had time to see the result
  }, [gameState.isSpinning, playSound]);

  // Handle main wheel spin completion
  const handleMainWheelSpinComplete = useCallback(() => {
    const randomSegment = Math.floor(Math.random() * WHEEL_CONFIG.mainWheel.segments.length);
    const selectedRange = WHEEL_CONFIG.mainWheel.segments[randomSegment]?.range;
    
    setGameState(prev => ({ 
      ...prev, 
      selectedSegment: randomSegment,
      selectedRange: selectedRange,
      isSpinning: false,
      isWaitingForUser: true
    }));
    
    playSound('rangeSelected');
    
    // Wait for user to see the result before proceeding to next stage
    setTimeout(() => {
      setGameState(prev => ({ 
        ...prev, 
        stage: 2,
        isWaitingForUser: false
      }));
    }, 1000); // Reduced from 2000ms to 1000ms
  }, [playSound]);

  const handleNumberWheelSpin = useCallback(() => {
    if (gameState.isSpinning || hasSpunNumberWheelRef.current) return;
    
    hasSpunNumberWheelRef.current = true;
    setGameState(prev => ({ ...prev, isSpinning: true }));
    playSound('spin');
    
    // Physics-based spinning will handle the timing automatically
    // The onSpin callback will be called after the animation completes
    // and the user has had time to see the result
  }, [gameState.isSpinning, playSound]);

  // Handle number wheel spin completion
  const handleNumberWheelSpinComplete = useCallback(() => {
    const randomSegmentIndex = Math.floor(Math.random() * WHEEL_CONFIG.numberWheel.segments.length);
    const randomSegment = WHEEL_CONFIG.numberWheel.segments[randomSegmentIndex];
    const randomNumber = parseInt(randomSegment.range);
    
    // Calculate the sum of selected range and final number
    const rangeSum = gameState.selectedRange ? parseInt(gameState.selectedRange.split('-')[1]) : 0;
    const finalSum = rangeSum + randomNumber;
    
    setGameState(prev => ({ 
      ...prev, 
      finalNumber: randomNumber,
      finalSum: finalSum,
      showConfetti: true,
      isSpinning: false,
      isWaitingForUser: true
    }));
    
    playSound('winner');
    
    // Wait for user to see the result and confetti before proceeding
    setTimeout(async () => {
      // Persist result to backend API
      try {
        await fetch('/api/spins', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            range: gameState.selectedRange || 'unknown', 
            number: randomNumber,
            sum: finalSum
          })
        });
      } catch (err) {
        // Non-blocking: log and continue to UI result
        console.warn('Failed to save spin result:', err);
      }

              // Keep confetti visible longer before showing result
        setTimeout(() => {
          setGameState(prev => ({ ...prev, isWaitingForUser: false }));
          if (onResult) onResult({
            finalSum: finalSum,
            finalNumber: randomNumber,
            selectedRange: gameState.selectedRange
          }); // Pass all the result data
        }, 2000); // Reduced from 3000ms to 2000ms
    }, 1500); // Reduced from 2500ms to 1500ms
  }, [playSound, onResult, gameState.selectedRange]);

  const toggleSound = useCallback(() => {
    setGameState(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        if (gameState.stage === 1 && !gameState.isSpinning && !hasSpunMainWheelRef.current) {
          handleMainWheelSpin();
        } else if (gameState.stage === 2 && !gameState.isSpinning && !hasSpunNumberWheelRef.current) {
          handleNumberWheelSpin();
        }
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [gameState.stage, gameState.isSpinning, handleMainWheelSpin, handleNumberWheelSpin]);

  // Don't return null here since result page is handled by parent component
  // if (gameState.showResult) return null;

  return (
    <div className="spinning-wheel-container" role="main" aria-label="Spinning Wheel Game">
      {/* Silk Background for Spinning Wheel */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 1,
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
      
      {/* Sound Toggle */}
      <button
        className="sound-toggle"
        onClick={toggleSound}
        aria-label={gameState.soundEnabled ? 'Mute sound' : 'Unmute sound'}
      >
        {gameState.soundEnabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      <div className="game-container">
        {gameState.stage === 1 && (
          <div className="stage-1" role="region" aria-label="Stage 1: Select Range">
            <PhysicsWheel
              segments={WHEEL_CONFIG.mainWheel.segments}
              selectedSegment={gameState.selectedSegment}
              isSpinning={gameState.isSpinning}
              onSpin={handleMainWheelSpinComplete}
              size={WHEEL_CONFIG.mainWheel.size}
              type="main"
              ariaLabel="Main wheel with number ranges"
            />
            

            
                                                   <AwesomeButton
                onPress={handleMainWheelSpin}
                disabled={gameState.isSpinning || hasSpunMainWheelRef.current}
                type="primary"
                ripple="dark"
                size="small"
                className="spin-now-button"
              >
                Spin Now
              </AwesomeButton>
          </div>
        )}

        {gameState.stage === 2 && (
          <div className="stage-2" role="region" aria-label="Stage 2: Select Number">
            <h2 className="stage-title">
              Range Selected: <span className="selected-range">
                {gameState.selectedRange}
              </span>
            </h2>
            <PhysicsWheel
              segments={WHEEL_CONFIG.numberWheel.segments}
              selectedSegment={gameState.finalNumber}
              isSpinning={gameState.isSpinning}
              onSpin={handleNumberWheelSpinComplete}
              size={WHEEL_CONFIG.numberWheel.size}
              type="number"
              ariaLabel="Number wheel"
            />
            

            
                                                                                                                                                           <AwesomeButton
                 onPress={handleNumberWheelSpin}
                 disabled={gameState.isSpinning || hasSpunNumberWheelRef.current}
                 type="secondary"
                 ripple="dark"
                 size="small"
                 className="spin-now-button"
               >
                 Spin Now
               </AwesomeButton>
          </div>
        )}
      </div>

      {/* Enhanced Confetti with higher z-index */}
      <div style={{ zIndex: 9999, position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', pointerEvents: 'none' }}>
        <EnhancedConfetti show={gameState.showConfetti} count={75} />
      </div>
    </div>
  );
}
