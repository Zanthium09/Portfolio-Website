import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const easing = [0.22, 1, 0.36, 1]

const featured = {
  title: 'AI Call Center Coach',
  tag: '// featured project',
  description:
    'Deployed qwen3-4b-instruct LLM on Google Colab T4 GPU. Architected 3 role-isolated AI agents — Customer Simulator, Empathy Coach, Response Generator — each with independent memory scopes to eliminate role contamination. End-to-end pipeline with real-time empathy scoring and coaching feedback in a branded corporate UI.',
  stack: ['Python', 'FastAPI', 'Angular 17', 'qwen3-4b-instruct', 'Hugging Face', 'Google Colab', 'ngrok'],
  github: 'https://github.com/Zanthium09/Call-center-Agent',
  demo: 'https://github.com/Zanthium09/Call-center-Agent'
}

const projects = [
  {
    title: 'LexiBot — AI Legal Chatbot',
    stack: ['React 18', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Hugging Face', 'JWT'],
    description:
      'Full-stack legal AI chatbot with SSE streaming from Kimi-K2, JWT auth, prompt-injection detection (10+ regex patterns), tiered rate limiting and 10-message context window. MongoDB schema with soft-delete and auto legal-domain classification.',
    accent: '#38BDF8',
    github: 'https://github.com/Zanthium09/LexiBot-Legal_Chatbot',
    tags: ['Full-Stack', 'LLM']
  },
  {
    title: 'AGRI-AI v2 — Agricultural AI Assistant',
    stack: ['Python', 'LLMs', 'RAG', 'FastAPI'],
    description:
      'Second-generation agricultural advisory platform powered by LLMs. Helps farmers with crop recommendations, pest identification and yield optimization through a conversational interface.',
    accent: '#34D399',
    github: 'https://github.com/Zanthium09/AGRI-AI-V2',
    tags: ['LLM', 'AgriTech']
  },
  {
    title: 'Transformer LLM from Scratch',
    stack: ['Python', 'PyTorch', 'Hugging Face'],
    description:
      'GPT-style autoregressive text generation LLM built from scratch in PyTorch. Implemented multi-head self-attention, positional encoding and KV-cache for fast inference. Benchmarked full quadratic vs. memory-efficient attention on training speed, memory and latency.',
    accent: '#A78BFA',
    github: 'https://github.com/Zanthium09/Benchmarking-Different-self-attention-types-for-TEXT-GENERATION',
    tags: ['Deep Learning', 'NLP']
  },
  {
    title: 'EN → FR Translation Transformer',
    stack: ['Python', 'PyTorch', 'Transformers'],
    description:
      'Sequence-to-sequence French→English machine translation model built from scratch. Compared scaled-dot-product, sparse and linear attention variants on translation quality and inference cost.',
    accent: '#F59E0B',
    github: 'https://github.com/Zanthium09/English-to-French-translation-using-different-types-of-self-attention',
    tags: ['NLP', 'Research']
  },
  {
    title: 'ASR using Pretrained Conformer',
    stack: ['Python', 'PyTorch', 'Conformer', 'Jupyter'],
    description:
      'Automatic Speech Recognition pipeline built on top of a pretrained Conformer architecture. Fine-tuning, decoding and word-error-rate evaluation across multiple audio datasets.',
    accent: '#38BDF8',
    github: 'https://github.com/Zanthium09/ASR_using_Pretrained_Conformer',
    tags: ['Speech', 'Deep Learning']
  },
  {
    title: 'L&T Sentiment Analysis Pipeline',
    stack: ['Python', 'NLTK', 'VADER', 'TextBlob', 'AFINN', 'scikit-learn', 'TF-IDF'],
    description:
      'Internship project at L&T Precision Manufacturing & Systems. End-to-end NLP pipeline combining rule-based (VADER, TextBlob, AFINN) and ML classifiers (TF-IDF + scikit-learn) for sentiment analysis on customer feedback data.',
    accent: '#F59E0B',
    github: 'https://www.linkedin.com/in/rushabh-patwatkar-24186928b/',
    tags: ['Internship', 'NLP'],
    isInternship: true
  },
  {
    title: 'Fake News Detection',
    stack: ['Python', 'scikit-learn', 'NLP', 'TF-IDF'],
    description:
      'Binary classifier that flags fake news articles using TF-IDF features and ensemble ML models. Includes preprocessing, evaluation and confusion-matrix analysis.',
    accent: '#EF4444',
    github: 'https://github.com/Zanthium09/Fake-News-Detection',
    tags: ['ML', 'NLP']
  },
  {
    title: 'Hand Gesture Recognition',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'CV'],
    description:
      'Real-time hand-gesture recognition using a webcam stream. Detects landmarks, classifies gestures and renders live feedback overlays.',
    accent: '#38BDF8',
    github: 'https://github.com/Zanthium09/hand_gesture_recognition',
    tags: ['Computer Vision']
  },
  {
    title: 'Taxi-v3 Reinforcement Learning',
    stack: ['Python', 'OpenAI Gym', 'Q-Learning'],
    description:
      'Q-Learning agent solving the OpenAI Gym Taxi-v3 environment. Reward shaping, epsilon-greedy exploration and policy visualization.',
    accent: '#A78BFA',
    github: 'https://github.com/Zanthium09/Taxi-v3-Reinforcement-learning',
    tags: ['RL']
  },
  {
    title: 'House Price Prediction',
    stack: ['Python', 'scikit-learn', 'XGBoost', 'pandas'],
    description:
      'Regression pipeline for house price prediction with feature engineering, missing-value imputation and ensemble model comparison.',
    accent: '#34D399',
    github: 'https://github.com/Zanthium09/house-price-prediction',
    tags: ['ML', 'Regression']
  },
  {
    title: 'Full-Stack To-Do List',
    stack: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
    description:
      'Complete CRUD task manager with user authentication, persistent storage and a responsive frontend. Built to practice end-to-end full-stack patterns.',
    accent: '#38BDF8',
    github: 'https://github.com/Zanthium09/Full-stack-To-do-list',
    tags: ['Full-Stack']
  },
  {
    title: 'Plexus — Web Project',
    stack: ['HTML', 'CSS', 'JavaScript'],
    description:
      'Interactive front-end project exploring layout, animation and responsive design fundamentals.',
    accent: '#7D8590',
    github: 'https://github.com/Zanthium09/plexus',
    tags: ['Web']
  }
]

