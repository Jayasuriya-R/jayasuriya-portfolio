import { useState, useRef } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { projects } from "../data/resume"
import ProjectCard from "./ProjectCard"
import { playUiTone } from "../utils/sound"

const categories = ["All", ...new Set(projects.map((p) => p.category))]

export default function Projects({ soundEnabled }) {
  const [filter, setFilter] = useState("All")
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-70px" })

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <span className="font-mono text-accent text-xs sm:text-sm">// 02. projects</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-text mt-2">
            Selected Work
          </h2>
        </div>
        <p className="font-body text-subtle text-sm max-w-md">
          Full-stack platforms, real-time apps, mobile tools, and interactive UI builds. Click any card for full details.
        </p>
      </motion.div>

      {/* Filter pills */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.12 }}
        className="flex flex-wrap items-center justify-between gap-4 mb-10"
      >
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isSelected = filter === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playUiTone(soundEnabled, "tap")
                  setFilter(cat)
                }}
                className={`px-5 py-2 rounded-full text-sm font-body transition-all duration-200 ${
                  isSelected
                    ? "bg-accent text-white shadow-lg shadow-accent/25"
                    : "glass text-subtle hover:text-text hover:border-accent/50"
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <span className="font-mono text-xs text-subtle">
          Showing {filtered.length} of {projects.length} projects
        </span>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.28 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className={filter === "All" && i < 2 ? "md:col-span-1" : ""}
            >
              <ProjectCard
                project={p}
                soundEnabled={soundEnabled}
                featured={filter === "All" && i < 2}
              />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
