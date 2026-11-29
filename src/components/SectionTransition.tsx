import { ReactNode } from 'react';
import { motion } from 'motion/react';

export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SectionTransitionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SectionTransition({
  children,
  className,
  delay = 0,
}: SectionTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, delay, ease: CINEMATIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
