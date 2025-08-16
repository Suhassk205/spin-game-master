import React, { useState, useRef, useEffect } from 'react';
import './AwesomeButton.css';

const AwesomeButton = ({ 
  children, 
  onPress, 
  type = "primary", 
  ripple = "dark", 
  size = "small",
  disabled = false,
  className = "",
  ...props 
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const [rippleEffect, setRippleEffect] = useState(null);
  const buttonRef = useRef(null);

  const handleMouseDown = (e) => {
    if (disabled) return;
    
    setIsPressed(true);
    
    // Create ripple effect
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setRippleEffect({ x, y });
  };

  const handleMouseUp = () => {
    setIsPressed(false);
    setTimeout(() => setRippleEffect(null), 400);
  };

  const handleClick = (e) => {
    if (disabled) return;
    if (onPress) onPress(e);
  };

  const handleMouseLeave = () => {
    setIsPressed(false);
  };

  return (
    <div 
      ref={buttonRef}
      className={`awesome-button ${type} ${size} ${className} ${isPressed ? 'pressed' : ''} ${disabled ? 'disabled' : ''}`}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      {...props}
    >
      <div className="aws-btn">
        <div className="aws-btn__content">
          {children}
        </div>
        {rippleEffect && (
          <div 
            className={`aws-btn__ripple ${ripple}`}
            style={{
              left: rippleEffect.x,
              top: rippleEffect.y
            }}
          />
        )}
      </div>
    </div>
  );
};

export default AwesomeButton;
