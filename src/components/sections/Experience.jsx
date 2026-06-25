import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal.js'
import { experience } from '../../data/experience.js'
import GlassCard from '../ui/GlassCard.jsx'

export default function Experience() {
  const { containerVariants, itemVariants } = useScrollReveal()
  const [hoveredIdx, setHoveredIdx] = useState(null)

  return (
    <section
      id="experience"
      className="relative z-10 py-32 flex items-center justify-center bg-radial-crimson"
    >
      <div className="section-wrapper">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-20">
          <p className="eyebrow mb-3">Leadership</p>
          <h2 className="heading-display text-fluid-lg text-gradient font-bold leading-tight">
            Work <span className="text-gradient-crimson">Experience</span>
          </h2>
          <p className="text-ink-secondary text-sm font-light mt-3 max-w-md">
            My responsibilities and achievements as a core administrator at Gravity Innovation Hub.
          </p>
        </div>

        {/* Visual Timeline Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="relative max-w-3xl mx-auto"
        >
          {/* Vertical central spine line */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[1px] bg-white/10 -translate-x-1/2" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {experience.map((job, idx) => {
              const isEven = idx % 2 === 0
              const isHovered = hoveredIdx === idx

              return (
                <motion.div
                  key={job.id}
                  variants={itemVariants}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`
                    relative flex flex-col md:flex-row items-start md:items-center
                    ${isEven ? 'md:flex-row-reverse' : ''}
                  `}
                >
                  
                  {/* Timeline node dot */}
                  <div
                    className={`
                      absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-2 -translate-x-1/2
                      transition-all duration-300 z-10
                      ${isHovered 
                        ? 'bg-crimson border-crimson scale-125 shadow-crimson-sm' 
                        : job.current 
                        ? 'bg-void border-crimson shadow-crimson-sm' 
                        : 'bg-void border-white/30'
                      }
                    `}
                  />

                  {/* Spacer for structural balance */}
                  <div className="hidden md:block w-1/2" />

                  {/* Card Container */}
                  <div className="w-full md:w-[45%] pl-10 md:pl-0">
                    <GlassCard
                      accent={job.current || isHovered}
                      hover={true}
                      className="p-6 border-white/[0.05]"
                      id={`job-card-${job.id}`}
                    >
                      <div className="flex flex-col gap-1 mb-4">
                        <span className="font-mono text-[9px] text-crimson font-medium">
                          {job.period}
                        </span>
                        <h3 className="font-sans text-sm font-semibold text-ink-primary">
                          {job.role}
                        </h3>
                        <p className="font-sans text-xs text-ink-secondary">
                          {job.org}
                        </p>
                      </div>

                      <div className="divider mb-4" />

                      <ul className="space-y-2.5 list-none">
                        {job.points.map((point, pIdx) => (
                          <li
                            key={pIdx}
                            className="font-sans text-xs text-ink-secondary flex items-start gap-2.5 leading-relaxed font-light"
                          >
                            <span className="text-crimson mt-1">•</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </div>

                </motion.div>
              )
            })}
          </div>

        </motion.div>

      </div>
    </section>
  )
}
