import React, { useRef, useState, useCallback, useEffect } from "react";

const FloatingDoodle = ({ children, className = "", style = {} }) => {
  const ref = useRef(null);
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const offset = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const lastPos = useRef({ x: 0, y: 0 });
  const lastTime = useRef(0);
  const animFrame = useRef(null);

  const [pos, setPos] = useState({ x: 0, y: 0 });

  // Spring animation back to origin
  const springBack = useCallback(() => {
    const springK = 0.08;
    const damping = 0.82;
    let vx = velocity.current.x;
    let vy = velocity.current.y;
    let cx = offset.current.x;
    let cy = offset.current.y;

    const animate = () => {
      const fx = -springK * cx;
      const fy = -springK * cy;
      vx = (vx + fx) * damping;
      vy = (vy + fy) * damping;
      cx += vx;
      cy += vy;

      offset.current = { x: cx, y: cy };
      setPos({ x: cx, y: cy });

      if (Math.abs(cx) > 0.1 || Math.abs(cy) > 0.1 || Math.abs(vx) > 0.1 || Math.abs(vy) > 0.1) {
        animFrame.current = requestAnimationFrame(animate);
      } else {
        offset.current = { x: 0, y: 0 };
        setPos({ x: 0, y: 0 });
      }
    };
    animFrame.current = requestAnimationFrame(animate);
  }, []);

  const onPointerDown = useCallback((e) => {
    if (animFrame.current) cancelAnimationFrame(animFrame.current);
    isDragging.current = true;
    dragStart.current = { x: e.clientX - offset.current.x, y: e.clientY - offset.current.y };
    lastPos.current = { x: e.clientX, y: e.clientY };
    lastTime.current = performance.now();
    velocity.current = { x: 0, y: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!isDragging.current) return;
    const now = performance.now();
    const dt = now - lastTime.current || 1;
    const nx = e.clientX - dragStart.current.x;
    const ny = e.clientY - dragStart.current.y;

    velocity.current = {
      x: (e.clientX - lastPos.current.x) / dt * 16,
      y: (e.clientY - lastPos.current.y) / dt * 16,
    };
    lastPos.current = { x: e.clientX, y: e.clientY };
    lastTime.current = now;

    offset.current = { x: nx, y: ny };
    setPos({ x: nx, y: ny });
  }, []);

  const onPointerUp = useCallback(() => {
    isDragging.current = false;
    springBack();
  }, [springBack]);

  useEffect(() => {
    return () => {
      if (animFrame.current) cancelAnimationFrame(animFrame.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      aria-hidden="true"
      role="presentation"
      className={`cursor-grab active:cursor-grabbing select-none touch-none ${className}`}
      style={{
        ...style,
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
};

export default FloatingDoodle;
