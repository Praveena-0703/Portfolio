import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal.js'
import { skillGroups } from '../../data/skills.js'
import GlassCard from '../ui/GlassCard.jsx'
import { Tag } from '../ui/Atoms.jsx'

export default function Skills() {
  const { containerVariants, itemVariants } = useScrollReveal()

  return (
    <section
      id="skills"
      className="relative z-10 py-32 flex items-center justify-center bg-radial-crimson"
    >
      <div className="section-wrapper">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <p className="eyebrow mb-3">Expertise</p>
          <h2 className="heading-display text-fluid-lg text-gradient font-bold leading-tight">
            Skills & <span className="text-gradient-crimson">Competencies</span>
          </h2>
          <p className="text-ink-secondary text-sm font-light mt-3 max-w-md">
            A breakdown of my technical capabilities, languages, tools, and professional strengths.
          </p>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={group.label}
              variants={itemVariants}
            >
              <GlassCard
                accent={true}
                hover={true}
                className="p-8 h-full border-white/[0.05] relative group"
              >
                {/* Background ambient glowing node inside the card (visible on hover) */}
                <div
                  className="
                    absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100
                    transition-opacity duration-500 rounded-2xl
                  "
                  style={{
                    background: 'radial-gradient(circle at 10% 20%, rgba(177,18,38,0.06) 0%, transparent 60%)',
                  }}
                />

                <h3 className="font-sans text-sm font-semibold tracking-wider text-ink-primary mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-crimson shadow-crimson-sm" />
                  {group.label}
                </h3>

                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill, idx) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.05, y: -1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    >
                      <Tag className="py-1 px-3 bg-white/[0.03] border-white/[0.06] text-ink-secondary hover:text-ink-primary hover:border-white/20 transition-colors duration-200">
                        {skill}
                      </Tag>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
