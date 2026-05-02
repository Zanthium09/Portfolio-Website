import { Suspense, useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import * as THREE from 'three'
import Typewriter from './Typewriter.jsx'

function Icosahedron() {
  const ref = useRef()
  const mouse = useRef({ x: 0, y: 0 })

  useMemo(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    if (typeof window !== 'undefined') window.addEventListener('mousemove', onMove)
  }, [])

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.x += delta * 0.15
    ref.current.rotation.y += delta * 0.2
    const tx = mouse.current.x * 0.3
    const ty = -mouse.current.y * 0.3
    ref.current.rotation.x += (ty - ref.current.rotation.x * 0) * 0.0
    ref.current.position.x += (tx * 0.5 - ref.current.position.x) * 0.05
    ref.current.position.y += (-ty * 0.5 - ref.current.position.y) * 0.05
  })

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
      <group position={[0, 0, 0]}>
        <mesh ref={ref}>
          <icosahedronGeometry args={[1.85, 1]} />
          <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.55} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.92, 1]} />
          <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.1} />
        </mesh>
      </group>
    </Float>
  )
}

function Particles({ count = 200 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      pos.array[i * 3 + 1] += delta * 0.15
      if (pos.array[i * 3 + 1] > 5) pos.array[i * 3 + 1] = -5
    }
    pos.needsUpdate = true
    ref.current.rotation.y += delta * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#38BDF8" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

const easing = [0.22, 1, 0.36, 1]

const wordParent = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.3 } }
}
const wordChild = {
  hidden: { y: 80, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 1, ease: easing } }
}

export default function Hero() {
  const [nameDone, setNameDone] = useState(false)
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* 3D scene */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="w-full h-full" />}>
          <Canvas camera={{ position: [0, 0, 6], fov: 60 }} dpr={[1, 1.5]}>
            <ambientLight intensity={0.4} />
            <Icosahedron />
            <Particles count={180} />
          </Canvas>
        </Suspense>
      </div>

      {/* Vignette overlay */}
      <div className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(5, 6, 8, 0.85) 90%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24 w-full">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          className="max-w-full lg:max-w-4xl"
        >
          <motion.div
            variants={wordChild}
            initial="hidden"
            animate="show"
            className="flex items-center gap-3 mb-8 font-mono text-xs sm:text-sm text-muted"
          >
            <span className="pulse-dot" />
            <span>Available for internships &amp; collaborations</span>
          </motion.div>

          <h1 className="heading-hero mb-6">
            <Typewriter
              lines={['Rushabh', 'Patwatkar']}
              speed={95}
              delayBetween={280}
              startDelay={350}
              onDone={() => setNameDone(true)}
            />
          </h1>
          <style>{`.heading-hero .name-line:nth-child(2) { color: var(--primary); }`}</style>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={nameDone ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easing }}
            className="font-mono text-lg sm:text-xl md:text-2xl text-text mb-6 h-8"
          >
            <span className="text-muted">{'>'} </span>
            <TypeAnimation
              sequence={[
                'ML Engineer', 1500,
                'Full-Stack Developer', 1500,
                'LLM Builder', 1500,
                'AI Systems Architect', 1500,
                'Open Source Contributor', 1500
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-primary"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={nameDone ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: easing }}
            className="text-lg sm:text-xl text-muted max-w-xl mb-10 leading-relaxed"
          >
            I build AI systems that think, and full-stack platforms that scale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={nameDone ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.7, ease: easing }}
            className="flex flex-wrap items-center gap-4 mb-12"
          >
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="btn-primary"
            >
              View Projects →
            </a>
            <a href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="btn-secondary">
              Get In Touch ↓
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={nameDone ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.7, ease: easing }}
            className="flex items-center gap-5"
          >
            <a href="https://github.com/Zanthium09" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted hover:text-primary transition-colors">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.4-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/rushabh-patwatkar-24186928b/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted hover:text-primary transition-colors">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5V9h3v10zM6.5 7.7A1.7 1.7 0 1 1 6.5 4.3a1.7 1.7 0 0 1 0 3.4zM19 19h-3v-5.4c0-1.3 0-2.9-1.8-2.9-1.8 0-2 1.4-2 2.8V19h-3V9h2.9v1.4h.04A3.2 3.2 0 0 1 14.9 8.7c3 0 3.6 2 3.6 4.6V19z"/></svg>
            </a>
            <a href="mailto:rushabhpatwatkar@gmail.com" aria-label="Email" className="text-muted hover:text-primary transition-colors">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-muted tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="text-primary"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
