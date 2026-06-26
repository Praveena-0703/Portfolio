import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../../data/projects.js'
import GlassCard from '../ui/GlassCard.jsx'
import Button from '../ui/Button.jsx'
import { Tag, Badge } from '../ui/Atoms.jsx'

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)
  const [isMobile, setIsMobile] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [activeCardIdx, setActiveCardIdx] = useState(0)

  // Drag swipe variables
  const dragStartX = useRef(0)
  const isDragging = useRef(false)

  // Screen width detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Auto-scroll loop (keeps rotating on hover)
  useEffect(() => {
    if (isMobile || activeProject) return

    const interval = setInterval(() => {
      if (!isDragging.current) {
        setActiveCardIdx((prev) => (prev + 1) % projects.length)
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [isMobile, activeProject])

  // Keyboard navigation listener (ArrowLeft, ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeProject) return // Disable carousel scroll when modal is open

      if (e.key === 'ArrowLeft') {
        rotateLeft()
      } else if (e.key === 'ArrowRight') {
        rotateRight()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeProject])

  // Click Escape to close details
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Navigation handlers
  const rotateLeft = () => {
    setActiveCardIdx((prev) => (prev === 0 ? projects.length - 1 : prev - 1))
  }

  const rotateRight = () => {
    setActiveCardIdx((prev) => (prev + 1) % projects.length)
  }

  // Pointer drag gestures
  const handlePointerDown = (e) => {
    isDragging.current = true
    dragStartX.current = e.clientX
  }

  const handlePointerUp = (e) => {
    if (!isDragging.current) return
    isDragging.current = false
    const deltaX = e.clientX - dragStartX.current

    // Trigger slide shift if drag exceeds 50px threshold
    if (deltaX > 50) {
      rotateLeft()
    } else if (deltaX < -50) {
      rotateRight()
    }
  }

  return (
    <section
      id="projects"
      className="relative z-10 py-32 flex flex-col items-center justify-center bg-transparent min-h-screen overflow-hidden"
    >
      <div className="section-wrapper relative w-full flex flex-col items-center">
        
        {/* Section Header with generous margin-bottom to completely isolate heading from 3D layer */}
        <div className="flex flex-col items-center text-center px-4 mb-28 select-none">
          <p className="eyebrow mb-3">Portfolio</p>
          <h2 className="heading-display text-fluid-lg text-gradient font-bold leading-tight">
            Featured <span className="text-gradient-crimson">Projects</span>
          </h2>
          <p className="text-ink-secondary text-sm font-light mt-3 max-w-md">
            Use the Left/Right Arrow keys or swipe/drag cards to explore. Click cards for specifications.
          </p>
        </div>

        {/* ─── Projects Display ─── */}
        {isMobile ? (
          /* Mobile swipe track */
          <div className="w-full flex gap-6 overflow-x-auto pb-8 scroll-smooth px-4 snap-x">
            {projects.map((project, idx) => (
              <div
                key={project.id}
                className="min-w-[285px] w-[80vw] max-w-[340px] snap-center flex-shrink-0"
              >
                <GlassCard
                  accent={true}
                  hover={false}
                  className="p-5 flex flex-col justify-between h-[450px]"
                >
                  <div>
                    {/* Image Area */}
                    <div className="w-full h-44 rounded-xl overflow-hidden mb-4 bg-void/50 border border-white/[0.05] relative">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-void to-crimson/5">
                          <span className="font-mono text-2xs text-crimson/60 select-none"># RETRO GAME</span>
                          <span className="font-sans text-xs font-semibold text-ink-secondary">{project.title}</span>
                        </div>
                      )}
                    </div>
                    <Badge className="mb-2.5">
                      {project.subtitle}
                    </Badge>
                    <h3 className="font-sans text-base font-semibold text-ink-primary mb-2">
                      {project.title}
                    </h3>
                    <p className="text-ink-secondary text-xs line-clamp-3 font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/[0.05]">
                    <Button
                      onClick={() => setActiveProject(project)}
                      variant="primary"
                      className="w-full justify-center py-2"
                      id={`btn-open-mobile-${project.id}`}
                    >
                      View Specs
                    </Button>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        ) : (
          /* Desktop Cinematic Widescreen 3D Cover Flow */
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative w-full max-w-6xl h-[470px] flex flex-col items-center justify-end overflow-visible select-none mt-4"
          >
            {/* 3D Track Container */}
            <div
              className="relative w-full h-[400px] flex items-center justify-center overflow-visible"
              style={{
                perspective: 1000,
                transformStyle: 'preserve-3d',
              }}
            >
              {projects.map((project, idx) => {
                // Calculate relative wrapping index distance
                let distance = idx - activeCardIdx
                if (distance < -projects.length / 2) distance += projects.length
                if (distance > projects.length / 2) distance -= projects.length

                const isCenter = distance === 0
                const isLeft = distance < 0
                const isRight = distance > 0

                // Layout math for cover-flow spacing
                const xOffset = isCenter ? 0 : distance * 240 + (isLeft ? -40 : 40)
                const zOffset = isCenter ? 60 : -140
                const rotationY = isCenter ? 0 : isLeft ? 38 : -38
                const scale = isCenter ? 1.05 : 0.86
                const opacity = isCenter ? 1 : Math.abs(distance) > 1 ? 0.35 : 0.72
                const zIndex = 10 - Math.abs(distance)

                return (
                  <motion.div
                    key={project.id}
                    className="absolute w-[310px] h-[400px]"
                    style={{
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden',
                      zIndex: zIndex,
                    }}
                    animate={{
                      x: xOffset,
                      z: zOffset,
                      rotateY: rotationY,
                      scale: scale,
                      opacity: opacity,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 110,
                      damping: 22,
                    }}
                  >
                    <GlassCard
                      accent={isCenter}
                      hover={false}
                      className={`
                        w-full h-full p-6 flex flex-col justify-between border-white/[0.06] relative group overflow-hidden
                        ${isCenter ? 'shadow-crimson-glow cursor-pointer' : 'shadow-deep pointer-events-none'}
                      `}
                      data-cursor={isCenter ? 'project' : undefined}
                      onClick={() => isCenter && setActiveProject(project)}
                    >
                      {/* Dark lighting shadow overlay (fades on center) */}
                      <div
                        className={`
                          absolute inset-0 z-20 pointer-events-none bg-void/50 transition-opacity duration-300
                          ${isCenter ? 'opacity-0' : 'opacity-100'}
                        `}
                      />

                      {/* Glossy reflection highlight sheen */}
                      <div
                        className="
                          absolute inset-0 pointer-events-none z-10 opacity-[0.02] bg-gradient-to-tr from-transparent via-white to-transparent
                          group-hover:opacity-[0.06] transition-opacity duration-500
                        "
                      />

                      <div>
                        {/* Image Frame */}
                        <div className="w-full h-[160px] rounded-xl overflow-hidden mb-4 bg-void/50 border border-white/[0.05] relative pointer-events-none">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-void to-crimson/5">
                              <span className="font-mono text-2xs text-crimson/60 select-none"># RETRO GAME</span>
                              <span className="font-sans text-xs font-semibold text-ink-secondary">{project.title}</span>
                            </div>
                          )}
                        </div>

                        <div className="font-mono text-[9px] uppercase tracking-wider text-crimson mb-1.5">
                          {project.subtitle}
                        </div>
                        <h3 className="font-sans text-base font-semibold text-ink-primary mb-2">
                          {project.title}
                        </h3>
                        <p className="text-ink-secondary text-xs line-clamp-4 leading-relaxed font-light">
                          {project.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/[0.05] flex justify-between items-center">
                        <span className="font-mono text-2xs text-ink-muted">0{idx + 1} / 0{projects.length}</span>
                        <span className="font-mono text-2xs text-crimson tracking-wider uppercase">
                          {isCenter ? 'View Specifications →' : ''}
                        </span>
                      </div>
                    </GlassCard>
                  </motion.div>
                )
              })}
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center gap-6 mt-8 z-20">
              <button
                onClick={rotateLeft}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-ink-secondary hover:text-ink-primary hover:border-white/20 transition-all clickable"
                aria-label="Rotate left"
                id="btn-rotate-left"
              >
                ←
              </button>
              <div className="flex gap-2">
                {projects.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveCardIdx(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === activeCardIdx ? 'w-5 bg-crimson shadow-crimson-sm' : 'bg-white/10'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                    id={`btn-dot-nav-${idx}`}
                  />
                ))}
              </div>
              <button
                onClick={rotateRight}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-ink-secondary hover:text-ink-primary hover:border-white/20 transition-all clickable"
                aria-label="Rotate right"
                id="btn-rotate-right"
              >
                →
              </button>
            </div>

          </div>
        )}

      </div>

      {/* ─── Expandable Details Modal ─── */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void/90 backdrop-blur-md overflow-y-auto"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="
                relative w-full max-w-4xl rounded-2xl p-6 md:p-8
                bg-white/[0.03] border border-white/[0.08] shadow-deep
                max-h-[90vh] overflow-y-auto cursor-default
              "
              onClick={(e) => e.stopPropagation()}
            >
              
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-ink-secondary hover:text-ink-primary transition-all clickable"
                aria-label="Close details"
                id="btn-modal-close"
              >
                ✕
              </button>

              <div>
                <span className="font-mono text-2xs uppercase tracking-[0.2em] text-crimson">
                  System Specifications
                </span>
                <h3 className="heading-display text-2xl md:text-3xl font-semibold text-gradient mt-1 mb-2">
                  {activeProject.title}
                </h3>
                <p className="font-sans text-xs text-ink-secondary mb-6 font-light max-w-xl leading-relaxed">
                  {activeProject.description}
                </p>
{activeProject.title === "NeuroFit" && (
  <div className="mb-6">
    <a
      href="http://52.65.212.2/dashboard"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Button variant="primary">
        Live Dashboard
      </Button>
    </a>
  </div>
)}
                {/* Playable Game if Tic-Tac-Toe */}
                {activeProject.id === 'tic-tac-toe' ? (
                  <div className="w-full flex flex-col items-center justify-center p-6 mb-8 rounded-xl bg-white/[0.02] border border-white/[0.06] shadow-deep">
                    <TicTacToeGame />
                  </div>
                ) : (
                  activeProject.image && (
                    <div className="w-full h-[220px] md:h-[350px] rounded-xl overflow-hidden mb-8 border border-white/[0.06] shadow-deep">
                      <img
                        src={activeProject.image}
                        alt={activeProject.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )
                )}

                {/* Specs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left border-t border-white/[0.06] pt-8">
                  
                  <div className="md:col-span-2">
                    <h4 className="font-mono text-2xs tracking-widest text-crimson uppercase mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-crimson" />
                      System Workflow
                    </h4>
                    <div className="space-y-4">
                      {activeProject.details.workflow.map((item, idx) => (
                        <div key={idx} className="flex gap-4 items-start">
                          <span className="font-mono text-xs text-ink-muted">0{idx + 1}</span>
                          <div>
                            <h5 className="font-sans text-xs font-semibold text-ink-primary">{item.step}</h5>
                            <p className="font-sans text-2xs text-ink-secondary mt-0.5 leading-relaxed font-light">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-6">
                    
                    <div>
                      <h4 className="font-mono text-2xs tracking-widest text-crimson uppercase mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-crimson" />
                        Key Outcomes
                      </h4>
                      <ul className="space-y-2 list-none">
                        {activeProject.details.benefits.map((benefit, idx) => (
                          <li key={idx} className="font-sans text-2xs text-ink-secondary flex items-start gap-2 leading-relaxed font-light">
                            <span className="text-crimson mt-0.5">•</span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-mono text-2xs tracking-widest text-crimson uppercase mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-crimson" />
                        Components & Stack
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProject.tags.map((tag) => (
                          <Tag key={tag} className="bg-white/5 border-white/10 text-2xs py-0.5 px-2">
                            {tag}
                          </Tag>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

// ─── Playable Tic-Tac-Toe Game Component ───
function TicTacToeGame() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [playerTurn, setPlayerTurn] = useState(true) 
  const [winner, setWinner] = useState(null) 
  const [scores, setScores] = useState({ player: 0, ai: 0, ties: 0 })
  const [isThinking, setIsThinking] = useState(false)

  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ]

  const checkWinner = (squares) => {
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i]
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    if (squares.every((s) => s !== null)) return 'TIE'
    return null
  }

  const handleCellClick = (idx) => {
    if (board[idx] || winner || !playerTurn || isThinking) return

    const newBoard = [...board]
    newBoard[idx] = 'X'
    setBoard(newBoard)

    const result = checkWinner(newBoard)
    if (result) {
      handleGameEnd(result)
      return
    }

    setPlayerTurn(false)
    setIsThinking(true)
    
    setTimeout(() => {
      const aiBoard = [...newBoard]
      const bestMove = getAiMove(aiBoard)
      
      if (bestMove !== -1) {
        aiBoard[bestMove] = 'O'
        setBoard(aiBoard)
        
        const postAiResult = checkWinner(aiBoard)
        if (postAiResult) {
          handleGameEnd(postAiResult)
        } else {
          setPlayerTurn(true)
        }
      }
      setIsThinking(false)
    }, 600)
  }

  const getAiMove = (squares) => {
    const emptyIndices = squares
      .map((val, idx) => (val === null ? idx : null))
      .filter((val) => val !== null)
      
    if (emptyIndices.length === 0) return -1

    for (let i = 0; i < emptyIndices.length; i++) {
      const test = [...squares]
      test[emptyIndices[i]] = 'O'
      if (checkWinner(test) === 'O') return emptyIndices[i]
    }

    for (let i = 0; i < emptyIndices.length; i++) {
      const test = [...squares]
      test[emptyIndices[i]] = 'X'
      if (checkWinner(test) === 'X') return emptyIndices[i]
    }

    if (emptyIndices.includes(4)) return 4

    return emptyIndices[Math.floor(Math.random() * emptyIndices.length)]
  }

  const handleGameEnd = (result) => {
    setWinner(result)
    if (result === 'X') {
      setScores((prev) => ({ ...prev, player: prev.player + 1 }))
    } else if (result === 'O') {
      setScores((prev) => ({ ...prev, ai: prev.ai + 1 }))
    } else {
      setScores((prev) => ({ ...prev, ties: prev.ties + 1 }))
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setWinner(null)
    setPlayerTurn(true)
    setIsThinking(false)
  }

  return (
    <div className="flex flex-col items-center w-full max-w-[320px]">
      
      <div className="flex justify-between w-full mb-4 px-2 py-1.5 rounded-lg bg-white/5 border border-white/[0.04]">
        <div className="text-center flex-1">
          <p className="text-[9px] font-mono text-ink-muted uppercase">Player (X)</p>
          <p className="text-sm font-semibold text-ink-primary mt-0.5">{scores.player}</p>
        </div>
        <div className="w-[1px] bg-white/10 self-stretch" />
        <div className="text-center flex-1">
          <p className="text-[9px] font-mono text-ink-muted uppercase">Draws</p>
          <p className="text-sm font-semibold text-ink-primary mt-0.5">{scores.ties}</p>
        </div>
        <div className="w-[1px] bg-white/10 self-stretch" />
        <div className="text-center flex-1">
          <p className="text-[9px] font-mono text-ink-muted uppercase">AI (O)</p>
          <p className="text-sm font-semibold text-crimson mt-0.5">{scores.ai}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 w-full aspect-square mb-5">
        {board.map((cell, idx) => (
          <button
            key={idx}
            onClick={() => handleCellClick(idx)}
            className={`
              rounded-xl border flex items-center justify-center text-xl font-display font-semibold transition-all duration-150 clickable
              ${cell === 'X' ? 'bg-white/5 border-white/10 text-ink-primary' : ''}
              ${cell === 'O' ? 'bg-crimson/5 border-crimson/15 text-crimson' : ''}
              ${!cell ? 'bg-void/40 border-white/[0.06] hover:bg-white/[0.03] hover:border-white/15' : ''}
            `}
            style={{ minHeight: '80px' }}
            aria-label={`Cell ${idx + 1}`}
            id={`ttt-cell-${idx}`}
          >
            {cell}
          </button>
        ))}
      </div>

      <div className="mb-4 text-xs font-mono">
        {isThinking && <span className="text-crimson animate-pulse">AI is contemplating...</span>}
        {!isThinking && !winner && playerTurn && <span className="text-ink-secondary">Your Turn (X)</span>}
        {!isThinking && !winner && !playerTurn && <span className="text-ink-muted">Opponent's Turn</span>}
        {winner === 'X' && <span className="text-emerald-500 font-semibold">Victory! You Won</span>}
        {winner === 'O' && <span className="text-crimson font-semibold">Defeat! AI Won</span>}
        {winner === 'TIE' && <span className="text-ink-secondary font-semibold">Draw Match</span>}
      </div>

      <button
        onClick={resetGame}
        className="w-full py-2.5 rounded-lg bg-crimson hover:bg-crimson-light text-white font-sans text-xs font-medium tracking-wide uppercase transition-all shadow-crimson-sm clickable"
        id="btn-ttt-reset"
      >
        Play Again
      </button>

    </div>
  )
}
