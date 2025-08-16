import React from "react";
import "./Confetti.css";

export default function Confetti({ show }) {
  if (!show) return null;
  return (
    <div className="confetti-container">
      {[...Array(60)].map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            backgroundColor: [
              '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#ffd700', '#fffbe7'
            ][Math.floor(Math.random() * 9)]
          }}
        />
      ))}
    </div>
  );
}
