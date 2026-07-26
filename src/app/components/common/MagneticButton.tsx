import { motion, useMotionValue, useSpring } from "motion/react";
import type { ReactNode, MouseEvent } from "react";
import { useRef } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  strength?: number;
  as?: "button" | "a";
  href?: string;
  ariaLabel?: string;
}

/** Button that gently follows the cursor, then springs back on leave. */
export function MagneticButton({
  children,
  onClick,
  className = "",
  strength = 0.4,
  as = "button",
  href,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const inner =
    as === "a" ? (
      <a href={href} onClick={onClick} aria-label={ariaLabel} className={className}>
        {children}
      </a>
    ) : (
      <button onClick={onClick} aria-label={ariaLabel} className={className}>
        {children}
      </button>
    );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      className="inline-block"
      whileTap={{ scale: 0.96 }}
    >
      {inner}
    </motion.div>
  );
}
