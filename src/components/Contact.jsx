import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Copy, Check, ArrowUp } from "lucide-react"
import { personal } from "../data/resume"
import { MagneticButton } from "./MotionPrimitives"
import { playUiTone } from "../utils/sound"

export default function Contact({ soundEnabled }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-70px" })
  const [copiedField, setCopiedField] = useState(null)

  const handleCopy = (label, value) => {
    playUiTone(soundEnabled, "chime")
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {})
    }
    setCopiedField(label)
    setTimeout(() => setCopiedField(null), 1800)
  }

  return (
    <section id="contact" className="py-24 pb-28 md:pb-24 px-6 max-w-5xl mx-auto" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <span className="font-mono text-accent text-xs sm:text-sm">// 03. contact</span>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-text mt-2">
          Let&apos;s Build Something Great
        </h2>
        <p className="text-subtle font-body mt-4 max-w-xl mx-auto text-sm sm:text-base">
          I&apos;m currently open to new opportunities. Whether you have a product idea, a frontend role, or just want to connect — my inbox is open.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.12 }}
        className="glass rounded-3xl p-7 sm:p-10 md:p-12 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          {/* Direct Channels */}
          <div className="space-y-4">
            {[
              {
                icon: Mail,
                label: "Email",
                value: personal.email,
                href: `mailto:${personal.email}`,
                copyable: true,
              },
              {
                icon: Phone,
                label: "Phone",
                value: personal.phone,
                href: `tel:${personal.phone}`,
                copyable: true,
              },
              {
                icon: MapPin,
                label: "Location",
                value: personal.location,
                href: null,
                copyable: false,
              },
            ].map(({ icon: Icon, label, value, href, copyable }) => (
              <div
                key={label}
                className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-surface/60 border border-border/80"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-accent" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-subtle">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        onClick={() => playUiTone(soundEnabled, "tap")}
                        className="font-body text-text text-sm hover:text-accent transition-colors truncate block"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="font-body text-text text-sm truncate">{value}</p>
                    )}
                  </div>
                </div>

                {copyable && (
                  <button
                    type="button"
                    onClick={() => handleCopy(label, value)}
                    aria-label={`Copy ${label}`}
                    title={`Copy ${label}`}
                    className="p-2 rounded-xl border border-border text-subtle hover:text-accent hover:border-accent/60 transition-colors shrink-0"
                  >
                    {copiedField === label ? (
                      <Check size={15} className="text-emerald-400" />
                    ) : (
                      <Copy size={15} />
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Profiles & Primary CTA */}
          <div className="flex flex-col justify-between gap-6">
            <div className="space-y-3">
              {[
                { href: personal.github,    icon: Github,       label: "GitHub",    sub: "@Jayasuriya-R" },
                { href: personal.linkedin,  icon: Linkedin,     label: "LinkedIn",  sub: "jayasuriya-r"  },
                { href: personal.portfolio, icon: ExternalLink, label: "Portfolio", sub: "View Live"     },
              ].map(({ href, icon: Icon, label, sub }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playUiTone(soundEnabled, "tap")}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-surface/60 border border-border/80 hover:border-accent group transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      size={17}
                      className="text-subtle group-hover:text-accent transition-colors"
                    />
                    <div>
                      <p className="text-xs font-mono text-subtle">{label}</p>
                      <p className="text-sm font-body text-text group-hover:text-accent transition-colors">
                        {sub}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-subtle group-hover:text-accent group-hover:translate-x-0.5 transition-all">
                    ↗
                  </span>
                </a>
              ))}
            </div>

            <MagneticButton className="w-full">
              <a
                href={`mailto:${personal.email}`}
                onClick={() => playUiTone(soundEnabled, "chime")}
                className="w-full py-4 px-6 rounded-2xl bg-accent text-white font-body font-medium text-center hover:bg-accent/90 transition-all shadow-lg shadow-accent/25 block"
              >
                Send Me a Message ✉️
              </a>
            </MagneticButton>
          </div>
        </div>
      </motion.div>

      <footer className="mt-14 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-subtle text-xs font-mono">
        <p>
          Built with React + Vite + Tailwind + Framer Motion &nbsp;•&nbsp; {personal.name}
        </p>

        <a
          href="#home"
          onClick={() => playUiTone(soundEnabled, "tap")}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass text-text hover:text-accent transition-colors"
        >
          <ArrowUp size={13} />
          <span>Back to top</span>
        </a>
      </footer>
    </section>
  )
}
