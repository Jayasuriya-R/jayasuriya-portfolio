import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Github, ExternalLink, X, ArrowUpRight, Layers } from "lucide-react"
import { playUiTone } from "../utils/sound"

export default function ProjectCard({ project, soundEnabled = false, featured = false }) {
  const [open, setOpen] = useState(false)
  const accentColor = project.color || "#6c63ff"

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <>
      <motion.article
        layout
        whileHover={{ y: -5 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => {
          playUiTone(soundEnabled, "tap")
          setOpen(true)
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            playUiTone(soundEnabled, "tap")
            setOpen(true)
          }
        }}
        className={`glass rounded-3xl p-6 sm:p-7 cursor-pointer group relative overflow-hidden flex flex-col justify-between transition-colors hover:border-accent/50 ${
          featured ? "h-full" : ""
        }`}
      >
        {/* Atmospheric top gradient & accent bar */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-1 opacity-85"
          style={{ background: `linear-gradient(90deg, ${accentColor}, transparent)` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 w-36 h-36 rounded-full blur-2xl opacity-15 group-hover:opacity-30 transition-opacity duration-300"
          style={{ background: accentColor }}
        />

        <div>
          <div className="flex items-start justify-between gap-3 mb-5">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center border"
              style={{
                backgroundColor: `${accentColor}18`,
                borderColor: `${accentColor}40`,
              }}
            >
              <span
                className="text-xl font-display font-extrabold"
                style={{ color: accentColor }}
              >
                {project.title[0]}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-surface/80 border border-border text-subtle">
                {project.category}
              </span>
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-subtle group-hover:text-accent group-hover:border-accent/60 transition-colors"
              >
                <ArrowUpRight size={15} />
              </span>
            </div>
          </div>

          <h3 className="font-display font-bold text-text text-xl mb-1.5 group-hover:text-accent transition-colors">
            {project.title}
          </h3>

          {project.subtitle && (
            <p className="font-mono text-xs text-accent2/90 mb-3 leading-relaxed">
              {project.subtitle}
            </p>
          )}

          <p className="text-subtle text-sm font-body leading-relaxed line-clamp-3 mb-5">
            {project.description}
          </p>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {Array.isArray(project.tags) &&
              project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono px-2.5 py-1 rounded-lg bg-surface/80 border border-border/80 text-subtle"
                >
                  {tag}
                </span>
              ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-border/60 text-xs font-mono text-subtle">
            <span className="inline-flex items-center gap-1.5">
              <Layers size={13} style={{ color: accentColor }} />
              <span>Case details</span>
            </span>
            <span className="group-hover:translate-x-0.5 transition-transform text-text">
              Inspect →
            </span>
          </div>
        </div>
      </motion.article>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-bg/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[88vh] overflow-y-auto relative border border-accent/30"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close project details"
                className="absolute top-4 right-4 p-2 rounded-xl text-subtle hover:text-text hover:bg-surface/80 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center border"
                  style={{
                    backgroundColor: `${accentColor}18`,
                    borderColor: `${accentColor}40`,
                  }}
                >
                  <span
                    className="text-2xl font-display font-extrabold"
                    style={{ color: accentColor }}
                  >
                    {project.title[0]}
                  </span>
                </div>
                <div>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-surface/80 border border-border text-subtle">
                    {project.category}
                  </span>
                  <h3 className="font-display font-bold text-text text-2xl mt-1">
                    {project.title}
                  </h3>
                </div>
              </div>

              {project.subtitle && (
                <p
                  className="font-mono text-xs sm:text-sm mb-4 leading-relaxed"
                  style={{ color: accentColor }}
                >
                  {project.subtitle}
                </p>
              )}

              <p className="text-subtle font-body text-sm sm:text-base leading-relaxed mb-6 whitespace-pre-line">
                {project.longDescription || project.description}
              </p>

              {Array.isArray(project.tags) && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-7">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-3 py-1 rounded-full bg-surface/80 border border-border text-subtle"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playUiTone(soundEnabled, "tap")}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-surface/70 text-text text-sm font-body hover:border-accent hover:text-accent transition-all"
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playUiTone(soundEnabled, "chime")}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-white text-sm font-body font-medium transition-all shadow-md"
                    style={{ backgroundColor: accentColor }}
                  >
                    <ExternalLink size={16} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
