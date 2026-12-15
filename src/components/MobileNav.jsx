import { motion } from "framer-motion"
import { Home, User, FolderOpen, Mail, Sun, Moon } from "lucide-react"
import { playUiTone } from "../utils/sound"

const links = [
  { id: "home",     icon: Home,       label: "Home"     },
  { id: "about",    icon: User,       label: "About"    },
  { id: "projects", icon: FolderOpen, label: "Projects" },
  { id: "contact",  icon: Mail,       label: "Contact"  },
]

export default function MobileNav({ active, theme, onToggleTheme, soundEnabled }) {
  return (
    <motion.nav
      aria-label="Mobile navigation"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, delay: 0.25 }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden flex items-center gap-1 px-2.5 py-1.5 bg-surface/90 backdrop-blur-xl rounded-2xl border border-border shadow-xl"
    >
      {links.map(({ id, icon: Icon, label }) => {
        const isActive = active === id
        return (
          <motion.a
            key={id}
            href={`#${id}`}
            whileTap={{ scale: 0.92 }}
            onClick={() => playUiTone(soundEnabled, "tap")}
            className={`relative flex flex-col items-center px-3 py-1 rounded-xl transition-colors duration-200 ${
              isActive
                ? "text-accent"
                : "text-subtle hover:text-text"
            }`}
          >
            <Icon size={15} />
            <span className="text-[10px] font-mono mt-0.5">{label}</span>
            {isActive && (
              <motion.div
                layoutId="mobileActiveDot"
                className="w-1 h-1 bg-accent2 rounded-full mt-0.5"
              />
            )}
          </motion.a>
        )
      })}

      <div className="w-[1px] h-6 bg-border mx-0.5" />

      <button
        type="button"
        onClick={() => {
          playUiTone(soundEnabled, "tap")
          onToggleTheme()
        }}
        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        className="p-2 rounded-xl text-subtle hover:text-accent transition-colors"
      >
        {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
      </button>
    </motion.nav>
  )
}
