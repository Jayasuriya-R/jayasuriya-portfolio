import { motion } from "framer-motion"
import { Sun, Moon, Volume2, VolumeX, Terminal } from "lucide-react"
import { personal } from "../data/resume"
import { playUiTone } from "../utils/sound"

const links = ["home", "about", "projects", "contact"]

export default function DesktopNav({ active, theme, onToggleTheme, soundEnabled, onToggleSound, onOpenDev }) {
  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 hidden md:flex items-center justify-between px-8 lg:px-12 py-3.5 glass"
    >
      <a
        href="#home"
        onClick={() => playUiTone(soundEnabled, "tap")}
        className="font-display font-extrabold text-xl tracking-tight gradient-text"
      >
        {personal.name.split(" ")[0]}
        <span className="text-accent2">.</span>
      </a>

      <nav aria-label="Primary navigation" className="flex items-center gap-7 lg:gap-9">
        {links.map((l) => {
          const isActive = active === l
          return (
            <a
              key={l}
              href={`#${l}`}
              onClick={() => playUiTone(soundEnabled, "tap")}
              className={`relative py-1 font-body text-sm capitalize transition-colors duration-200 ${
                isActive ? "text-text font-medium" : "text-subtle hover:text-text"
              }`}
            >
              {l}
              {isActive && (
                <motion.span
                  layoutId="nav-underline"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-accent to-accent2"
                />
              )}
            </a>
          )
        })}
      </nav>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            playUiTone(soundEnabled, "chime")
            onOpenDev()
          }}
          title="Developer Inspect"
          aria-label="Open developer runtime inspect"
          className="p-2 rounded-full border border-border/80 bg-surface/60 text-subtle hover:text-accent hover:border-accent/60 transition-colors"
        >
          <Terminal size={15} />
        </button>

        <button
          type="button"
          onClick={() => {
            const nextSound = !soundEnabled
            onToggleSound()
            if (nextSound) playUiTone(true, "chime")
          }}
          title={soundEnabled ? "Mute subtle UI sounds" : "Enable subtle UI sounds"}
          aria-label={soundEnabled ? "Mute subtle UI sounds" : "Enable subtle UI sounds"}
          className="p-2 rounded-full border border-border/80 bg-surface/60 text-subtle hover:text-accent hover:border-accent/60 transition-colors"
        >
          {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </button>

        <button
          type="button"
          onClick={() => {
            playUiTone(soundEnabled, "tap")
            onToggleTheme()
          }}
          title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          className="p-2 rounded-full border border-border/80 bg-surface/60 text-subtle hover:text-accent hover:border-accent/60 transition-colors"
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        <a
          href={`mailto:${personal.email}`}
          onClick={() => playUiTone(soundEnabled, "chime")}
          className="text-xs font-mono px-4 py-2 rounded-full bg-accent text-white hover:bg-accent/90 transition-all duration-200 shadow-md shadow-accent/20"
        >
          Hire Me
        </a>
      </div>
    </motion.header>
  )
}
