import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Briefcase, GraduationCap, Award, Layers, Sparkles } from "lucide-react"
import { personal, skills, experience, education, certifications } from "../data/resume"
import { playUiTone } from "../utils/sound"


//new changes
function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-70px" })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const categoryNames = ["All", ...skills.map((s) => s.category)]

export default function About({ soundEnabled }) {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedSkill, setSelectedSkill] = useState(null)

  const visibleSkillGroups =
    activeCategory === "All"
      ? skills
      : skills.filter((group) => group.category === activeCategory)

  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <FadeIn>
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-accent text-xs sm:text-sm">// 01. about &amp; experience</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-text mt-2">
              Craft, Architecture &amp; Impact
            </h2>
          </div>
          <p className="font-body text-subtle text-sm max-w-md">
            Grounded in production engineering at scale — from responsive interfaces and state architecture to CI/CD and AI-enabled workflows.
          </p>
        </div>
      </FadeIn>

      {/* Asymmetrical Editorial Grid: Bio + Experience */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        {/* Bio Card */}
        <FadeIn delay={0.08} className="lg:col-span-5">
          <div className="glass rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-accent mb-4">
                <Sparkles size={14} />
                <span>// developer.bio</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-text mb-3">
                {personal.name}
              </h3>
              <p className="font-mono text-xs text-accent2 mb-4">
                {personal.role} · {personal.location}
              </p>
              <p className="font-body text-subtle leading-relaxed text-sm sm:text-base mb-6">
                {personal.bio}
              </p>
            </div>

            <div className="pt-4 border-t border-border/70 flex flex-wrap gap-2">
              {skills.map((group) => (
                <span
                  key={group.category}
                  className="text-xs font-mono px-3 py-1 rounded-full bg-surface/80 border border-border text-subtle"
                >
                  {group.category} ({group.items.length})
                </span>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Experience Timeline Card */}
        <FadeIn delay={0.16} className="lg:col-span-7">
          <div className="glass rounded-3xl p-7 sm:p-8 h-full">
            <div className="flex items-center justify-between gap-2 mb-6">
              <div className="flex items-center gap-2">
                <Briefcase size={18} className="text-accent" />
                <span className="font-mono text-xs text-accent">// professional.experience</span>
              </div>
              <span className="font-mono text-xs text-subtle">Timeline</span>
            </div>

            <div className="relative pl-6 border-l border-accent/40 space-y-6">
              {experience.map((exp) => (
                <div key={`${exp.company}-${exp.role}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full bg-accent ring-4 ring-accent/20 absolute -left-[30px] top-1.5"
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-display font-bold text-xl text-text">
                        {exp.role}
                      </h3>
                      <p className="font-mono text-sm text-accent">{exp.company}</p>
                    </div>
                    <span className="font-mono text-xs text-accent2 bg-accent2/10 border border-accent2/30 px-3 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-subtle text-sm font-body leading-relaxed">
                    {exp.highlights.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Interactive Skills Matrix */}
      <FadeIn delay={0.24} className="mb-10">
        <div className="glass rounded-3xl p-7 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Layers size={18} className="text-accent2" />
              <span className="font-mono text-xs text-accent">// technical.skills</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {categoryNames.map((cat) => {
                const active = activeCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      playUiTone(soundEnabled, "tap")
                      setActiveCategory(cat)
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                      active
                        ? "bg-accent text-white shadow-sm shadow-accent/30"
                        : "bg-surface/70 border border-border text-subtle hover:text-text hover:border-accent/50"
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleSkillGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl bg-surface/60 border border-border/80 p-4 hover:border-accent/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-display font-semibold text-sm text-text">
                    {group.category}
                  </h4>
                  <span className="font-mono text-[11px] text-subtle">
                    {group.items.length} skills
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((itemName) => {
                    const isSelected = selectedSkill === itemName
                    return (
                      <motion.button
                        key={itemName}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => {
                          playUiTone(soundEnabled, "tap")
                          setSelectedSkill(isSelected ? null : itemName)
                        }}
                        className={`text-xs font-mono px-2.5 py-1 rounded-lg border transition-colors ${
                          isSelected
                            ? "bg-accent/20 border-accent text-accent"
                            : "bg-bg/60 border-border text-subtle hover:text-text hover:border-accent/50"
                        }`}
                      >
                        {itemName}
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          {selectedSkill && (
            <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-mono text-subtle">
              <span>
                Selected capability: <strong className="text-accent">{selectedSkill}</strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="text-accent2 hover:underline"
              >
                Clear selection
              </button>
            </div>
          )}
        </div>
      </FadeIn>

      {/* Education & Certifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FadeIn delay={0.3}>
          <div className="glass rounded-3xl p-6 flex items-start gap-4 h-full">
            <div className="w-11 h-11 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0">
              <GraduationCap size={18} className="text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="font-mono text-[11px] text-accent block mb-1">// education</span>
              <h3 className="font-display font-bold text-text text-base sm:text-lg leading-snug">
                {education.institution}
              </h3>
              <p className="text-subtle text-sm font-body mt-0.5">{education.degree}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
                <span className="font-mono text-xs text-subtle">{education.period}</span>
                <span className="font-mono text-xs text-accent bg-accent/10 border border-accent/30 px-2.5 py-0.5 rounded-full">
                  GPA {education.gpa}
                </span>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.36}>
          <div className="glass rounded-3xl p-6 h-full">
            <div className="flex items-center gap-2 mb-3">
              <Award size={17} className="text-accent2" />
              <span className="font-mono text-xs text-accent">// certifications</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-2.5 rounded-xl bg-surface/60 border border-border/70 px-3 py-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent2 shrink-0" />
                  <span className="text-xs font-body text-text truncate">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
