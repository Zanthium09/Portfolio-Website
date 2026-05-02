import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef } from 'react'

const easing = [0.22, 1, 0.36, 1]

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] })
  const numY = useTransform(scrollYProgress, [0, 1], [60, -120])

  return (
    <section id="about" ref={containerRef} className="relative py-32 px-6 lg:px-12 overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto relative">
        <motion.span style={{ y: numY }} className="absolute -top-12 right-0 giant-num">02</motion.span>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 1, ease: easing }}
          >
            <div className="section-tag mb-4">// about me</div>
            <h2 className="heading-xl mb-8">
              Turning ideas into <span className="text-primary">intelligent systems</span>
            </h2>
            <div className="space-y-5 text-muted text-base sm:text-lg leading-relaxed">
              <p>
                I'm a 3rd-year CS student at <span className="text-text">SRM Institute of Science and Technology</span> specializing in Data Science (CGPA: <span className="text-secondary font-semibold">9.29</span>). I don't just study ML — I build with it. From implementing transformer architectures from scratch in PyTorch to deploying multi-agent LLM systems on real infrastructure, I work at the intersection of AI research and production engineering.
              </p>
              <p>
                When I'm not training models, I'm building full-stack platforms — real-time issue trackers, AI chatbots with SSE streaming, and call center simulators with live empathy scoring.
              </p>
            </div>
          </motion.div>

          {/* Right — terminal card */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 1, ease: easing, delay: 0.2 }}
            className="terminal shadow-glow"
            data-cursor-hover
          >
            <div className="terminal-header">
              <span className="terminal-dot bg-red-500/80" />
              <span className="terminal-dot bg-yellow-500/80" />
              <span className="terminal-dot bg-green-500/80" />
              <span className="ml-3 text-xs text-muted">~/rushabh — zsh</span>
            </div>
            <div className="terminal-body">
              <div><span className="terminal-prompt">{'➜'}</span> <span className="terminal-val">rushabh</span> <span className="text-muted">--info</span></div>
              <div className="mt-3 grid gap-1">
                <div><span className="terminal-key">Name:       </span><span className="terminal-val">Rushabh Patwatkar</span></div>
                <div><span className="terminal-key">Degree:     </span><span className="terminal-val">B.Tech CS – Data Science</span></div>
                <div><span className="terminal-key">University: </span><span className="terminal-val">SRM IST, Kattankulathur</span></div>
                <div><span className="terminal-key">CGPA:       </span><span className="text-secondary">9.29 / 10</span></div>
                <div><span className="terminal-key">Batch:      </span><span className="terminal-val">2023 – 2027</span></div>
                <div><span className="terminal-key">Location:   </span><span className="terminal-val">Mumbai / Chennai, India</span></div>
                <div><span className="terminal-key">Status:     </span><span className="terminal-ok">Open to Opportunities ✓</span></div>
              </div>
              <div className="mt-3 flex items-center">
                <span className="terminal-prompt">{'➜'}</span>
                <span className="ml-2 inline-block w-2 h-4 bg-primary animate-pulse" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
