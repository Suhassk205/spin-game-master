import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SpinningWheel from './SpinningWheel';
import Result from './Result';
import Silk from './Silk';
import './SpinningWheelPage.css';

export default function SpinningWheelPage() {
  const navigate = useNavigate();
  
  // State for background fade-in effect
  const [backgroundOpacity, setBackgroundOpacity] = useState(0);
  const [contentOpacity, setContentOpacity] = useState(0);
  
  // State for result page
  const [showResult, setShowResult] = useState(false);
  const [resultNumber, setResultNumber] = useState(null);
  const [resultSum, setResultSum] = useState(null);
  const [selectedRange, setSelectedRange] = useState(null);
  const [playCount, setPlayCount] = useState(0);
  const [maxPlays] = useState(3);

  
  // Background fade-in effect on page load
  useEffect(() => {
    // Start with background at 0 opacity
    setBackgroundOpacity(0);
    setContentOpacity(0);
    
    // Fade in background first
    const backgroundTimer = setTimeout(() => {
      setBackgroundOpacity(1);
    }, 100);
    
    // Then fade in content after background is visible
    const contentTimer = setTimeout(() => {
      setContentOpacity(1);
    }, 800);
    
    return () => {
      clearTimeout(backgroundTimer);
      clearTimeout(contentTimer);
    };
  }, []);
  
  // Debug logging
  console.log('🔍 SpinningWheelPage render state:', { showResult, resultNumber, playCount, maxPlays });
  
  return (
    <div className="spinning-wheel-page">
      {/* Silk Background - Only render when content is ready */}
      {contentOpacity > 0 && (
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
      )}
      

      
      {/* Spinning Wheel Component */}
      {!showResult && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 5,
          opacity: contentOpacity,
          transition: 'opacity 1s ease-in-out'
        }}>
          <SpinningWheel 
            onResult={(resultData) => {
              console.log('🎯 SpinningWheel onResult called with:', resultData);
              setResultNumber(resultData.finalNumber);
              setResultSum(resultData.finalSum);
              setSelectedRange(resultData.selectedRange);
              setPlayCount(prev => prev + 1);
              setShowResult(true);
              console.log('✅ Set showResult to true');
            }} 
          />
        </div>
      )}
      
      {/* Result Page */}
      {showResult && (
        console.log('🎉 Rendering Result component, showResult:', showResult) || true
      ) && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 5,
          opacity: contentOpacity,
          transition: 'opacity 1s ease-in-out'
        }}>
          <Result 
            finalNumber={resultNumber}
            finalSum={resultSum}
            selectedRange={selectedRange}
            onReset={() => {
              console.log('🔄 Result onReset called');
              setShowResult(false);
              setResultNumber(null);
              setResultSum(null);
              setSelectedRange(null);
              // Don't remount the wheel - just reset the state
            }} 
            playCount={playCount}
            maxPlays={maxPlays}
          />
        </div>
      )}
      
      {/* Back to Main Page Button */}
      <button
        onClick={() => navigate('/')}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          zIndex: 10,
          padding: '12px 24px',
          fontSize: '1rem',
          fontWeight: '600',
          backgroundColor: '#8B5CF6',
          color: 'white',
          border: 'none',
          borderRadius: '25px',
          cursor: 'pointer',
          boxShadow: '0 4px 16px rgba(139, 92, 246, 0.4)',
          opacity: contentOpacity,
          transition: 'opacity 1s ease-in-out, all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#7C3AED';
          e.target.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#8B5CF6';
          e.target.style.transform = 'translateY(0)';
        }}
      >
        ← Back to Main
      </button>
    </div>
  );
}
