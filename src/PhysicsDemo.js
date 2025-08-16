import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Settings } from 'lucide-react';
import './PhysicsDemo.css';

/**
 * Physics Demo Component
 * Demonstrates the physics calculations used in the spinning wheel
 */
export default function PhysicsDemo() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [simulationData, setSimulationData] = useState([]);
  const [settings, setSettings] = useState({
    segments: 10,
    upDuration: 1000,
    downDuration: 2000,
    maxSpeed: Math.PI / 10
  });

  // Physics calculations
  const calculatePhysics = (time, config) => {
    const { segments, upDuration, downDuration, maxSpeed } = config;
    const upTime = segments * upDuration;
    const downTime = segments * downDuration;
    
    let progress = 0;
    let phase = 'idle';
    let angleDelta = 0;
    let speed = 0;

    if (time < upTime) {
      // Acceleration phase
      progress = time / upTime;
      angleDelta = maxSpeed * Math.sin((progress * Math.PI) / 2);
      phase = 'accelerating';
    } else {
      // Deceleration phase
      progress = (time - upTime) / downTime;
      angleDelta = maxSpeed * Math.sin((progress * Math.PI) / 2 + Math.PI / 2);
      phase = 'decelerating';
      
      if (progress >= 1) {
        progress = 1;
        angleDelta = 0;
        phase = 'finished';
      }
    }

    speed = Math.abs(angleDelta * 180 / Math.PI);
    
    return {
      time,
      phase,
      progress: Math.min(progress, 1),
      angleDelta,
      speed,
      degreesPerFrame: speed
    };
  };

  // Run simulation
  const runSimulation = () => {
    setIsRunning(true);
    setCurrentTime(0);
    setSimulationData([]);
    
    const totalTime = settings.segments * (settings.upDuration + settings.downDuration);
    const frameTime = 16; // ~60fps
    const data = [];
    
    for (let time = 0; time <= totalTime; time += frameTime) {
      const physics = calculatePhysics(time, settings);
      data.push(physics);
      
      if (physics.phase === 'finished') break;
    }
    
    setSimulationData(data);
    setIsRunning(false);
  };

  // Step through simulation
  useEffect(() => {
    if (isRunning && simulationData.length > 0) {
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          const next = prev + 100;
          if (next >= simulationData.length * 100) {
            setIsRunning(false);
            return 0;
          }
          return next;
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isRunning, simulationData]);

  // Get current physics data
  const currentPhysics = simulationData[Math.floor(currentTime / 100)] || {};

  // Update settings
  const updateSetting = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: key === 'segments' ? parseInt(value) : parseFloat(value)
    }));
  };

  // Calculate total rotation
  const totalRotation = simulationData.reduce((total, frame) => {
    return total + (frame.angleDelta * 180 / Math.PI);
  }, 0);

  return (
    <div className="physics-demo">
      <div className="demo-header">
        <h1>🎯 Spinning Wheel Physics Demo</h1>
        <p>Explore the physics calculations behind realistic wheel spinning</p>
      </div>

      <div className="demo-controls">
        <div className="control-group">
          <label>Segments:</label>
          <input
            type="range"
            min="5"
            max="20"
            value={settings.segments}
            onChange={(e) => updateSetting('segments', e.target.value)}
            disabled={isRunning}
          />
          <span>{settings.segments}</span>
        </div>

        <div className="control-group">
          <label>Acceleration Time (ms):</label>
          <input
            type="range"
            min="500"
            max="3000"
            step="100"
            value={settings.upDuration}
            onChange={(e) => updateSetting('upDuration', e.target.value)}
            disabled={isRunning}
          />
          <span>{settings.upDuration}ms</span>
        </div>

        <div className="control-group">
          <label>Deceleration Time (ms):</label>
          <input
            type="range"
            min="1000"
            max="5000"
            step="100"
            value={settings.downDuration}
            onChange={(e) => updateSetting('downDuration', e.target.value)}
            disabled={isRunning}
          />
          <span>{settings.downDuration}ms</span>
        </div>

        <div className="control-group">
          <label>Max Speed:</label>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.1"
            value={settings.maxSpeed}
            onChange={(e) => updateSetting('maxSpeed', e.target.value)}
            disabled={isRunning}
          />
          <span>{settings.maxSpeed.toFixed(1)}</span>
        </div>
      </div>

      <div className="demo-actions">
        <button
          className="demo-btn primary"
          onClick={runSimulation}
          disabled={isRunning}
        >
          <Play size={16} />
          Run Simulation
        </button>
        
        <button
          className="demo-btn secondary"
          onClick={() => setIsRunning(!isRunning)}
          disabled={simulationData.length === 0}
        >
          {isRunning ? <Pause size={16} /> : <Play size={16} />}
          {isRunning ? 'Pause' : 'Resume'}
        </button>
        
        <button
          className="demo-btn"
          onClick={() => {
            setCurrentTime(0);
            setIsRunning(false);
          }}
          disabled={simulationData.length === 0}
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      <div className="demo-display">
        <div className="physics-info">
          <div className="info-card">
            <h3>Current State</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Phase:</label>
                <span className={`phase ${currentPhysics.phase}`}>
                  {currentPhysics.phase || 'idle'}
                </span>
              </div>
              <div className="info-item">
                <label>Speed:</label>
                <span>{currentPhysics.speed?.toFixed(2) || '0.00'}°/frame</span>
              </div>
              <div className="info-item">
                <label>Progress:</label>
                <span>{(currentPhysics.progress * 100)?.toFixed(1) || '0.0'}%</span>
              </div>
              <div className="info-item">
                <label>Time:</label>
                <span>{currentTime}ms</span>
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3>Simulation Results</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Total Frames:</label>
                <span>{simulationData.length}</span>
              </div>
              <div className="info-item">
                <label>Total Rotation:</label>
                <span>{totalRotation.toFixed(1)}°</span>
              </div>
              <div className="info-item">
                <label>Duration:</label>
                <span>{settings.segments * (settings.upDuration + settings.downDuration)}ms</span>
              </div>
              <div className="info-item">
                <label>Avg Speed:</label>
                <span>{(totalRotation / simulationData.length).toFixed(2)}°/frame</span>
              </div>
            </div>
          </div>
        </div>

        <div className="visualization">
          <div className="wheel-visual">
            <div className="wheel-segments">
              {Array.from({ length: settings.segments }).map((_, i) => {
                const angle = (360 / settings.segments) * i;
                const isActive = currentPhysics.phase !== 'idle';
                const isCurrent = Math.floor(currentTime / 100) === i;
                
                return (
                  <div
                    key={i}
                    className={`segment ${isActive ? 'active' : ''} ${isCurrent ? 'current' : ''}`}
                    style={{
                      transform: `rotate(${angle}deg)`,
                      backgroundColor: `hsl(${(i * 360) / settings.segments}, 70%, 60%)`
                    }}
                  >
                    <span className="segment-number">{i + 1}</span>
                  </div>
                );
              })}
            </div>
            <div className="wheel-center">
              <div className="center-dot"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="demo-footer">
        <p>
          <strong>Physics Formula:</strong> angleDelta = maxSpeed × sin((progress × π) / 2 + phase)
        </p>
        <p>
          <strong>Phase Shift:</strong> +π/2 for smooth transition from acceleration to deceleration
        </p>
      </div>
    </div>
  );
}
