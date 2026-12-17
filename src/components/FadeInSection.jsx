import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const createVariants = (direction, distance)=> {
  const directionOffset = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
  };

  return {
    hidden: {
      opacity: 0,
      ...directionOffset[direction],
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
    },
  };
};

const defaultTransition = {
  type: "spring",
  damping: 20,
  stiffness: 100
};

export const FadeInSection = memo(({ 
  children,
  delay = 0,
  duration = 0.6,
  direction = 'up',
  distance = 20,
  threshold = 0.1,
  once = true,
  className = '',
  ...motionProps
}) => {
  const [ref, inView] = useInView({
    triggerOnce: once,
    threshold,
  });

  const variants = React.useMemo(
    () => createVariants(direction, distance),
    [direction, distance]
  );

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{
        ...defaultTransition,
        duration,
        delay,
      }}
      className={className}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
});

FadeInSection.displayName = 'FadeInSection';

// Presets for common animation configurations
export const fadeInPresets = {
  fast: { duration: 0.3, distance: 10 },
  slow: { duration: 0.9, distance: 30 },
  subtle: { duration: 0.6, distance: 10 },
  dramatic: { duration: 0.8, distance: 40 },
}; 