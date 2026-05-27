import { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);
  const cursorRef = useRef(null);

  // Position interpolation for smoothing
  const trailPosition = useRef({ x: 0, y: 0 });
  const requestRef = useRef(null);

  useEffect(() => {
    // Check if device supports hover (desktop/laptop)
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mediaQuery.matches) {
      return;
    }

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (hidden) setHidden(false);
    };

    const handleMouseEnter = () => setHidden(false);
    const handleMouseLeave = () => setHidden(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    const updateInteractiveListeners = () => {
      const interactives = document.querySelectorAll('a, button, select, input, textarea, [role="button"]');
      interactives.forEach((el) => {
        // Prevent duplicate listeners
        el.removeEventListener('mouseenter', handleHoverStart);
        el.removeEventListener('mouseleave', handleHoverEnd);
        
        el.addEventListener('mouseenter', handleHoverStart);
        el.addEventListener('mouseleave', handleHoverEnd);
      });
    };

    const handleHoverStart = () => setHovered(true);
    const handleHoverEnd = () => setHovered(false);

    updateInteractiveListeners();

    // Create a MutationObserver to watch for new links/buttons
    const observer = new MutationObserver(updateInteractiveListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      observer.disconnect();
    };
  }, [hidden]);

  // Smooth trailing logic using requestAnimationFrame
  useEffect(() => {
    const smoothMove = () => {
      const dx = position.x - trailPosition.current.x;
      const dy = position.y - trailPosition.current.y;
      
      // Interpolate coordinates (0.15 controls delay - lower = slower/smoother)
      trailPosition.current.x += dx * 0.15;
      trailPosition.current.y += dy * 0.15;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${trailPosition.current.x}px, ${trailPosition.current.y}px, 0) translate(-50%, -50%)`;
      }

      requestRef.current = requestAnimationFrame(smoothMove);
    };

    requestRef.current = requestAnimationFrame(smoothMove);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [position]);

  // Don't render on non-interactive/touch devices
  const isTouchDevice = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
  if (hidden || isTouchDevice) return null;

  return (
    <>
      {/* Outer Glow Circle */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 w-8 h-8 rounded-full border-2 pointer-events-none z-50 transition-all duration-300 ease-out ${
          hovered
            ? 'bg-cyan-500/10 border-cyan-400 w-14 h-14 scale-110 shadow-[0_0_20px_rgba(6,182,212,0.6)]'
            : 'border-cyan-500/80 shadow-[0_0_10px_rgba(6,182,212,0.3)]'
        }`}
      />
      {/* Inner Dot */}
      <div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-cyan-400 rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate3d(-50%, -50%, 0) scale(${hovered ? 0 : 1})`,
        }}
      />
    </>
  );
}
