/**
 * Physics Test for Spinning Wheel
 * This file demonstrates the physics calculations used in the spinning wheel
 */

// Physics constants
const SEGMENTS = 10; // Number of wheel segments
const MAX_SPEED = Math.PI / SEGMENTS; // Base speed per segment
const UP_DURATION = 1000; // Acceleration phase duration (ms)
const DOWN_DURATION = 2000; // Deceleration phase duration (ms)
const UP_TIME = SEGMENTS * UP_DURATION; // Total acceleration time
const DOWN_TIME = SEGMENTS * DOWN_DURATION; // Total deceleration time

/**
 * Calculate angular velocity at a given time during spin
 * @param {number} duration - Time elapsed since spin start (ms)
 * @returns {Object} - { angleDelta, phase, progress }
 */
function calculateAngularVelocity(duration) {
  let progress = 0;
  let phase = 'idle';
  let angleDelta = 0;

  if (duration < UP_TIME) {
    // Acceleration phase - smooth start
    progress = duration / UP_TIME;
    angleDelta = MAX_SPEED * Math.sin((progress * Math.PI) / 2);
    phase = 'accelerating';
  } else {
    // Deceleration phase - smooth stop
    progress = (duration - UP_TIME) / DOWN_TIME;
    angleDelta = MAX_SPEED * Math.sin((progress * Math.PI) / 2 + Math.PI / 2);
    phase = 'decelerating';
    
    if (progress >= 1) {
      progress = 1;
      angleDelta = 0;
      phase = 'finished';
    }
  }

  return {
    angleDelta,
    phase,
    progress: Math.min(progress, 1),
    degreesPerFrame: (angleDelta * 180) / Math.PI
  };
}

/**
 * Simulate a complete spin and return key metrics
 * @returns {Object} - Spin simulation results
 */
function simulateSpin() {
  const results = [];
  let angleCurrent = 0;
  let totalFrames = 0;
  
  // Simulate frames at 60fps
  const frameTime = 1000 / 60;
  
  for (let time = 0; time <= UP_TIME + DOWN_TIME; time += frameTime) {
    const velocity = calculateAngularVelocity(time);
    
    if (velocity.phase !== 'finished') {
      angleCurrent += velocity.angleDelta;
      totalFrames++;
      
      results.push({
        time: Math.round(time),
        phase: velocity.phase,
        progress: velocity.progress.toFixed(3),
        angleDelta: velocity.angleDelta.toFixed(6),
        degreesPerFrame: velocity.degreesPerFrame.toFixed(2),
        totalRotation: ((angleCurrent * 180) / Math.PI).toFixed(1)
      });
    }
  }
  
  return {
    totalFrames,
    totalTime: UP_TIME + DOWN_TIME,
    totalRotation: ((angleCurrent * 180) / Math.PI).toFixed(1),
    frames: results
  };
}

/**
 * Test the physics calculations
 */
function testPhysics() {
  console.log('🎯 Spinning Wheel Physics Test');
  console.log('================================');
  console.log(`Segments: ${SEGMENTS}`);
  console.log(`Max Speed: ${MAX_SPEED.toFixed(4)} radians/frame`);
  console.log(`Up Time: ${UP_TIME}ms (${UP_TIME/1000}s)`);
  console.log(`Down Time: ${DOWN_TIME}ms (${DOWN_TIME/1000}s)`);
  console.log(`Total Time: ${UP_TIME + DOWN_TIME}ms (${(UP_TIME + DOWN_TIME)/1000}s)`);
  console.log('');
  
  const simulation = simulateSpin();
  
  console.log('📊 Spin Simulation Results:');
  console.log(`Total Frames: ${simulation.totalFrames}`);
  console.log(`Total Rotation: ${simulation.totalRotation}°`);
  console.log(`Average Speed: ${(simulation.totalRotation / simulation.totalFrames).toFixed(2)}°/frame`);
  console.log('');
  
  // Show key moments
  const keyMoments = [
    { time: 0, description: 'Start' },
    { time: UP_TIME / 2, description: 'Mid-acceleration' },
    { time: UP_TIME, description: 'Peak speed' },
    { time: UP_TIME + DOWN_TIME / 2, description: 'Mid-deceleration' },
    { time: UP_TIME + DOWN_TIME, description: 'End' }
  ];
  
  console.log('🎭 Key Moments:');
  keyMoments.forEach(moment => {
    const velocity = calculateAngularVelocity(moment.time);
    console.log(`${moment.description} (${moment.time}ms): ${velocity.phase}, ${velocity.degreesPerFrame}°/frame`);
  });
  
  console.log('');
  console.log('✅ Physics test completed!');
  
  return simulation;
}

// Export for use in other files
export { calculateAngularVelocity, simulateSpin, testPhysics };

// Run test if this file is executed directly
if (typeof window !== 'undefined') {
  // Browser environment
  window.SpinningWheelPhysics = {
    calculateAngularVelocity,
    simulateSpin,
    testPhysics
  };
  
  console.log('🚀 Spinning Wheel Physics loaded! Run SpinningWheelPhysics.testPhysics() to test.');
} else {
  // Node.js environment
  testPhysics();
}
