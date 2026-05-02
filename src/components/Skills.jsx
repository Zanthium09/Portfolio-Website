import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef } from 'react'

const easing = [0.22, 1, 0.36, 1]

const categories = [
  {
    icon: '◇',
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'SQL', 'HTML/CSS']
  },
  {
    icon: '⬡',
    title: 'Frontend',
    skills: ['React 18', 'Angular 17', 'Tailwind CSS', 'Vite', 'React Context API', 'SSE']
  },
  {
    icon: '⬢',
    title: 'Backend & Infra',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'WebSockets', 'JWT', 'bcrypt', 'Redis', 'Docker', 'ngrok']
  },
  {
    icon: '◈',
    title: 'Databases',
    skills: ['MongoDB', 'Mongoose', 'PostgreSQL', 'Redis']
  },
  {
    icon: '◆',
    title: 'ML / Deep Learning',
    skills: ['PyTorch', 'Hugging Face Transformers', 'scikit-learn', 'XGBoost']
  },
  {
    icon: '✦',
    title: 'LLMs & GenAI',
    skills: ['Phi-3 Mini', 'Kimi-K2', 'qwen3-4b-instruct', 'Prompt Engineering', 'KV-Cache', 'Multi-Agent Systems']
  },
  {
    icon: '⌬',
    title: 'NLP',
    skills: ['Transformer Architectures', 'GPT-style LLMs', 'Self-Attention', 'Encoder-Decoder', 'NLTK', 'VADER', 'TextBlob', 'TF-IDF']
  },
  {
    icon: '⚙',
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Docker', 'Google Colab', 'Jupyter', 'Streamlit', 'Figma', 'VS Code']
  }
]

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] })
  const numY = useTransform(scrollYProgress, [0, 1], [80, -120])

  return (
    <section id="skills" ref={containerRef} className="relative py-32 px-6 lg:px-12 overflow-hidden">
      <div className="divider-glow mb-32 max-w-5xl mx-auto" />

      <div ref={ref} className="max-w-7xl mx-auto relative">
        <motion.span style={{ y: numY }} className="absolute -top-16 -left-4 giant-num">03</motion.span>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: easing }}
          className="mb-16 relative z-10"
        >
          <div className="section-tag mb-4">// what i work with</div>
          <h2 className="heading-xl">Technical <span className="text-primary">Arsenal</span></h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-5 relative z-10"
        >
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              variants={{
                hidden: { y: 50, opacity: 0 },
                show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: easing } }
              }}
              className="skill-card"
              data-cursor-hover
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl text-primary font-display">{cat.icon}</span>
                <h3 className="font-display font-semibold text-lg text-text">{cat.title}</h3>
              </div>
              <motion.div
                initial="hidden"
                animate={inView ? 'show' : 'hidden'}
                variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.3 + i * 0.05 } } }}
                className="flex flex-wrap gap-2"
              >
                {cat.skills.map((s) => (
                  <motion.span
                    key={s}
                    variants={{
                      hidden: { scale: 0.6, opacity: 0 },
                      show: { scale: 1, opacity: 1, transition: { duration: 0.4, ease: easing } }
                    }}
                    className="tag-pill"
                  >
                    {s}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
