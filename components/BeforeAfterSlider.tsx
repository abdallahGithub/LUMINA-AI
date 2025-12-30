
import React, { useState, useRef } from 'react';

interface Props {
  beforeUrl: string;
  afterUrl: string;
}

const BeforeAfterSlider: React.FC<Props> = ({ beforeUrl, afterUrl }) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setPosition(percent);
  };

  const onMouseDown = () => (isDragging.current = true);
  const onMouseUp = () => (isDragging.current = false);
  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-ew-resize select-none border border-white/10 shadow-2xl"
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onMouseMove={onMouseMove}
      onTouchMove={onTouchMove}
    >
      <img 
        src={afterUrl} 
        alt="Optimisée"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div 
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <img 
          src={beforeUrl} 
          alt="Originale"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: `${100 / (position / 100)}%` }}
        />
        <div className="absolute top-4 left-4 bg-black/60 px-3 py-1 rounded-full text-[10px] font-bold tracking-tighter backdrop-blur-md border border-white/10 uppercase">
          Avant
        </div>
      </div>

      <div className="absolute top-4 right-4 bg-blue-600/80 px-3 py-1 rounded-full text-[10px] font-bold tracking-tighter backdrop-blur-md border border-white/10 uppercase">
        Après
      </div>

      <div 
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)] z-10"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-xl">
          <svg className="w-4 h-4 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7l-5 5m0 0l5 5m-5-5h18m-5-5l5 5m0 0l-5 5" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
