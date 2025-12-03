import React, { useState, useRef, useEffect } from 'react';
import './BryceSlider.css';

interface BryceSliderProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
  className?: string;
}

/**
 * BryceSlider - Horizontal slider with Bryce-style bar that fills with color
 */
export const BryceSlider: React.FC<BryceSliderProps> = ({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  className = '',
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const percentage = ((value - min) / (max - min)) * 100;

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateValue(e);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      updateValue(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const updateValue = (e: MouseEvent | React.MouseEvent) => {
    if (!sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const newValue = min + (percentage / 100) * (max - min);
    const steppedValue = Math.round(newValue / step) * step;
    onChange(Math.max(min, Math.min(max, steppedValue)));
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <div className={`bryce-slider-container ${className}`}>
      <label className="bryce-slider-label">{label}</label>
      <div className="bryce-slider-wrapper">
        <div
          ref={sliderRef}
          className="bryce-slider-track"
          onMouseDown={handleMouseDown}
        >
          <div
            className="bryce-slider-fill"
            style={{ width: `${percentage}%` }}
          />
          <div
            className="bryce-slider-thumb"
            style={{ left: `${percentage}%` }}
          />
        </div>
        <span className="bryce-slider-value">{value.toFixed(1)}</span>
      </div>
    </div>
  );
};

