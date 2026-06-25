import { motion } from 'framer-motion'

const MARQUEE_WORDS = [
  'Computer Science Engineer',
  'IoT Architecture',
  'Embedded Systems',
  'Operations & Leadership',
  'Gravity COO',
  'Software Development',
  'Interactive Technologies',
  'Full Stack Design'
]

export default function Marquee() {
  // Multiply list to ensure infinite wrapping overflow
  const repeatedWords = [...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS]

  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full py-4 border-y border-white/[0.05] bg-void/60 backdrop-blur-md overflow-hidden select-none"
    >
      {/* Sliding track wrapper */}
      <div className="flex whitespace-nowrap min-w-full">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            ease: 'linear',
            duration: 26,
            repeat: Infinity,
          }}
          className="flex items-center gap-12 text-xs font-mono font-medium uppercase tracking-[0.2em] text-ink-secondary"
        >
          {repeatedWords.map((word, idx) => (
            <div key={idx} className="flex items-center gap-12">
              <span className="text-ink-secondary hover:text-white transition-colors duration-200">{word}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-crimson shadow-crimson-sm" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
