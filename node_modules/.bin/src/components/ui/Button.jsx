import { motion } from 'framer-motion'

/**
 * Button — primary (crimson fill) or ghost (outlined)
 * Can render as <a> by passing href, or <button> by default.
 */
export default function Button({
  children,
  variant = 'primary',  // 'primary' | 'ghost'
  href,
  target,
  onClick,
  className = '',
  ...rest
}) {
  const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-ghost'

  const Tag = href ? motion.a : motion.button

  return (
    <Tag
      href={href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      onClick={onClick}
      className={`${baseClass} ${className}`}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
