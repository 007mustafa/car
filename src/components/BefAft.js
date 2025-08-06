import React, { useRef, useState } from "react";
import "./BefAft.css";

const BeforeAfterSlider = ({ beforeImage, afterImage }) => {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(50);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const percent = (offsetX / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, percent)));
  };

  const handleTouchMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const offsetX = touch.clientX - rect.left;
    const percent = (offsetX / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, percent)));
  };

  return (
    <section className="before-after-section">
      <h2 className="before-after-title">Before & After</h2>
      <div
        className="slider-wrapper"
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Base Layer) */}
        <img src="/images/car2.jpg" alt="After" className="slider-image" />

        {/* Before Image (Top Layer, Clipped) */}
        <div className="slider-before" style={{ width: `${position}%` }}>
          <img src="/images/car1.jpg" alt="Before" className="slider-image" />
        </div>

        {/* Slider Line */}
        <div className="slider-line" style={{ left: `${position}%` }} />
      </div>
    </section>
  );
};

export default BeforeAfterSlider;