function FeaturedCard() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ y: 80, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 1, ease: easing }}
      className="glass rounded-2xl p-6 sm:p-8 lg:p-10 mb-12 glow-border transition-all duration-500"
      data-cursor-hover
    >
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div>
          <div className="section-tag mb-3">{featured.tag}</div>
          <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 leading-tight">
            {featured.title}
          </h3>
          <p className="text-muted leading-relaxed mb-6">{featured.description}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {featured.stack.map((t) => (
              <span key={t} className="tag-pill">{t}</span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={featured.github} target="_blank" rel="noreferrer" className="btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.4-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
              GitHub
            </a>
            <a href={featured.demo} target="_blank" rel="noreferrer" className="btn-primary">
              View Repo →
            </a>
          </div>
        </div>

        {/* Mock UI */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: easing }}
          className="terminal"
        >
          <div className="terminal-header">
            <span className="terminal-dot bg-red-500/80" />
            <span className="terminal-dot bg-yellow-500/80" />
            <span className="terminal-dot bg-green-500/80" />
            <span className="ml-3 text-xs text-muted">empathy-coach.live</span>
          </div>
          <div className="terminal-body text-xs sm:text-sm">
            <div><span className="text-muted">[customer]</span> <span className="terminal-val">My order is late again. Third time.</span></div>
            <div className="mt-2"><span className="text-muted">[agent]   </span> <span className="terminal-val">I see the order number ─</span></div>
            <div className="my-3 h-px bg-border" />
            <div className="text-muted">// empathy analysis</div>
            <div className="grid grid-cols-3 gap-2 my-2">
              <div>
                <div className="text-muted text-[10px]">tone</div>
                <div className="text-secondary">3.2 / 10</div>
              </div>
              <div>
                <div className="text-muted text-[10px]">empathy</div>
                <div className="text-red-400">2.1 / 10</div>
              </div>
              <div>
                <div className="text-muted text-[10px]">resolution</div>
                <div className="text-secondary">4.0 / 10</div>
              </div>
            </div>
            <div className="my-2 h-1.5 bg-border rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: '32%' } : {}}
                transition={{ delay: 0.6, duration: 1.2, ease: easing }}
                className="h-full bg-gradient-to-r from-red-400 to-secondary"
              />
            </div>
            <div className="mt-3 text-primary">
              <span className="text-muted">{'>'} suggest:</span> "I completely understand the frustration..."
            </div>
            <div className="mt-2 flex items-center">
              <span className="terminal-prompt">{'➜'}</span>
              <span className="ml-2 inline-block w-2 h-3.5 bg-primary animate-pulse" />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

function ProjectCard({ project, index }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <motion.a
      ref={ref}
      href={project.github}
      target="_blank"
      rel="noreferrer"
      initial={{ y: 60, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.7, ease: easing, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -8 }}
      className="glass rounded-2xl p-6 lg:p-7 glow-border transition-all duration-500 group flex flex-col"
      data-cursor-hover
    >
      <div className="flex items-start justify-between mb-5">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold text-sm"
          style={{ background: `${project.accent}15`, color: project.accent, border: `1px solid ${project.accent}40` }}
        >
          {String(index + 1).padStart(2, '0')}
        </div>
        <div className="flex gap-2">
          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 rounded"
              style={{ background: `${project.accent}10`, color: project.accent }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <h3 className="font-display font-bold text-lg lg:text-xl mb-3 leading-tight group-hover:text-primary transition-colors">
        {project.title}
      </h3>
      <p className="text-muted text-sm leading-relaxed mb-5 flex-1">{project.description}</p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.stack.map((t) => (
          <span key={t} className="tag-pill text-[10px]">{t}</span>
        ))}
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="font-mono text-xs text-muted group-hover:text-primary transition-colors">
          {project.isInternship ? 'View on LinkedIn' : 'View on GitHub'}
        </span>
        <motion.span
          whileHover={{ x: 4, y: -4 }}
          className="text-muted group-hover:text-primary transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
        </motion.span>
      </div>
    </motion.a>
  )
}

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="projects" ref={ref} className="relative py-32 px-6 lg:px-12 overflow-hidden">
      <div className="divider-glow mb-32 max-w-5xl mx-auto" />

      <div className="max-w-7xl mx-auto relative">
        <motion.span
          initial={{ x: 100, opacity: 0 }}
          animate={inView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: easing }}
          className="absolute -top-16 right-0 giant-num"
        >04</motion.span>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: easing }}
          className="mb-16 relative z-10"
        >
          <div className="section-tag mb-4">// selected work · {projects.length + 1} projects</div>
          <h2 className="heading-xl">What I've <span className="text-primary">Built</span></h2>
          <p className="text-muted mt-4 max-w-2xl">
            A mix of LLM systems, deep-learning research, full-stack platforms and applied ML — including work shipped during my internships.
          </p>
        </motion.div>

        <FeaturedCard />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {projects.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center mt-14"
        >
          <a
            href="https://github.com/Zanthium09"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
            data-cursor-hover
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.4-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
            See all repos on GitHub →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
