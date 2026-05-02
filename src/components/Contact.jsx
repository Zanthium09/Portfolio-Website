import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

const easing = [0.22, 1, 0.36, 1]

const links = [
  {
    label: 'rushabhpatwatkar@gmail.com',
    href: 'mailto:rushabhpatwatkar@gmail.com',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" />
      </svg>
    )
  },
  {
    label: 'linkedin.com/in/rushabh-patwatkar',
    href: 'https://www.linkedin.com/in/rushabh-patwatkar-24186928b/',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5V9h3v10zM6.5 7.7A1.7 1.7 0 1 1 6.5 4.3a1.7 1.7 0 0 1 0 3.4zM19 19h-3v-5.4c0-1.3 0-2.9-1.8-2.9-1.8 0-2 1.4-2 2.8V19h-3V9h2.9v1.4h.04A3.2 3.2 0 0 1 14.9 8.7c3 0 3.6 2 3.6 4.6V19z" /></svg>
    )
  },
  {
    label: 'github.com/Zanthium09',
    href: 'https://github.com/Zanthium09',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.4-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" /></svg>
    )
  }
]

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    const onComplete = () => setOpened(true)
    window.addEventListener('experience:complete', onComplete)
    return () => window.removeEventListener('experience:complete', onComplete)
  }, [])

  // Auto-open if user lands directly on contact (skipping experience)
  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setOpened(true), 350)
      return () => clearTimeout(t)
    }
  }, [inView])

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6 lg:px-12 overflow-hidden">
      {/* Curtain reveal — sweeps away when opened */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            key="curtain"
            initial={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 1.1, ease: [0.83, 0, 0.17, 1] }}
            className="absolute inset-0 z-20 pointer-events-none origin-top"
            style={{ background: 'linear-gradient(180deg, #050608 0%, #06080C 60%, transparent 100%)' }}
          />
        )}
      </AnimatePresence>

      {/* Reveal sweep line */}
      <AnimatePresence>
        {opened && (
          <motion.div
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: [1, 1, 0] }}
            transition={{ duration: 1.4, ease: easing, times: [0, 0.7, 1] }}
            className="absolute top-0 left-0 right-0 h-px origin-left z-10"
            style={{ background: 'linear-gradient(90deg, transparent, #38BDF8 30%, #F59E0B 70%, transparent)' }}
          />
        )}
      </AnimatePresence>

      <div className="divider-glow mb-32 max-w-5xl mx-auto" />

      <motion.div
        initial={{ y: 60, opacity: 0, filter: 'blur(20px)' }}
        animate={opened ? { y: 0, opacity: 1, filter: 'blur(0px)' } : { y: 60, opacity: 0, filter: 'blur(20px)' }}
        transition={{ duration: 1.1, ease: easing, delay: 0.1 }}
        className="max-w-5xl mx-auto relative text-center"
      >
        <motion.span
          initial={{ scale: 0.5, opacity: 0 }}
          animate={opened ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1.4, ease: easing }}
          className="absolute -top-20 left-1/2 -translate-x-1/2 giant-num"
        >06</motion.span>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={opened ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: easing, delay: 0.2 }}
          className="relative z-10"
        >
          <div className="section-tag mb-4">// next chapter</div>
          <h2 className="heading-xl mb-6">
            Let's Build <span className="text-primary">Something</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto mb-14">
            Open to internships, collaborations, and interesting problems.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={opened ? 'show' : 'hidden'}
          variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } } }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16 relative z-10"
        >
          {links.map((l) => (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              variants={{
                hidden: { y: 30, opacity: 0 },
                show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: easing } }
              }}
              whileHover={{ y: -4 }}
              className="glass rounded-xl px-5 py-4 flex items-center gap-3 text-sm sm:text-base text-text glow-border transition-all"
              data-cursor-hover
            >
              <span className="text-primary">{l.icon}</span>
              <span className="font-mono">{l.label}</span>
            </motion.a>
          ))}
        </motion.div>

        <motion.a
          href="mailto:rushabhpatwatkar@gmail.com"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={opened ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.9, ease: easing }}
          className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-primary text-bg font-display font-bold text-lg sm:text-xl relative overflow-hidden group"
          style={{ boxShadow: '0 0 60px rgba(56, 189, 248, 0.4)' }}
          data-cursor-hover
          whileHover={{ scale: 1.06 }}
        >
          <motion.span
            className="absolute inset-0 bg-secondary"
            initial={{ x: '-100%' }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.5, ease: easing }}
          />
          <span className="relative z-10">Get In Touch</span>
          <span className="relative z-10">→</span>
        </motion.a>
      </motion.div>
    </section>
  )
}
