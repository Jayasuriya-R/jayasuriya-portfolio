import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowDown, Github, Linkedin, ExternalLink, Sparkles, Layers, Cpu } from "lucide-react"
import { personal } from "../data/resume"
import { MagneticButton } from "./MotionPrimitives"
import { playUiTone } from "../utils/sound"

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Home({ soundEnabled }) {
  const prefersReduced = useReducedMotion()
  const [spot, setSpot] = useState({ x: 50, y: 45 })

  const handlePointerMove = (e) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setSpot({ x, y })
  }

  return (
    <section
      id="home"
      onMouseMove={handlePointerMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24 pb-24 architectural-grid"
    >
      {/* Interactive cursor-following ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(620px circle at ${spot.x}% ${spot.y}%, rgb(var(--color-accent) / 0.14), transparent 65%)`,
        }}
      />

      {/* Atmospheric gradient orbs */}
      <div
        aria-hidden="true"
        className="absolute top-20 left-[12%] w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-20 right-[12%] w-72 h-72 bg-accent2/10 rounded-full blur-3xl animate-float pointer-events-none"
        style={{ animationDelay: "2.2s" }}
      />

      {/* Floating technical badges on wide viewports */}
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? {} : { y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden xl:flex items-center gap-2 px-3.5 py-2 rounded-2xl glass text-xs font-mono text-subtle absolute top-32 left-14 select-none"
      >
        <Layers size={14} className="text-accent" />
        <span>React · TypeScript · Redux</span>
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? {} : { y: [0, 9, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="hidden xl:flex items-center gap-2 px-3.5 py-2 rounded-2xl glass text-xs font-mono text-subtle absolute bottom-32 right-14 select-none"
      >
        <Cpu size={14} className="text-accent2" />
        <span>UI Perf · A11y · AI Integrations</span>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-5xl mx-auto text-center"
      >
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-border bg-surface/70 backdrop-blur-md text-subtle text-xs font-mono mb-7"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{personal.availability || "Available for new opportunities"}</span>
          <Sparkles size={12} className="text-accent" />
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.03] tracking-tight mb-6"
        >
          <span className="text-text block sm:inline">Hi, I&apos;m </span>
          <span className="gradient-text">{personal.name}</span>
          <span className="block text-2xl sm:text-4xl md:text-5xl font-bold text-subtle mt-3 tracking-normal">
            {personal.role}
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="text-subtle font-body text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-4"
        >
          {personal.tagline}
        </motion.p>

        <motion.p
          variants={item}
          className="text-subtle/90 font-body text-sm sm:text-base max-w-3xl mx-auto leading-relaxed mb-10"
        >
          {personal.bio}
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-center gap-4 mb-10"
        >
          <MagneticButton>
            <a
              href="#projects"
              onClick={() => playUiTone(soundEnabled, "chime")}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-accent text-white font-body font-medium hover:bg-accent/90 transition-all duration-200 shadow-lg shadow-accent/25"
            >
              View My Work
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href="#contact"
              onClick={() => playUiTone(soundEnabled, "tap")}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full glass text-text font-body font-medium hover:border-accent/60 hover:text-accent transition-all duration-200"
            >
              Get In Touch
            </a>
          </MagneticButton>
        </motion.div>

        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-center gap-6 mb-14"
        >
          {[
            { href: personal.github,    icon: Github,       label: "GitHub"    },
            { href: personal.linkedin,  icon: Linkedin,     label: "LinkedIn"  },
            { href: personal.portfolio, icon: ExternalLink, label: "Portfolio" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playUiTone(soundEnabled, "tap")}
              className="inline-flex items-center gap-2 text-subtle hover:text-accent transition-colors text-sm font-body group"
            >
              <Icon size={16} className="group-hover:-translate-y-0.5 transition-transform" />
              <span>{label}</span>
            </a>
          ))}
        </motion.div>

        {/* Preserved metrics row */}
        <motion.div
          variants={item}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {personal.metrics.map(({ value, label }) => (
            <div
              key={label}
              className="glass rounded-2xl p-4 sm:p-5 text-center hover:border-accent/40 transition-colors"
            >
              <div className="font-display font-extrabold text-2xl sm:text-3xl gradient-text">
                {value}
              </div>
              <div className="text-subtle text-xs sm:text-sm font-body mt-1">
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="hidden sm:flex flex-col items-center gap-1 absolute bottom-7 left-1/2 -translate-x-1/2 text-subtle hover:text-accent transition-colors"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <ArrowDown size={18} className="animate-bounce" />
      </motion.a>
    </section>
  )
}
