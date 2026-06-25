/**
 * useScrollReveal — returns Framer Motion variants for scroll-triggered entrance.
 * Usage:
 *   const { containerVariants, itemVariants } = useScrollReveal()
 *   <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
 *     <motion.div variants={itemVariants}>...</motion.div>
 *   </motion.div>
 */
export function useScrollReveal(options = {}) {
  const {
    staggerChildren = 0.1,
    delayChildren = 0,
    yOffset = 28,
    duration = 0.55,
  } = options

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: yOffset },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  }

  const fadeVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { duration, ease: 'easeOut' },
    },
  }

  return { containerVariants, itemVariants, fadeVariants }
}
