import { useState, useEffect } from "react"
import { MotionConfig } from "framer-motion"
import { useActiveSection } from "./hooks/useActiveSection"
import DesktopNav from "./components/DesktopNav"
import MobileNav from "./components/MobileNav"
import Home from "./components/Home"
import About from "./components/About"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import {
  ScrollProgressBar,
  PageLoader,
  CustomCursor,
  DevEasterEggModal,
} from "./components/MotionPrimitives"

const sections = ["home", "about", "projects", "contact"]
const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
]

export default function App() {
  const active = useActiveSection(sections)
  const [theme, setTheme] = useState("dark")
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [devModalOpen, setDevModalOpen] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
  }, [theme])

  useEffect(() => {
    let index = 0
    const onKeyDown = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      const expected = KONAMI[index].length === 1 ? KONAMI[index].toLowerCase() : KONAMI[index]
      if (key === expected) {
        index += 1
        if (index === KONAMI.length) {
          index = 0
          setDevModalOpen(true)
        }
      } else {
        index = key === KONAMI[0] ? 1 : 0
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"))
  const toggleSound = () => setSoundEnabled((prev) => !prev)

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-bg text-text min-h-screen relative selection:bg-accent/30 selection:text-text">
        <PageLoader />
        <ScrollProgressBar />
        <CustomCursor />
        <div className="noise-overlay" aria-hidden="true" />

        <DesktopNav
          active={active}
          theme={theme}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onOpenDev={() => setDevModalOpen(true)}
        />

        <MobileNav
          active={active}
          theme={theme}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
        />

        <main>
          <Home soundEnabled={soundEnabled} />
          <About soundEnabled={soundEnabled} />
          <Projects soundEnabled={soundEnabled} />
          <Contact soundEnabled={soundEnabled} />
        </main>

        <DevEasterEggModal
          open={devModalOpen}
          onClose={() => setDevModalOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}
