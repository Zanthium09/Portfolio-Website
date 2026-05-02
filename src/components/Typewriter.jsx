import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Typewriter({
  lines = [],
  speed = 95,
  delayBetween = 280,
  startDelay = 250,
  onDone,
  className = '',
  caretClassName = '',
  lineClassName = ''
}) {
  const [progress, setProgress] = useState({ line: 0, ch: 0 })
  const [done, setDone] = useState(false)

  useEffect(() => {
    let cancelled = false
    let timer

    const run = async () => {
      await new Promise((r) => (timer = setTimeout(r, startDelay)))
      for (let i = 0; i < lines.length; i++) {
        for (let c = 0; c <= lines[i].length; c++) {
          if (cancelled) return
          setProgress({ line: i, ch: c })
          await new Promise((r) => (timer = setTimeout(r, speed)))
        }
        await new Promise((r) => (timer = setTimeout(r, delayBetween)))
      }
      setDone(true)
      onDone?.()
    }
    run()
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <span className={className}>
      {lines.map((line, i) => {
        const visibleCount = i < progress.line ? line.length : i === progress.line ? progress.ch : 0
        const showCaretHere = !done && i === progress.line
        const isDoneLine = done && i === lines.length - 1
        return (
          <span key={i} className={`name-line ${lineClassName}`}>
            <AnimatePresence>
              {line.split('').map((ch, idx) => idx < visibleCount && (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: '0.2em', filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  style={{ display: 'inline-block', whiteSpace: 'pre' }}
                >
                  {ch === ' ' ? ' ' : ch}
                </motion.span>
              ))}
            </AnimatePresence>
            {(showCaretHere || isDoneLine) && (
              <span className={`type-caret ${caretClassName}`} />
            )}
            {visibleCount === 0 && !showCaretHere && ' '}
          </span>
        )
      })}
    </span>
  )
}
