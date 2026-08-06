import { useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'motion/react';
import imgSkull from '../../imports/image.png';
import imgStag  from '../../imports/image-1.png';

const REVEAL_RADIUS = 55;

export function SkullReveal({ width, height }: { width: string; height: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  const relX   = useMotionValue(0);
  const relY   = useMotionValue(0);
  const radius = useSpring(0, { stiffness: 260, damping: 26 });

  // Reactive mask string — updates every frame as values change
  const maskImage = useMotionTemplate`radial-gradient(circle ${radius}px at ${relX}px ${relY}px, black 100%, transparent 100%)`;

  const onMove = useCallback((e: React.MouseEvent) => {
    const rect = containerRef.current!.getBoundingClientRect();
    relX.set(e.clientX - rect.left);
    relY.set(e.clientY - rect.top);
  }, [relX, relY]);

  const onEnter = useCallback(() => radius.set(REVEAL_RADIUS), [radius]);
  const onLeave = useCallback(() => radius.set(0), [radius]);

  return (
    <div
      ref={containerRef}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{ width, height, position: 'relative', overflow: 'hidden' }}
    >
      {/* Base layer: skull, always visible */}
      <img
        alt="stag skull"
        src={imgSkull}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          objectPosition: 'center top',
          mixBlendMode: 'luminosity',
          pointerEvents: 'none',
        }}
      />

      {/* Reveal layer: stag head, clipped to cursor circle */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#1f1f1f',
          maskImage,
          WebkitMaskImage: maskImage,
        }}
      >
        <img
          alt="stag head"
          src={imgStag}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center top',
            mixBlendMode: 'luminosity',
            pointerEvents: 'none',
          }}
        />
      </motion.div>
    </div>
  );
}
