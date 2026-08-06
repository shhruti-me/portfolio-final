import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import Ellipse2 from '../../imports/Ellipse2/index';

export function CustomCursor() {
  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const growing = useMotionValue(0);

  const x = rawX;
  const y = rawY;

  // Map growing 0→1 to scale 0.5→1 (20px→40px using 40px container)
  const scale = useSpring(
    useTransform(growing, [0, 1], [0.5, 1]),
    { stiffness: 350, damping: 26 }
  );

  useEffect(() => {
    const onMove = (e: MouseEvent) => { rawX.set(e.clientX); rawY.set(e.clientY); };

    const clickable = (e: MouseEvent) =>
      !!(e.target as Element).closest(
        'a, button, [role="button"], input, label, select, textarea, [data-cursor-grow]'
      );

    const onOver = (e: MouseEvent) => { if (clickable(e)) growing.set(1); };
    const onOut  = (e: MouseEvent) => { if (clickable(e)) growing.set(0); };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver);
    window.addEventListener('mouseout',  onOut);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mouseout',  onOut);
    };
  }, [rawX, rawY, growing]);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
      style={{
        x,
        y,
        width: 40,
        height: 40,
        translateX: '-20px',
        translateY: '-20px',
        scale,
      }}
    >
      <Ellipse2 />
    </motion.div>
  );
}
