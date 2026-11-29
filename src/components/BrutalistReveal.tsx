import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface BrutalistRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function BrutalistReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: BrutalistRevealProps) {
  const transition = {
    duration: 0.55,
    delay,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  return (
    <div className={`overflow-hidden ${className}`}>
      {immediate ? (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          transition={transition}
        >
          {children}
        </motion.div>
      ) : (
        <motion.div
          initial={{ y: '100%' }}
          whileInView={{ y: '0%' }}
          viewport={{ once: true, amount: 'some' }}
          transition={transition}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
