import { motion } from 'framer-motion'

/**
 * GlassCard — reusable glassmorphism container
 * @param {string}  className   — extra Tailwind classes
 * @param {boolean} accent      — adds crimson hover glow
 * @param {boolean} hover       — enables hover lift animation
 * @param {object}  motionProps — extra framer-motion props
 */
export default function GlassCard({
  children,
  className = '',
  accent = false,
  hover = true,
  motionProps = {},
  ...rest
}) {
  return (
    <motion.div
      className={[
        'glass-card',
        accent ? 'glass-card-accent' : '',
        className,
      ].join(' ')}
      whileHover={hover ? { y: -3 } : undefined}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      {...motionProps}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
