import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useSpring, AnimatePresence, useReducedMotion } from "framer-motion"
import { Terminal, Sparkles, X } from "lucide-react"
import { personal, skills, experience, education } from "../data/resume"

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  })

  if (prefersReduced) return null

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-accent via-accent2 to-accent origin-left z-[60] pointer-events-none"
      aria-hidden="true"
    />
  )
}

export function PageLoader({ onDone }) {
  const prefersReduced = useReducedMotion()
  const [visible, setVisible] = useState(!prefersReduced)

  useEffect(() => {
    if (prefersReduced) {
      onDone?.()
      return
    }
    const timer = setTimeout(() => {
      setVisible(false)
      onDone?.()
    }, 680)
    return () => clearTimeout(timer)
  }, [prefersReduced, onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-bg px-6"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl glass">
              <span className="font-display font-extrabold text-2xl gradient-text">JR</span>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-accent animate-ping" />
            </div>
            <div className="font-mono text-xs tracking-widest uppercase text-subtle">
              Initializing Experience
            </div>
            <div className="w-44 h-1 rounded-full bg-border overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.55, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-accent to-accent2"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function CustomCursor() {
  const prefersReduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hoveringInteractive, setHoveringInteractive] = useState(false)
  const [pos, setPos] = useState({ x: -100, y: -100 })

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return
    const isFinePointer = window.matchMedia("(pointer: fine)").matches
    if (!isFinePointer) return
    setEnabled(true)

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      const target = e.target.closest("a, button, [role='button'], input, textarea")
      setHoveringInteractive(Boolean(target))
    }

    const onLeave = () => setPos({ x: -100, y: -100 })

    window.addEventListener("mousemove", onMove, { passive: true })
    document.addEventListener("mouseleave", onLeave)
    return () => {
      window.removeEventListener("mousemove", onMove)
      document.removeEventListener("mouseleave", onLeave)
    }
  }, [prefersReduced])

  if (!enabled) return null

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-7 h-7 rounded-full border border-accent/60 pointer-events-none z-[55] hidden md:block mix-blend-screen"
        animate={{
          x: pos.x - 14,
          y: pos.y - 14,
          scale: hoveringInteractive ? 1.55 : 1,
          opacity: pos.x < 0 ? 0 : 0.85,
        }}
        transition={{ type: "spring", stiffness: 450, damping: 32, mass: 0.4 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-accent2 pointer-events-none z-[55] hidden md:block"
        animate={{
          x: pos.x - 3,
          y: pos.y - 3,
          opacity: pos.x < 0 ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 900, damping: 38, mass: 0.15 }}
      />
    </>
  )
}

export function MagneticButton({ children, className = "", onClick, ...props }) {
  const prefersReduced = useReducedMotion()
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (prefersReduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22
    setOffset({ x: dx, y: dy })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="inline-block"
    >
      <button type="button" onClick={onClick} className={className} {...props}>
        {children}
      </button>
    </motion.div>
  )
}

export function DevEasterEggModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-bg/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 14 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 14 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="glass rounded-3xl max-w-xl w-full p-6 md:p-8 relative border border-accent/30"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close developer inspect modal"
              className="absolute top-4 right-4 p-2 rounded-xl text-subtle hover:text-text hover:bg-surface/80 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-2.5 text-accent font-mono text-xs mb-3">
              <Terminal size={15} />
              <span>// developer.inspect()</span>
              <Sparkles size={14} className="text-accent2" />
            </div>

            <h3 className="font-display font-bold text-xl text-text mb-4">
              {personal.name} — Runtime Profile
            </h3>

            <div className="rounded-2xl bg-bg/80 border border-border p-4 font-mono text-xs text-subtle overflow-x-auto space-y-1.5 leading-relaxed">
              <div><span className="text-accent">const</span> developer = {"{"}</div>
              <div className="pl-4">name: <span className="text-accent2">"{personal.name}"</span>,</div>
              <div className="pl-4">role: <span className="text-accent2">"{personal.role}"</span>,</div>
              <div className="pl-4">location: <span className="text-accent2">"{personal.location}"</span>,</div>
              <div className="pl-4">experience: <span className="text-accent2">"{experience[0]?.company} ({experience[0]?.period})"</span>,</div>
              <div className="pl-4">education: <span className="text-accent2">"{education.institution} — GPA {education.gpa}"</span>,</div>
              <div className="pl-4">skillDomains: <span className="text-text">[{skills.map((s) => `"${s.category}"`).join(", ")}]</span>,</div>
              <div>{"};"}</div>
            </div>

            <p className="text-xs text-subtle mt-4 font-body">
              Tip: Try pressing the Konami code (<span className="font-mono text-accent">↑ ↑ ↓ ↓ ← → ← → B A</span>) or clicking the terminal badge anytime.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
