import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef, useState, useEffect } from 'react'

const easing = [0.22, 1, 0.36, 1]

const items = [
  {
    company: 'Tetranetics',
    role: 'Software Engineering Intern',
    period: 'Present',
    location: 'Andheri East, Mumbai',
    points: [
      'Built Transformer models from scratch (text-generation LLM + French→English MT) with full encoder-decoder in PyTorch.',
      'Benchmarked self-attention variants; optimized KV-cache reducing autoregressive generation overhead.',
      'Developed AI Call Center Training Simulator with qwen3-4b-instruct on Colab T4 GPU + FastAPI + Angular 17.'
    ]
  },
  {
    company: 'L&T Precision Manufacturing & Systems',
    role: 'Data Science Intern',
    period: 'Jun 2024 — May 2025',
    location: 'Powai, Mumbai',
    points: [
      'Sentiment analysis pipeline combining VADER, TextBlob, AFINN, NLTK with scikit-learn classifiers.',
      'End-to-end NLP text classification: preprocessing → TF-IDF → ensemble of rule-based + ML models.'
    ]
  },
  {
    company: 'SRM Institute of Science and Technology',
    role: 'B.Tech CS — Data Science',
    period: 'Aug 2023 — May 2027',
    location: 'Kattankulathur, Chennai',
    points: ['CGPA: 9.29 / 10']
  }
]

function TimelineItem({ item, index, active }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  const isLeft = index % 2 === 0

  return (
    <div ref={ref} className="relative grid md:grid-cols-2 gap-8 mb-20 md:mb-28">
      {/* Node ring + core */}
      <div className="timeline-node" style={{ top: '20px' }}>
        {/* Outer pulse ring — appears when this node activates */}
        <motion.span
          initial={{ scale: 1, opacity: 0 }}
          animate={active ? { scale: [1, 2.6], opacity: [0.7, 0] } : { scale: 1, opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut', repeat: active ? Infinity : 0, repeatDelay: 0.4 }}
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(56,189,248,0.6) 0%, rgba(245,158,11,0.2) 60%, transparent 80%)'
          }}
        />
        {/* Static fill */}
        <motion.span
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
          className="block w-full h-full rounded-full"
          style={{
            background: active
              ? 'linear-gradient(135deg, #38BDF8, #F59E0B)'
              : '#38BDF8',
            boxShadow: active
              ? '0 0 36px rgba(56, 189, 248, 0.95), 0 0 60px rgba(245, 158, 11, 0.45)'
              : '0 0 20px rgba(56, 189, 248, 0.5)',
            transition: 'background 0.5s, box-shadow 0.5s'
          }}
        />
      </div>

      <motion.div
        initial={{ x: isLeft ? -60 : 60, opacity: 0 }}
        animate={inView ? { x: 0, opacity: 1 } : {}}
        transition={{ duration: 0.9, ease: easing }}
        className={`md:col-start-${isLeft ? 1 : 2} ${!isLeft ? 'md:col-start-2' : 'md:col-start-1'} pl-12 md:pl-0 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}
      >
        <motion.div
          animate={active ? { borderColor: 'rgba(56, 189, 248, 0.5)', boxShadow: '0 0 50px rgba(56, 189, 248, 0.18)' } : {}}
          transition={{ duration: 0.6 }}
          className="glass rounded-xl p-6 lg:p-7 transition-all"
          data-cursor-hover
        >
          <div className="font-mono text-xs text-secondary mb-2">{item.period} · {item.location}</div>
          <h3 className="font-display font-bold text-xl mb-1">{item.company}</h3>
          <div className="text-primary text-sm mb-4 font-medium">{item.role}</div>
          <ul className={`space-y-2 text-muted text-sm leading-relaxed ${isLeft ? 'md:text-right' : ''}`}>
            {item.points.map((p, i) => (
              <li key={i} className="flex gap-2 items-start">
                <span className={`text-primary flex-shrink-0 ${isLeft ? 'md:order-2' : ''}`}>▸</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function Experience() {
  const { ref: secRef, inView } = useInView({ threshold: 0.05, triggerOnce: true })
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 40%']
  })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const [activeIdx, setActiveIdx] = useState(-1)
  const [completed, setCompleted] = useState(false)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const total = items.length
    const idx = Math.min(total - 1, Math.floor(v * total + 0.05))
    setActiveIdx(v > 0.02 ? idx : -1)
    if (v >= 0.97) setCompleted(true)
  })

  // Notify Contact section to "open"
  useEffect(() => {
    if (completed) {
      window.dispatchEvent(new CustomEvent('experience:complete'))
    }
  }, [completed])

  return (
    <section id="experience" ref={secRef} className="relative py-32 px-6 lg:px-12 overflow-hidden">
      <div className="divider-glow mb-32 max-w-5xl mx-auto" />

      <div className="max-w-7xl mx-auto relative">
        <motion.span
          initial={{ x: -100, opacity: 0 }}
          animate={inView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: easing }}
          className="absolute -top-16 -left-4 giant-num"
        >05</motion.span>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: easing }}
          className="mb-20 relative z-10"
        >
          <div className="section-tag mb-4">// trajectory</div>
          <h2 className="heading-xl">Where I've <span className="text-primary">Worked</span></h2>
        </motion.div>

        <div ref={containerRef} className="relative max-w-5xl mx-auto">
          {/* Background line */}
          <div className="timeline-line" />
          {/* Animated progress line */}
          <motion.div
            className="absolute top-0 left-1/2 md:left-1/2 w-0.5 origin-top timeline-progress"
            style={{
              height: lineHeight,
              background: 'linear-gradient(to bottom, #38BDF8, #F59E0B)',
              boxShadow: '0 0 16px rgba(56, 189, 248, 0.7)',
              transform: 'translateX(-50%)'
            }}
          />

          {items.map((item, i) => (
            <TimelineItem key={item.company} item={item} index={i} active={i <= activeIdx} />
          ))}

          {/* End-of-line spark */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={completed ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 14 }}
            className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full"
            style={{
              bottom: '-12px',
              background: 'radial-gradient(circle, #F59E0B 0%, #38BDF8 60%, transparent 80%)',
              boxShadow: '0 0 50px #F59E0B, 0 0 90px #38BDF8'
            }}
          >
            <motion.span
              animate={completed ? { scale: [1, 3], opacity: [0.8, 0] } : {}}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
              className="absolute inset-0 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.6), transparent 70%)' }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
